
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

console.log("NASA MOON PROJECT STARTED");

// =====================================
// 1. CREATE THE 3D SCENE
// =====================================

const scene = new THREE.Scene();

const canvas = document.querySelector('#silver-sphere');

if (!canvas) {
    throw new Error("Moon canvas not found!");
}

// =====================================
// 2. CREATE THE CAMERA
// =====================================

const camera = new THREE.PerspectiveCamera(
    45,
    1,
    0.1,
    100
);

camera.position.set(0, 0, 4.5);

// =====================================
// 3. CREATE THE RENDERER
// =====================================

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;

// =====================================
// 4. ADD REALISTIC LIGHTING
// =====================================

const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.0
);

scene.add(ambientLight);

const sunlight = new THREE.DirectionalLight(
    0xffffff,
    3.5
);

sunlight.position.set(-4, 3, 5);
scene.add(sunlight);

const fillLight = new THREE.DirectionalLight(
    0xc5d8ff,
    1.2
);

fillLight.position.set(4, 0, 3);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(
    0xffffff,
    2
);

rimLight.position.set(-3, -2, -4);
scene.add(rimLight);

// =====================================
// 5. LOAD NASA'S MOON MODEL
// =====================================

const loader = new GLTFLoader();

let moon = null;

loader.load(
    './moon_small.glb',

    function (gltf) {

        moon = new THREE.Group();

        const model = gltf.scene;

        const box = new THREE.Box3().setFromObject(model);

        const center = box.getCenter(
            new THREE.Vector3()
        );

        const size = box.getSize(
            new THREE.Vector3()
        );

        const maxDimension = Math.max(
            size.x,
            size.y,
            size.z
        );

        model.position.sub(center);

        // ENLARGED MOON SIZE
        const scale = 3.25 / maxDimension;

        model.scale.setScalar(scale);

        moon.add(model);

        scene.add(moon);

        console.log("NASA MOON MODEL LOADED SUCCESSFULLY");

    },

    function (progress) {

        if (progress.total > 0) {
            const percentage = Math.round(
                (progress.loaded / progress.total) * 100
            );

            console.log("Moon loading: " + percentage + "%");
        }

    },

    function (error) {

        console.error("MOON MODEL FAILED TO LOAD:", error);

    }
);

// =====================================
// 6. RESPONSIVE CANVAS SIZE
// =====================================

function resizeScene() {

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height, false);

}

window.addEventListener('resize', resizeScene);

resizeScene();

// =====================================
// 7. SMOOTH MOON ANIMATION
// =====================================

const clock = new THREE.Clock();

function animate() {

    requestAnimationFrame(animate);

    const delta = clock.getDelta();
    const elapsed = clock.elapsedTime;

    if (moon) {

        moon.rotation.y += delta * (Math.PI * 2 / 60);

        moon.position.y = Math.sin(elapsed * 0.7) * 0.04;

    }

    renderer.render(scene, camera);

}

animate();

console.log("MOON ANIMATION STARTED");


// =====================================
// 8. SCROLL REVEAL ANIMATIONS
// =====================================

const revealElements = document.querySelectorAll(
    '.about, .skills, .projects, .contact'
);

const projectCards = document.querySelectorAll(
    '.project-card'
);

const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

if (!prefersReducedMotion) {

    // Add reveal class to sections
    revealElements.forEach(function (element) {

        element.classList.add('reveal');

    });

    // Add reveal class to project cards
    projectCards.forEach(function (card, index) {

        card.classList.add('reveal');

        card.style.transitionDelay = `${index * 0.12}s`;

    });

    // Observe elements while scrolling
    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add('active');

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    // Start observing sections
    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });

    // Start observing project cards
    projectCards.forEach(function (card) {

        revealObserver.observe(card);

    });

}

console.log("SCROLL REVEAL ANIMATIONS INITIALIZED");
