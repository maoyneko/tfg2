import express from 'express';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

const router = express.Router();
dotenv.config();
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Lista de roles permitidos
const ROLES_PERMITIDOS = ['agrimensor', 'tasador', 'revisor tecnico', 'administrador', 'consultor'];

// Registro de usuario
router.post('/register', async (req, res) => {
  const { nombre, apellido, cedula, telefono, correo, contrasena, confirmarContrasena, rol, codia } = req.body;

  // Validaciones básicas
  if (!nombre || !apellido || !cedula || !telefono || !correo || !contrasena || !confirmarContrasena || !rol) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  if (contrasena !== confirmarContrasena) {
    return res.status(400).json({ error: 'Las contraseñas no coinciden' });
  }

  // Validar el rol
  if (!ROLES_PERMITIDOS.includes(rol)) {
    return res.status(400).json({ error: 'Rol no válido. Los roles permitidos son: ' + ROLES_PERMITIDOS.join(', ') });
  }

  // Función auxiliar para verificar campos únicos
  const checkFieldUnique = async (fieldName, fieldValue) => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select(fieldName)
        .eq(fieldName, fieldValue)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error(`Error verificando ${fieldName}:`, error);
        return { error: `Error al verificar ${fieldName}` };
      }

      return { exists: !!data };
    } catch (err) {
      console.error(`Error inesperado verificando ${fieldName}:`, err);
      return { error: `Error interno del servidor al verificar ${fieldName}` };
    }
  };

  // Verificar campos únicos
  const fieldsToCheck = [
    { name: 'correo', value: correo, displayName: 'correo electrónico' },
    { name: 'cedula', value: cedula, displayName: 'cédula' },
    { name: 'telefono', value: telefono, displayName: 'teléfono' }
  ];

  // Agregar CODIA si aplica
  if (codia && (rol === 'agrimensor' || rol === 'tasador')) {
    fieldsToCheck.push({ name: 'codia', value: codia, displayName: 'CODIA' });
  }

  const fieldErrors = [];

  for (const field of fieldsToCheck) {
    const result = await checkFieldUnique(field.name, field.value);
    if (result.error) {
      return res.status(500).json({ error: result.error });
    }
    if (result.exists) {
      fieldErrors.push({
        field: field.name,
        message: `Este ${field.displayName} ya está registrado en el sistema.`
      });
    }
  }

  // Si hay errores de campos duplicados, devolverlos
  if (fieldErrors.length > 0) {
    return res.status(400).json({
      error: 'Algunos campos ya están registrados',
      errors: fieldErrors
    });
  }

  // Hash de la contraseña
  const hashedPassword = await bcrypt.hash(contrasena, 10);

  // Crear nuevo usuario en Supabase
  const userData = { nombre, apellido, cedula, telefono, correo, contrasena: hashedPassword, rol };
  if (codia) {
    userData.codia = codia;
  }
  const { error: insertError } = await supabase
    .from('users')
    .insert(userData);

  if (insertError) {
    console.error('Error completo de Supabase al insertar usuario:', insertError);
    return res.status(500).json({ error: 'Error al registrar el usuario' });
  }

  res.status(201).json({ message: 'Usuario registrado exitosamente' });
});

// Login de usuario
router.post('/login', async (req, res) => {
  const { correo, contrasena } = req.body;

  // Validaciones básicas
  if (!correo || !contrasena) {
    return res.status(400).json({ error: 'Correo y contraseña son obligatorios' });
  }

  // Verificar si el usuario existe
  let user;
  let userError;
  try {
    const { data, error } = await supabase
      .from('users')
      .select('nombre, rol, contrasena')
      .eq('correo', correo)
      .single();
    user = data;
    userError = error;
  } catch (err) {
    console.error('Error inesperado en la consulta de Supabase para login:', err);
    return res.status(500).json({ error: 'Error interno del servidor al iniciar sesión' });
  }

  // Si hay un error de fetch que no sea porque no se encontró el usuario
  if (userError && userError.code !== 'PGRST116') {
    console.error('Error completo de Supabase al buscar usuario para login:', userError);
    return res.status(500).json({ error: 'Error al iniciar sesión' });
  }

  if (!user) {
    return res.status(400).json({ error: 'Credenciales inválidas' });
  }

  // Verificar la contraseña
  const isPasswordValid = await bcrypt.compare(contrasena, user.contrasena);
  if (!isPasswordValid) {
    return res.status(400).json({ error: 'Credenciales inválidas' });
  }

  res.status(200).json({ message: 'Inicio de sesión exitoso', user: { nombre: user.nombre, rol: user.rol } });
});

// Verificar disponibilidad de campos únicos
router.post('/check-field', async (req, res) => {
  const { field, value } = req.body;

  if (!field || !value) {
    return res.status(400).json({ error: 'Campo y valor son obligatorios' });
  }

  // Validar que el campo sea uno de los permitidos
  const allowedFields = ['cedula', 'correo', 'telefono', 'codia'];
  if (!allowedFields.includes(field)) {
    return res.status(400).json({ error: 'Campo no válido para verificación' });
  }

  try {
    const { data, error } = await supabase
      .from('users')
      .select(field)
      .eq(field, value)
      .single();

    if (error && error.code !== 'PGRST116') {
      console.error(`Error verificando campo ${field}:`, error);
      return res.status(500).json({ error: 'Error al verificar el campo' });
    }

    // Si no hay datos, el campo está disponible
    const available = !data;
    res.status(200).json({ available, field, value });
  } catch (err) {
    console.error(`Error inesperado verificando campo ${field}:`, err);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Obtener todos los usuarios
router.get('/', async (req, res) => {
  const { data: users, error } = await supabase.from('users').select('*');

  if (error) {
    return res.status(500).json({ error: 'Error al obtener los usuarios' });
  }

  res.status(200).json(users);
});

export default router;