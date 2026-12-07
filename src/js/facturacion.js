/**
 * SISTEMA AUTOMOTRIZ - facturacion.js
 * Generación de recibos, facturas electrónicas y códigos QR de pago.
 */

document.addEventListener('DOMContentLoaded', () => {
    const btnGenerarQR = document.getElementById('btn-generar-qr');
    if (btnGenerarQR) {
        btnGenerarQR.addEventListener('click', simularGeneracionQR);
    }
});

/**
 * Simula la generación de un código QR y factura digital vinculada al identificador de la orden.
 */
function simularGeneracionQR() {
    const contenedorQR = document.getElementById('qr-display-container');
    const idOrden = document.getElementById('orden-id')?.value || "TALLER-2026-001";

    if (!contenedorQR) return;

    contenedorQR.innerHTML = `
        <div class="qr-box" style="padding: 1rem; background: white; border: 1px solid #cbd5e1; border-radius: 8px; text-align: center;">
            <p style="font-weight: bold; margin-bottom: 0.5rem; color: #0f172a;">QR de Pago - Orden #${idOrden}</p>
            <div style="width: 150px; height: 150px; background: #e2e8f0; margin: 0 auto; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; color: #64748b;">
                [Imagen Código QR]
            </div>
            <p style="font-size: 0.75rem; margin-top: 0.5rem; color: #059669;">Listo para escanear con banca móvil</p>
        </div>
    `;

    console.log(`Código QR y factura digital emitidos para la orden: ${idOrden}`);
}