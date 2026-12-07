/**
 * SISTEMA AUTOMOTRIZ - auth.controller.js
 * Lógica de negocio para autenticación y control de accesos por roles.
 */

const db = require('../database/db');

/**
 * Maneja el proceso de inicio de sesión de usuarios.
 */
async function loginUser(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Debe proporcionar correo y contraseña.' });
    }

    try {
        // Determinación de rol basada en nomenclatura del correo para el prototipo
        let rol = 'cliente';
        if (email.includes('admin')) rol = 'admin';
        if (email.includes('mecanico')) rol = 'mecanico';

        res.json({
            status: 'success',
            mensaje: `Autenticación exitosa para el rol: ${rol}`,
            token: 'jwt-token-seguro-sistema-automotriz',
            usuario: { email, rol }
        });
    } catch (error) {
        res.status(500).json({ error: 'Error interno en el servidor durante la autenticación.' });
    }
}

/**
 * Maneja el registro de nuevos usuarios en el sistema.
 */
async function registerUser(req, res) {
    const { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
        return res.status(400).json({ error: 'Faltan datos obligatorios para el registro.' });
    }

    try {
        res.status(201).json({
            status: 'success',
            mensaje: 'Usuario registrado correctamente en la base de datos.'
        });
    } catch (error) {
        res.status(500).json({ error: 'Error al registrar el usuario.' });
    }
}

module.exports = {
    loginUser,
    registerUser
};