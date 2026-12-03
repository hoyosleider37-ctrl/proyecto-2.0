let contactos = [
  { id: 1, nombre: 'Ana', apellido: 'Gómez', telefono: '3001234567', email: 'ana@correo.com', ciudad: 'Cali' },
  { id: 2, nombre: 'Luis', apellido: 'Pérez', telefono: '3109876543', email: 'luis@correo.com', ciudad: 'Palmira' },
  { id: 3, nombre: 'Marta', apellido: 'Ríos', telefono: '3205551234', email: 'marta@correo.com', ciudad: 'Bogotá' }
];
let siguienteId = 4;

const CAMPOS = ['nombre', 'apellido', 'telefono', 'email', 'ciudad'];

// Se queda solo con los campos permitidos: ignora un id enviado por el cliente
function soloCampos(datos) {
  const limpio = {};
  for (const campo of CAMPOS) {
    if (datos[campo] !== undefined) limpio[campo] = datos[campo];
  }
  return limpio;
}

async function obtenerTodos() {
  return contactos;
}

async function obtenerPorId(id) {
  return contactos.find(c => c.id === id) ?? null;
}

async function crear(datos) {
  const nuevo = { id: siguienteId++, ...soloCampos(datos) };
  contactos.push(nuevo);
  return nuevo;
}

async function actualizar(id, datos) {
  const indice = contactos.findIndex(c => c.id === id);
  if (indice === -1) return null;
  contactos[indice] = { id, ...soloCampos(datos) };
  return contactos[indice];
}

async function eliminar(id) {
  const indice = contactos.findIndex(c => c.id === id);
  if (indice === -1) return false;
  contactos.splice(indice, 1);
  return true;
}

module.exports = { obtenerTodos, obtenerPorId, crear, actualizar, eliminar };