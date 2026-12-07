/**
 * SISTEMA AUTOMOTRIZ - payments.routes.js
 * Rutas para cotizaciones, planes de pago, facturación y códigos QR
 */

const express = require('express');
const router = express.Router();

// Calcular Presupuesto y Planes de Pago
router.post('/quote', (req, res) => {
    const { repuestos = 0, manoObra = 0, cuotas = 1 } = req.body;

    const subtotal = parseFloat(repuestos) + parseFloat(manoObra);
    const iva = subtotal * 0.13; // Impuesto ley
    const totalGeneral = subtotal + iva;
    const valorCuota = totalGeneral / parseInt(cuotas);

    res.json({
        subtotal: subtotal.toFixed(2),
        iva: iva.toFixed(2),
        totalGeneral: totalGeneral.toFixed(2),
        planPagos: {
            cantidadCuotas: cuotas,
            montoPorCuota: valorCuota.toFixed(2)
        }
    });
});

// Generar Factura Digital y QR
router.post('/invoice', (req, res) => {
    const { ordenId, cliente, total } = req.body;

    res.status(201).json({
        status: 'success',
        facturaId: 'FAC-' + Math.floor(Math.random() * 9000 + 1000),
        ordenId: ordenId || 'ORD-GENERAL',
        montoTotal: total,
        qrGenerado: true,
        mensaje: 'Factura digital emitida y código QR de pago listo para banca móvil.'
    });
});

module.exports = router;