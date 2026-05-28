import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.158/build/three.module.js';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({
    alpha:true,
    antialias:true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.setPixelRatio(
    window.devicePixelRatio
);

document.body.appendChild(
    renderer.domElement
);

renderer.domElement.style.position = "fixed";
renderer.domElement.style.top = "0";
renderer.domElement.style.left = "0";
renderer.domElement.style.zIndex = "-5";

/* ========================================= */
/* PARTICLES */
/* ========================================= */

const particlesGeometry =
new THREE.BufferGeometry();

const particleCount = 4000;

const positions =
new Float32Array(particleCount * 3);

for(let i = 0; i < particleCount * 3; i++){

    positions[i] =
    (Math.random() - 0.5) * 20;

}

particlesGeometry.setAttribute(

    'position',

    new THREE.BufferAttribute(
        positions,
        3
    )

);

const particlesMaterial =
new THREE.PointsMaterial({

    size:0.015,

    color:'#7c4dff',

    transparent:true,

    opacity:0.8

});

const particlesMesh =
new THREE.Points(

    particlesGeometry,
    particlesMaterial

);

scene.add(particlesMesh);

/* ========================================= */
/* FLOATING RINGS */
/* ========================================= */

const ringGeometry =
new THREE.TorusGeometry(
    3,
    0.02,
    16,
    100
);

const ringMaterial =
new THREE.MeshBasicMaterial({

    color:0x00d4ff,

    transparent:true,

    opacity:0.25

});

const ring =
new THREE.Mesh(
    ringGeometry,
    ringMaterial
);

scene.add(ring);

ring.rotation.x = 1.5;

/* ========================================= */
/* SECOND RING */
/* ========================================= */

const ring2 =
new THREE.Mesh(
    ringGeometry,
    new THREE.MeshBasicMaterial({

        color:0x7c4dff,

        transparent:true,

        opacity:0.2

    })
);

ring2.scale.set(1.4,1.4,1.4);

scene.add(ring2);

/* ========================================= */
/* MOUSE EFFECT */
/* ========================================= */

let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", (event)=>{

    mouseX =
    (event.clientX / window.innerWidth - 0.5);

    mouseY =
    (event.clientY / window.innerHeight - 0.5);

});

/* ========================================= */
/* ANIMATION */
/* ========================================= */

function animate(){

    requestAnimationFrame(animate);

    particlesMesh.rotation.y += 0.0008;

    ring.rotation.z += 0.002;

    ring2.rotation.z -= 0.0015;

    camera.position.x +=
    (mouseX * 2 - camera.position.x) * 0.02;

    camera.position.y +=
    (-mouseY * 2 - camera.position.y) * 0.02;

    renderer.render(scene, camera);

}

animate();

/* ========================================= */
/* RESPONSIVE */
/* ========================================= */

window.addEventListener(
    "resize",
    ()=>{

        camera.aspect =
        window.innerWidth /
        window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

    }
);