// Datos en memoria: se pierden al reiniciar el servidor.
// En la clase de BD reemplazaremos este arreglo por consultas SQL.
let tareas = [
  { id: 1, titulo: 'Aprender Express', completada: false },
  { id: 2, titulo: 'Crear una API REST', completada: false },
  { id: 3, titulo: 'Probar la API', completada: false }
];
let siguienteId = 4;

async function obtenerTodas() {
  return tareas;
}

async function obtenerPorId(id) {
  return tareas.find(t => t.id === id) ?? null;
}

async function crear({ titulo }) {
  const nueva = { id: siguienteId++, titulo, completada: false };
  tareas.push(nueva);
  return nueva;
}

async function actualizar(id, cambios) {
  const tarea = tareas.find(t => t.id === id);
  if (!tarea) return null;
  tarea.titulo = cambios.titulo ?? tarea.titulo;
  tarea.completada = cambios.completada ?? tarea.completada;
  return tarea;
}

async function eliminar(id) {
  const indice = tareas.findIndex(t => t.id === id);
  if (indice === -1) return false;
  tareas.splice(indice, 1);
  return true;
}

module.exports = { obtenerTodas, obtenerPorId, crear, actualizar, eliminar };