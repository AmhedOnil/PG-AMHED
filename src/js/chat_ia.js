/**
 * SISTEMA AUTOMOTRIZ - chat_ia.js
 * Lógica del asistente virtual para diagnóstico y análisis en tiempo real.
 */

document.addEventListener('DOMContentLoaded', () => {
    const chatContainer = document.getElementById('ai-chat-messages');
    const sendButton = document.getElementById('ai-send-btn');
    const inputField = document.getElementById('ai-chat-input');

    if (sendButton && inputField) {
        sendButton.addEventListener('click', () => enviarMensajeIA(inputField, chatContainer));
        inputField.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                enviarMensajeIA(inputField, chatContainer);
            }
        });
    }
});

/**
 * Procesa el envío del mensaje del usuario y simula la respuesta contextual de la IA.
 */
function enviarMensajeIA(input, container) {
    const mensaje = input.value.trim();
    if (mensaje === "") return;

    // Agregar mensaje del usuario a la interfaz
    agregarBurbujaChat(container, mensaje, 'outgoing');
    input.value = "";
    container.scrollTop = container.scrollHeight;

    // Simular procesamiento del modelo de IA analizando los síntomas del motor
    setTimeout(() => {
        const respuestaIA = generarRespuestaDiagnostico(mensaje);
        agregarBurbujaChat(container, respuestaIA, 'incoming');
        container.scrollTop = container.scrollHeight;
    }, 800);
}

/**
 * Añade una burbuja de mensaje formateada al contenedor del chat.
 */
function agregarBurbujaChat(container, texto, tipo) {
    const bubble = document.createElement('div');
    bubble.className = `message-bubble ${tipo}`;
    bubble.textContent = texto;
    container.appendChild(bubble);
}

/**
 * Genera respuestas simuladas basadas en palabras clave técnicas del motor.
 */
function generarRespuestaDiagnostico(consulta) {
    const query = consulta.toLowerCase();
    if (query.includes('freno') || query.includes('ruido')) {
        return "Diagnóstico IA: Un ruido al frenar suele indicar desgaste en las pastillas o discos de freno. Te sugiero revisar el componente en el visor 3D y agendar una revisión.";
    } else if (query.includes('motor') || query.includes('arrancar')) {
        return "Diagnóstico IA: Dificultades al arrancar pueden estar vinculadas al sistema de encendido o batería. ¿Deseas generar una pre-cotización estimada?";
    } else {
        return "Diagnóstico IA: He registrado tu consulta sobre el sistema. Analizaré el historial del vehículo ligero para sugerir los repuestos adecuados.";
    }
}