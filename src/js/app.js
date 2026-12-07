/**
 * SISTEMA AUTOMOTRIZ - SCRIPT PRINCIPAL (app.js)
 * Control de interacciones generales del esqueleto frontend.
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log("Sistema Automotriz inicializado correctamente.");

    setupChatWidget();
});

/**
 * Controla la funcionalidad visual del widget de chat con IA en tiempo real.
 */
function setupChatWidget() {
    const toggleBtn = document.getElementById('toggle-chat');
    const chatBody = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-chat');

    let isOpen = true;

    // Minimizar / Maximizar chat
    toggleBtn.addEventListener('click', () => {
        isOpen = !isOpen;
        chatBody.style.display = isOpen ? 'block' : 'none';
        toggleBtn.textContent = isOpen ? '▲' : '▼';
    });

    // Simulación de envío de mensajes hacia la IA
    sendBtn.addEventListener('click', () => {
        const text = chatInput.value.trim();
        if (text === '') return;

        // Mostrar mensaje del usuario
        const userMsg = document.createElement('p');
        userMsg.style.textAlign = 'right';
        userMsg.style.color = '#2563eb';
        userMsg.textContent = text;
        chatBody.appendChild(userMsg);

        chatInput.value = '';
        chatBody.scrollTop = chatBody.scrollHeight;

        // Respuesta simulada del sistema IA (aquí se conectará luego el backend)
        setTimeout(() => {
            const aiMsg = document.createElement('p');
            aiMsg.className = 'ai-message';
            aiMsg.textContent = "Analizando componente... Recibido: \"" + text + "\". En breve te daré una pre-cotización.";
            chatBody.appendChild(aiMsg);
            chatBody.scrollTop = chatBody.scrollHeight;
        }, 1000);
    });
}