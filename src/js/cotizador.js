/**
 * SISTEMA AUTOMOTRIZ - cotizador.js
 * Cálculo dinámico de repuestos, mano de obra y planes de pago flexibles.
 */

document.addEventListener('DOMContentLoaded', () => {
    const formCotizador = document.getElementById('form-cotizacion');
    if (formCotizador) {
        formCotizador.addEventListener('submit', calcularPresupuesto);
    }
});

/**
 * Calcula los costos totales y desglosa el plan de pagos en cuotas.
 */
function calcularPresupuesto(event) {
    event.preventDefault();

    const costoRepuestos = parseFloat(document.getElementById('costo-repuestos').value) || 0;
    const costoManoObra = parseFloat(document.getElementById('costo-mano-obra').value) || 0;
    const cuotasSeleccionadas = parseInt(document.getElementById('numero-cuotas').value) || 1;

    const subtotal = costoRepuestos + costoManoObra;
    const impuestoIVA = subtotal * 0.13; // Impuesto estándar aplicable
    const totalGeneral = subtotal + impuestoIVA;

    const valorCuota = totalGeneral / cuotasSeleccionadas;

    // Mostrar resultados en la interfaz
    document.getElementById('res-subtotal').textContent = `${subtotal.toFixed(2)} BOB`;
    document.getElementById('res-iva').textContent = `${impuestoIVA.toFixed(2)} BOB`;
    document.getElementById('res-total').textContent = `${totalGeneral.toFixed(2)} BOB`;
    document.getElementById('res-plan-pagos').textContent = `${cuotasSeleccionadas} cuotas de ${valorCuota.toFixed(2)} BOB`;

    console.log("Cotización generada exitosamente bajo los parámetros del taller.");
}