const express = require('express');
const tareasRoutes = require('./routes/tareas.routes');
// const contactosRoutes = require('./routes/contactos.routes');

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API de Tareas y Contactos: Fundamentos Web 611');
});

app.use('/tareas', tareasRoutes);
// app.use('/contactos', contactosRoutes);

// Cualquier ruta que no exista → 404 en JSON (va de ÚLTIMA)
app.use((req, res) => {
  res.status(404).json({ error: `No existe la ruta ${req.method} ${req.originalUrl}` });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});