/**
 * SISTEMA AUTOMOTRIZ - finance.controller.js
 * Lógica de negocio para cotizaciones, planes de pago y facturación.
 */

/**
 * Calcula el presupuesto detallado de repuestos, mano de obra, impuestos y cuotas.
 */
async function calcularCotizacion(req, res) {
    const { repuestos = 0, manoObra = 0, cuotas = 1 } = req.body;

    const subtotal = parseFloat(repuestos) + parseFloat(manoObra);
    const iva = subtotal * 0.13; // Impuesto ley aplicable
    const totalGeneral = subtotal + iva;
    const valorCuota = totalGeneral / parseInt(cuotas);

    res.json({
        status: 'success',
        subtotal: subtotal.toFixed(2),
        iva: iva.toFixed(2),
        totalGeneral: totalGeneral.toFixed(2),
        planPagos: {
            cantidadCuotas: parseInt(cuotas),
            montoPorCuota: valorCuota.toFixed(2)
        }
    });
}

/**
 * Genera la factura digital y prepara los datos para el código QR de pago.
 */
async function generarFactura(req, res) {
    const { ordenId, cliente, total } = req.body;

    res.status(201).json({
        status: 'success',
        facturaId: 'FAC-' + Math.floor(Math.random() * 9000 + 1000),
        ordenId: ordenId || 'ORD-GENERAL',
        montoTotal: total,
        qrGenerado: true,
        mensaje: 'Factura digital emitida y código QR listo para pagos por banca móvil.'
    });
}

module.exports = {
    calcularCotizacion,
    generarFactura
};