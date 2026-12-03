const Contacto = require('../models/contacto.model');

// Devuelve un mensaje de error, o null si los datos son válidos
function validar(datos) {
  const { nombre, apellido, telefono, email, ciudad } = datos;

  if (typeof nombre !== 'string' || !nombre.trim()) {
    return 'El nombre es obligatorio y debe ser texto';
  }
  if (typeof telefono !== 'string' || !/^\d{7,10}$/.test(telefono)) {
    return 'El teléfono es obligatorio y debe tener entre 7 y 10 dígitos';
  }
  if (email !== undefined && (typeof email !== 'string' || !email.includes('@'))) {
    return 'El email debe ser texto y contener @';
  }
  if (apellido !== undefined && typeof apellido !== 'string') {
    return 'El apellido debe ser texto';
  }
  if (ciudad !== undefined && typeof ciudad !== 'string') {
    return 'La ciudad debe ser texto';
  }
  return null;
}

async function listar(req, res) {
  res.json(await Contacto.obtenerTodos());
}

async function obtener(req, res) {
  const contacto = await Contacto.obtenerPorId(Number(req.params.id));
  if (!contacto) return res.status(404).json({ error: 'Contacto no encontrado' });
  res.json(contacto);
}

async function crear(req, res) {
  const datos = req.body ?? {};
  const error = validar(datos);
  if (error) return res.status(400).json({ error });
  res.status(201).json(await Contacto.crear(datos));
}

async function actualizar(req, res) {
  const datos = req.body ?? {};
  const error = validar(datos);
  if (error) return res.status(400).json({ error });
  const contacto = await Contacto.actualizar(Number(req.params.id), datos);
  if (!contacto) return res.status(404).json({ error: 'Contacto no encontrado' });
  res.json(contacto);
}

async function eliminar(req, res) {
  const borrado = await Contacto.eliminar(Number(req.params.id));
  if (!borrado) return res.status(404).json({ error: 'Contacto no encontrado' });
  res.status(204).send();
}

module.exports = { listar, obtener, crear, actualizar, eliminar };