const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Particle Ring Implementation
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 15000;

const posArray = new Float32Array(particlesCount * 3);

for(let i = 0; i < particlesCount; i++) {
    // Torus shape
    // R = major radius, r = minor radius
    const R = 3;
    const r = 1;

    const u = Math.random() * Math.PI * 2; // angle around major axis
    const v = Math.random() * Math.PI * 2; // angle around minor axis

    // Add some randomness to volume
    const r_random = r + (Math.random() - 0.5) * 0.5;

    const x = (R + r_random * Math.cos(v)) * Math.cos(u);
    const y = (R + r_random * Math.cos(v)) * Math.sin(u);
    const z = r_random * Math.sin(v);

    posArray[i*3] = x;
    posArray[i*3+1] = y;
    posArray[i*3+2] = z;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

// Material
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.015,
    color: 0x00ffff,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Resize handler
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Mouse Interaction
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX - window.innerWidth / 2;
    mouseY = event.clientY - window.innerHeight / 2;
});

// Animation Loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    // Rotate the ring
    particlesMesh.rotation.y = elapsedTime * 0.1;
    particlesMesh.rotation.x = elapsedTime * 0.05; // Tumble it

    // Interactive rotation influence
    particlesMesh.rotation.y += mouseX * 0.0005;
    particlesMesh.rotation.x += mouseY * 0.0005;

    renderer.render(scene, camera);
}

animate();

// GSAP Animations
gsap.from("#ui header", {
    duration: 1.5,
    y: -50,
    opacity: 0,
    ease: "power3.out",
    delay: 0.5
});

gsap.from("#explore-btn", {
    duration: 1.5,
    y: 50,
    opacity: 0,
    ease: "power3.out",
    delay: 1
});

// Button Interaction
const btn = document.getElementById('explore-btn');
btn.addEventListener('mouseenter', () => {
    gsap.to(particlesMaterial, {
        size: 0.04,
        duration: 0.5
    });
    gsap.to(particlesMaterial.color, {
        r: 1, g: 0, b: 1, // Purple
        duration: 0.5
    });
    document.body.style.cursor = 'pointer';
});

btn.addEventListener('mouseleave', () => {
    gsap.to(particlesMaterial, {
        size: 0.015,
        duration: 0.5
    });
    gsap.to(particlesMaterial.color, {
        r: 0, g: 1, b: 1, // Cyan
        duration: 0.5
    });
    document.body.style.cursor = 'default';
});

// Click interaction (Burst effect simulation)
btn.addEventListener('click', () => {
    gsap.to(camera.position, {
        z: 2,
        duration: 0.5,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut"
    });
});
