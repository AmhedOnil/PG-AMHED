/**
 * SISTEMA AUTOMOTRIZ - vehicles.routes.js
 * Rutas para el registro y control de vehículos ligeros y medianos
 */

const express = require('express');
const router = express.Router();

// Registro de Vehículos (Con validación de exclusión de transporte pesado)
router.post('/register', (req, res) => {
    const { tipoVehiculo, placa, modelo, propietarioId } = req.body;
    
    const categoriasExcluidas = ['camion_pesado', 'tractocamion', 'bus_alto_tonelaje', 'maquinaria_pesada'];

    if (categoriasExcluidas.includes(tipoVehiculo)) {
        return res.status(400).json({
            error: 'Restricción de Negocio',
            detalles: 'El taller mecánico brinda servicios exclusivamente a vehículos ligeros y medianos. No se admiten unidades de alto tonelaje.'
        });
    }

    res.status(201).json({
        status: 'success',
        mensaje: 'Vehículo registrado correctamente. Orden y QR generados.',
        ordenId: 'ORD-' + Math.floor(Math.random() * 90000 + 10000)
    });
});

// Obtener detalles del vehículo y estado en el taller
router.get('/:placa', (req, res) => {
    const { placa } = req.params;
    res.json({
        placa: placa.toUpperCase(),
        tipo: 'Automóvil Liviano',
        estadoActual: 'En Mantenimiento (Revisión de Frenos)',
        mecanicoAsignado: 'Ing. Carlos Mendoza'
    });
});

module.exports = router;