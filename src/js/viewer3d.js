/**
 * SISTEMA AUTOMOTRIZ - viewer3d.js
 * Lógica de Three.js para renderizar y manipular las piezas del motor en 3D.
 */

let scene, camera, renderer, motorMesh;

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('canvas-3d-container');
    if (container) {
        init3DViewer(container);
        setupPartSelectorListeners();
    }
});

/**
 * Inicializa la escena 3D, cámara, iluminación y renderizador WebGL.
 */
function init3DViewer(container) {
    // 1. Crear Escena
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0f19);

    // 2. Crear Cámara Perspectiva
    camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 2, 5);

    // 3. Crear Renderizador WebGL
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // 4. Configurar Iluminación Técnica
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x2563eb, 1.5);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // 5. Geometría Base (Simulación de bloque de motor / componente principal)
    const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
    const material = new THREE.MeshStandardMaterial({ 
        color: 0x334155, 
        metalness: 0.85, 
        roughness: 0.25 
    });
    motorMesh = new THREE.Mesh(geometry, material);
    scene.add(motorMesh);

    // 6. Iniciar bucle de animación
    animate();

    // Ajuste responsivo ante cambios de tamaño en la ventana
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

function animate() {
    requestAnimationFrame(animate);
    
    // Rotación suave del modelo para demostración interactiva
    if (motorMesh) {
        motorMesh.rotation.y += 0.004;
    }

    renderer.render(scene, camera);
}

/**
 * Gestiona los eventos de clic en el menú lateral para identificar componentes específicos del motor.
 */
function setupPartSelectorListeners() {
    const partItems = document.querySelectorAll('.part-item');
    const titleElement = document.getElementById('part-title');
    const descElement = document.getElementById('part-description');

    partItems.forEach(item => {
        item.addEventListener('click', () => {
            partItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const partName = item.getAttribute('data-name');
            const partDesc = item.getAttribute('data-desc');

            if (titleElement) titleElement.textContent = partName;
            if (descElement) descElement.textContent = partDesc;

            // Cambio visual dinámico en el objeto 3D al seleccionar una pieza
            if (motorMesh) {
                motorMesh.material.color.setHex(Math.random() * 0xffffff);
            }
        });
    });
}