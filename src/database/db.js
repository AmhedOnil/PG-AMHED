/**
 * SISTEMA AUTOMOTRIZ - db.js
 * Módulo de Conexión y Configuración de la Base de Datos (MySQL / MariaDB)
 */

const mysql = require('mysql2/promise');

// Configuración del pool de conexiones para XAMPP (Localhost por defecto)
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',         // Usuario por defecto en XAMPP
    password: '',         // Contraseña por defecto (vacía en XAMPP)
    database: 'sistema_automotriz_db', // Nombre de la base de datos en phpMyAdmin
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

/**
 * Función para verificar la conexión inicial con la base de datos.
 */
async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log("¡Conexión exitosa con la Base de Datos MySQL (XAMPP)!");
        connection.release();
    } catch (error) {
        console.error("Error al conectar con la Base de Datos:", error.message);
    }
}

// Ejecutar prueba de conexión al iniciar
testConnection();

// Exportar el pool para ser utilizado en los controladores y rutas
module.exports = pool;