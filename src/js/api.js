/**
 * SISTEMA AUTOMOTRIZ - api.js
 * Capa de comunicación centralizada (Fetch API) hacia el backend.
 */

const API_BASE_URL = "http://localhost:3000/api";

/**
 * Realiza peticiones HTTP genéricas al servidor del taller.
 */
async function apiRequest(endpoint, method = 'GET', data = null) {
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
        }
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(`${API_BASE_URL}/${endpoint}`, options);
        
        if (!response.ok) {
            throw new Error(`Error en la petición: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Falla en la comunicación con el Backend:", error);
        throw error;
    }
}

// Exportar funciones de servicio para los módulos
const apiService = {
    login: (credenciales) => apiRequest('auth/login', 'POST', credenciales),
    registrarVehiculo: (vehiculoData) => apiRequest('vehicles/register', 'POST', vehiculoData),
    obtenerCotizacion: (cotizacionData) => apiRequest('finance/quote', 'POST', cotizacionData),
    enviarMensajeIA: (pregunta) => apiRequest('ai/diagnose', 'POST', { query: pregunta })
};