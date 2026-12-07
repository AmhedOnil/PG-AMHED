/**
 * SISTEMA AUTOMOTRIZ - server.js
 * Punto de arranque principal del Servidor Backend (Node.js / Express)
 * Integración de Base de Datos MySQL y Enrutamiento Modular
 */

const express = require('express');
const cors = require('cors');

// Importar la conexión a la base de datos MySQL (XAMPP)
const db = require('./database/db');

// Importar las rutas modulares del API
const authRoutes = require('./routes/auth.routes');
const vehiclesRoutes = require('./routes/vehicles.routes');
const aiRoutes = require('./routes/ai.routes');
const paymentsRoutes = require('./routes/payments.routes');

// Inicializar la aplicación Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware de seguridad y procesamiento de datos JSON
app.use(cors());
app.use(express.json());

// ==========================================
// MONTAJE DE RUTAS MODULARES DE LA API
// ==========================================
app.use('/api/auth', authRoutes);
app.use('/api/vehicles', vehiclesRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/payments', paymentsRoutes);

// Ruta de comprobación de estado del servidor y conexión DB
app.get('/api/status', async (req, res) => {
    try {
        // Prueba rápida de consulta a la base de datos
        await db.query('SELECT 1');
        res.json({
            status: 'success',
            message: 'Servidor y Base de Datos del Sistema Automotriz operando correctamente',
            timestamp: new Date()
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'El servidor está activo, pero hay un problema de conexión con la Base de Datos MySQL',
            detalles: error.message
        });
    }
});

// ==========================================
// INICIO DEL SERVIDOR
// ==========================================
app.listen(PORT, () => {
    console.log(`Servidor backend corriendo en el puerto http://localhost:${PORT}`);
});