/**
 * SISTEMA AUTOMOTRIZ - ai.routes.js
 * Rutas para el procesamiento del Asistente de Diagnóstico por IA
 */

const express = require('express');
const router = express.Router();

// Endpoint para recibir consultas del usuario y emitir diagnóstico IA
router.post('/diagnose', (req, res) => {
    const { query, vehiculoId } = req.body;

    if (!query) {
        return res.status(400).json({ error: 'La consulta no puede estar vacía.' });
    }

    // Simulación de respuesta inteligente del asistente basada en síntomas
    const qLower = query.toLowerCase();
    let respuestaIA = "He registrado los síntomas en el sistema. Te sugiero revisar el componente en el visor 3D.";

    if (qLower.includes('freno') || qLower.includes('ruido')) {
        respuestaIA = "Diagnóstico IA: Un ruido metálico al frenar apunta a desgaste en pastillas o discos. Se recomienda inspección visual inmediata.";
    } else if (qLower.includes('arrancar') || qLower.includes('bateria')) {
        respuestaIA = "Diagnóstico IA: Dificultades de encendido suelen estar relacionadas con la carga del alternador o batería del vehículo ligero.";
    }

    res.json({
        status: 'success',
        diagnostico: respuestaIA,
        recomendacionVisor3d: true
    });
});

module.exports = router;