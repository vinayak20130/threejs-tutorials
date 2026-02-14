import * as THREE from 'https://cdn.skypack.dev/three@0.136';

import { OrbitControls } from 'https://cdn.skypack.dev/three@0.136/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'https://cdn.skypack.dev/three@0.136/examples/jsm/loaders/GLTFLoader'
// import Stats from 'https://cdn.skypack.dev/three@0.136/examples/jsm/libs/stats.module.js';
//

let scene;
let camera;
let camera2;
let renderer;
let renderer2;
const canvas = document.querySelector('.webgl');
const canvas2 = document.querySelector('.webgl2');

scene = new THREE.Scene();

const fov = 60;
const aspect = window.innerWidth / window.innerHeight;
const near = 0.1;
const far = 1000;

camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
camera.position.z = 2;
scene.add(camera);

camera2 = new THREE.PerspectiveCamera(fov, aspect, near, far);
camera2.position.x = 3;
scene.add(camera2);
 

renderer = new THREE.WebGLRenderer({
    canvas: canvas,

    antialias: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio((window.devicePixelRatio) ? window.devicePixelRatio : 1);
renderer.autoClear = false;
renderer.setClearColor(0x000000, 0.0);

renderer2 = new THREE.WebGLRenderer({
    canvas2: canvas2,
    
    antialias: true,
});
renderer2.setSize(window.innerWidth/2, window.innerHeight/2);
renderer2.setPixelRatio((window.devicePixelRatio) ? window.devicePixelRatio : 1);
renderer2.autoClear = false;
renderer2.setClearColor(0x000000, 0.0);

const controls = new OrbitControls(camera, renderer.domElement);

let materialArray = [];
let texture_ft = new THREE.TextureLoader().load('texture/frontleft.png');
let texture_bk = new THREE.TextureLoader().load('texture/frontright.png');
let texture_up = new THREE.TextureLoader().load('texture/frontup.png');
let texture_dn = new THREE.TextureLoader().load('texture/frontdown.png');
let texture_rt = new THREE.TextureLoader().load('texture/front.png');
let texture_lf = new THREE.TextureLoader().load('texture/fronttop.png');

materialArray.push(new THREE.MeshBasicMaterial({ map: texture_ft }));
materialArray.push(new THREE.MeshBasicMaterial({ map: texture_bk }));
materialArray.push(new THREE.MeshBasicMaterial({ map: texture_up }));
materialArray.push(new THREE.MeshBasicMaterial({ map: texture_dn }));
materialArray.push(new THREE.MeshBasicMaterial({ map: texture_rt }));
materialArray.push(new THREE.MeshBasicMaterial({ map: texture_lf }));

for (let i = 0; i < 6; i++)
    materialArray[i].side = THREE.BackSide;

let skyboxGeo = new THREE.BoxGeometry(1000, 1000, 1000);
let skybox = new THREE.Mesh(skyboxGeo, materialArray);
scene.add(skybox);
const ambientlight = new THREE.AmbientLight(0xffffff, 0.2);
scene.add(ambientlight);


const pointLight = new THREE.PointLight(0xffffff, 1)
pointLight.position.set(5, 8, -5);
scene.add(pointLight);
// const pointLightHelper = new THREE.PointLightHelper();
// pointLight.position.set(5, 3, -5);
// scene.add(pointLightHelper);
const pointLight2 = new THREE.PointLight(0xffffff, 1)
pointLight.position.set(5, 3, 5);
scene.add(pointLight2);

const group = new THREE.Group()

const loader = new GLTFLoader();
loader.load('./assets/bheeshma tank.glb', function(glb) {
    console.log(glb);
    const root = glb.scene;
    root.scale.set(0.07, 0.07, 0.07);
    // root.scale.set(1, 1, 1);
    group.add(root);
    scene.add(group);

})

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    render();
}, false);

window.addEventListener("keydown", function(event) {
    if (event.defaultPrevented) {
      return;
    }
    if (event.code === "ArrowDown"){
        // Handle "down"
        group.position.z -= 0.5
    } else if (event.code === "ArrowUp"){
        // Handle "up"
        group.position.z += 0.5
    } else if (event.code === "ArrowLeft"){
        // Handle "left"
        group.position.x -= 0.5
    } else if (event.code === "ArrowRight"){
        // Handle "right"
        group.position.x += 0.5
    }
    event.preventDefault();
  }, true);

const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () => {
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

const animate = () => {
    requestAnimationFrame(animate);

    controls.update();
    render();
};

const render = () => {
    renderer.render(scene, camera);
    renderer2.render(scene, camera2);
}

animate()