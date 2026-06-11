import express from 'express';
import pool from './app/config/db.js';
import routeUsuario from './app/routes/routes.usuario.js';
import routeAuth from './app/routes/routes.auth.js';

const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'Servidor funcionando correctamente' });
});

// Registrar rutas de autenticación PRIMERO
app.use('/api', routeAuth);

// Luego las rutas del CRUD
app.use('/api', routeUsuario);

// Verificar la conexión a la base de datos antes de iniciar el servidor
try {
  await pool.query('SELECT 1');
  console.log('¡Conexión a la base de datos establecida correctamente!');
} catch (error) {
  console.error('Error al conectar a la base de datos:', error.message);
  console.error('Por favor, asegúrate de que MySQL esté ejecutándose y que la base de datos "mi_base_datos" exista.');
}

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
