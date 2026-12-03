const Tarea = require('../models/tarea.model');

function tituloInvalido(titulo) {
  return typeof titulo !== 'string' || !titulo.trim();
}

async function listar(req, res) {
  res.json(await Tarea.obtenerTodas());
}

async function obtener(req, res) {
  const tarea = await Tarea.obtenerPorId(Number(req.params.id));
  if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.json(tarea);
}

async function crear(req, res) {
  const { titulo } = req.body ?? {};
  if (tituloInvalido(titulo)) {
    return res.status(400).json({ error: 'El título es obligatorio y debe ser texto' });
  }
  const nueva = await Tarea.crear({ titulo: titulo.trim() });
  res.status(201).json(nueva);
}

async function actualizar(req, res) {
  const { titulo, completada } = req.body ?? {};
  if (titulo !== undefined && tituloInvalido(titulo)) {
    return res.status(400).json({ error: 'El título debe ser texto no vacío' });
  }
  if (completada !== undefined && typeof completada !== 'boolean') {
    return res.status(400).json({ error: 'completada debe ser true o false' });
  }
  const tarea = await Tarea.actualizar(Number(req.params.id), {
    titulo: titulo?.trim(),
    completada
  });
  if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.json(tarea);
}

async function eliminar(req, res) {
  const borrada = await Tarea.eliminar(Number(req.params.id));
  if (!borrada) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.status(204).send();
}

module.exports = { listar, obtener, crear, actualizar, eliminar };