/**
 * SISTEMA AUTOMOTRIZ - auth.js
 * Control de sesiones, autenticación, validación de roles y registro de vehículos.
 */

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (registerForm) {
        registerForm.addEventListener('submit', handleRegisterVehicle);
    }
});

/**
 * Maneja la lógica de inicio de sesión y redirección según el rol del usuario.
 */
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!email || !password) {
        alert("Por favor, complete todos los campos de acceso.");
        return;
    }

    console.log(`Autenticando credenciales para: ${email}`);

    // Simulación de enrutamiento por rol
    if (email.includes('admin')) {
        window.location.href = 'dashboard_admin.html';
    } else if (email.includes('mecanico')) {
        window.location.href = 'dashboard_mecanico.html';
    } else {
        window.location.href = 'dashboard_cliente.html';
    }
}

/**
 * Valida el registro de vehículos excluyendo estrictamente los de alto tonelaje.
 */
function handleRegisterVehicle(event) {
    event.preventDefault();
    const tipoVehiculoSelect = document.getElementById('tipo-vehiculo');
    
    if (!tipoVehiculoSelect) return;

    const tipoVehiculo = tipoVehiculoSelect.value;
    const categoriasExcluidas = ['camion_pesado', 'tractocamion', 'bus_alto_tonelaje', 'maquinaria_pesada'];

    // Regla de negocio del taller: Exclusión de transporte pesado
    if (categoriasExcluidas.includes(tipoVehiculo)) {
        alert("Restricción del Sistema: Este taller mecánico brinda servicios exclusivamente a vehículos ligeros y medianos (autos, SUVs y camionetas). No se admiten vehículos de alto tonelaje.");
        return;
    }

    alert("¡Vehículo registrado correctamente! Se ha generado su orden de servicio y código QR asignado.");
}