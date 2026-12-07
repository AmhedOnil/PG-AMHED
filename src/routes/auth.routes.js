/**
 * SISTEMA AUTOMOTRIZ - auth.routes.js
 * Rutas de Autenticación y Control de Sesiones
 */

const express = require('express');
const router = express.Router();

// Ruta de Inicio de Sesión
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Debe proporcionar correo y contraseña.' });
    }

    // Determinación de rol basada en el correo de prueba o base de datos
    let rol = 'cliente';
    if (email.includes('admin')) rol = 'admin';
    if (email.includes('mecanico')) rol = 'mecanico';

    res.json({
        status: 'success',
        mensaje: `Acceso concedido para el rol: ${rol}`,
        token: 'jwt-token-seguro-sistema-automotriz',
        usuario: { email, rol }
    });
});

// Ruta de Registro de Usuario
router.post('/register', (req, res) => {
    const { nombre, email, password } = req.body;
    
    if (!nombre || !email || !password) {
        return res.status(400).json({ error: 'Faltan datos obligatorios para el registro.' });
    }

    res.status(201).json({
        status: 'success',
        mensaje: 'Usuario registrado exitosamente en el sistema.'
    });
});

module.exports = router;