
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0xcda66b, 35, 150);

const camera = new THREE.PerspectiveCamera(
  65, innerWidth / innerHeight, 0.1, 300
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.shadowMap.enabled = true;
document.getElementById('game').appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xbde4ff, 0x9b7040, 1.5));

const sun = new THREE.DirectionalLight(0xffffff, 2);
sun.position.set(-20, 35, 15);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
scene.add(sun);

// الصحراء
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(250, 300, 90, 90),
  new THREE.MeshStandardMaterial({ color: 0xc99b54, roughness: 1 })
);

ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.1;
scene.add(ground);

// الطريق
const road = new THREE.Mesh(
  new THREE.PlaneGeometry(13, 300),
  new THREE.MeshStandardMaterial({ color: 0x987044, roughness: 1 })
);
road.rotation.x = -Math.PI / 2;
road.position.set(0, 0.02, -35);
scene.add(road);

// خطوط الطريق
const lines = [];

for (let i = 0; i < 30; i++) {
  const line = new THREE.Mesh(
    new THREE.BoxGeometry(0.15, 0.04, 3),
    new THREE.MeshStandardMaterial({ color: 0xffe0a0 })
  );
  line.position.set(0, 0.08, -i * 10);
  scene.add(line);
  lines.push(line);
}

// السيارة
const car = new THREE.Group();
scene.add(car);

const red = new THREE.MeshStandardMaterial({
  color: 0xb92319,
  metalness: 0.4,
  roughness: 0.35
});
// ===== REALISTIC RALLY 4x4 CAR =====

const car = new THREE.Group();
scene.add(car);

const bodyMat = new THREE.MeshStandardMaterial({
  color: 0xb51f16,
  metalness: 0.65,
  roughness: 0.28
});

const blackMat = new THREE.MeshStandardMaterial({
  color: 0x15191d,
  roughness: 0.75
});

const glassMat = new THREE.MeshStandardMaterial({
  color: 0x102b3d,
  metalness: 0.5,
  roughness: 0.18
});

const chromeMat = new THREE.MeshStandardMaterial({
  color: 0xbfc5ca,
  metalness: 0.85,
  roughness: 0.2
});

const lightMat = new THREE.MeshStandardMaterial({
  color: 0xfff2c0,
  emissive: 0xffd477,
  emissiveIntensity: 1.5
});

function carBox(w, h, d, mat, x, y, z) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    mat
  );
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  car.add(mesh);
  return mesh;
}

// الهيكل السفلي
carBox(2.25, 0.65, 4.3, bodyMat, 0, 1.05, 0);

// غطاء المحرك
carBox(2.15, 0.25, 1.25, bodyMat, 0, 1.48, 1.35);

// المقصورة
carBox(1.85, 0.95, 2.05, glassMat, 0, 1.9, -0.35);

// السقف
carBox(1.95, 0.16, 2.1, bodyMat, 0, 2.4, -0.35);

// الصدام الأمامي والخلفي
carBox(2.35, 0.25, 0.3, blackMat, 0, 0.8, 2.2);
carBox(2.35, 0.25, 0.3, blackMat, 0, 0.8, -2.2);

// المصابيح الأمامية
for (const x of [-0.75, 0.75]) {
  carBox(0.42, 0.22, 0.08, lightMat, x, 1.35, 2.19);
}

// العجلات
const wheels = [];

for (const x of [-1.17, 1.17]) {
  for (const z of [-1.4, 1.4]) {
    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.49, 0.49, 0.36, 32),
      blackMat
    );

    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, 0.58, z);
    wheel.castShadow = true;
    car.add(wheel);
    wheels.push(wheel);

    const rim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.38, 24),
      chromeMat
    );

    rim.rotation.z = Math.PI / 2;
    rim.position.copy(wheel.position);
    car.add(rim);
  }
}

car.position.set(0, 0, 4);


const dark = new THREE.MeshStandardMaterial({ color: 0x171b20 });
const glass = new THREE.MeshStandardMaterial({
  color: 0x183747,
  metalness: 0.4,
  roughness: 0.2
});

function box(w, h, d, material, x, y, z) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    material
  );
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  car.add(mesh);
  return mesh;
}

box(2.2, 0.75, 4.1, red, 0, 1.05, 0);
box(1.8, 0.85, 2, glass, 0, 1.75, -0.25);
box(2.05, 0.2, 1.15, red, 0, 1.48, 1.35);

const wheels = [];

for (const x of [-1.12, 1.12]) {
  for (const z of [-1.35, 1.35]) {
    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.48, 0.48, 0.32, 24),
      dark
    );
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, 0.58, z);
    car.add(wheel);
    wheels.push(wheel);
  }
}

car.position.set(0, 0, 4);

// الصخور
const obstacles = [];

for (let i = 0; i < 30; i++) {
  const rock = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.7, 1),
    new THREE.MeshStandardMaterial({ color: 0x81705a })
  );

  rock.position.set(
    (Math.random() > 0.5 ? 1 : -1) * (8 + Math.random() * 8),
    0.5,
    -i * 10 - 10
  );

  scene.add(rock);
  obstacles.push(rock);
}

// التحكم
const keys = {};
let steering = 0;
let speed = 65;
let distance = 0;

window.addEventListener('keydown', e => {
  keys[e.key.toLowerCase()] = true;
});

window.addEventListener('keyup', e => {
  keys[e.key.toLowerCase()] = false;
});

function bindButton(id, direction) {
  const button = document.getElementById(id);

  button.addEventListener('pointerdown', e => {
    e.preventDefault();
    steering = direction;
  });

  const release = () => {
    if (steering === direction) steering = 0;
  };

  button.addEventListener('pointerup', release);
  button.addEventListener('pointerleave', release);
  button.addEventListener('pointercancel', release);
}

bindButton('left', -1);
bindButton('right', 1);

// الكاميرا
camera.position.set(0, 6, 13);

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const dt = Math.min(clock.getDelta(), 0.05);

  const direction =
    steering ||
    (keys.arrowleft || keys.a ? -1 : 0) ||
    (keys.arrowright || keys.d ? 1 : 0);

  car.position.x += direction * 7 * dt;
  car.position.x = THREE.MathUtils.clamp(car.position.x, -5, 5);

  car.rotation.z = THREE.MathUtils.lerp(
    car.rotation.z, -direction * 0.16, dt * 5
  );

  wheels.forEach(wheel => {
    wheel.rotation.x += speed * dt * 0.025;
  });

  const movement = speed * dt * 0.12;

  distance += movement;

  lines.forEach(line => {
    line.position.z += movement;
    if (line.position.z > 15) line.position.z -= 300;
  });

  obstacles.forEach(rock => {
    rock.position.z += movement;
    if (rock.position.z > 15) rock.position.z -= 300;
  });

  camera.position.x +=
    (car.position.x * 0.65 - camera.position.x) * dt * 3;

  camera.position.z = car.position.z + 9;
  camera.lookAt(car.position.x, 1, car.position.z - 5);

  document.getElementById('speed').textContent = Math.round(speed);
  document.getElementById('distance').textContent = Math.floor(distance);

  renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
