/**
 * SISTEMA AUTOMOTRIZ - ai.controller.js
 * Lógica de negocio para el asistente de diagnóstico por IA.
 */

/**
 * Procesa la consulta técnica del usuario y genera un diagnóstico preliminar.
 */
async function procesarDiagnosticoIA(req, res) {
    const { query, vehiculoId } = req.body;

    if (!query) {
        return res.status(400).json({ error: 'La consulta técnica no puede estar vacía.' });
    }

    const qLower = query.toLowerCase();
    let respuestaIA = "He registrado los síntomas en el sistema. Te sugiero revisar el componente en el visor 3D para una identificación precisa.";

    if (qLower.includes('freno') || qLower.includes('ruido')) {
        respuestaIA = "Diagnóstico IA: Un ruido metálico al frenar suele indicar desgaste crítico en las pastillas o discos. Se recomienda inspección visual en el taller.";
    } else if (qLower.includes('arrancar') || qLower.includes('bateria')) {
        respuestaIA = "Diagnóstico IA: Las dificultades de encendido apuntan a fallas en el alternador, bujías o capacidad de carga de la batería.";
    }

    res.json({
        status: 'success',
        diagnostico: respuestaIA,
        recomendacionVisor3d: true
    });
}

module.exports = {
    procesarDiagnosticoIA
};