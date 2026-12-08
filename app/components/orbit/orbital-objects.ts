import * as THREE from "three";

export function createCentralCore(parent: THREE.Object3D) {
  const core = new THREE.Group();
  const coreMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x80eaff,
    emissive: 0x087bb5,
    emissiveIntensity: 1.15,
    roughness: 0.19,
    metalness: 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.14,
  });
  const sphere = new THREE.Mesh(new THREE.IcosahedronGeometry(0.82, 5), coreMaterial);
  core.add(sphere);

  const innerLight = new THREE.Mesh(
    new THREE.SphereGeometry(0.57, 32, 32),
    new THREE.MeshBasicMaterial({
      color: 0x83f2ff,
      transparent: true,
      opacity: 0.18,
    }),
  );
  core.add(innerLight);

  const wireframe = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.85, 2),
    new THREE.MeshBasicMaterial({
      color: 0x8deeff,
      wireframe: true,
      transparent: true,
      opacity: 0.19,
    }),
  );
  core.add(wireframe);
  core.userData.wireframe = wireframe;
  parent.add(core);
  return core;
}

export function createOrbitalRing(
  parent: THREE.Object3D,
  radius: number,
  tilt: [number, number, number],
  opacity: number,
) {
  const group = new THREE.Group();
  group.rotation.set(...tilt);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(radius, 0.006, 6, 160),
    new THREE.MeshBasicMaterial({
      color: 0x55dff7,
      transparent: true,
      opacity,
    }),
  );
  group.add(ring);

  const marker = new THREE.Mesh(
    new THREE.SphereGeometry(0.035, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xd8fbff }),
  );
  marker.position.set(radius, 0, 0);
  group.add(marker);
  parent.add(group);
  return group;
}

export function createParticleSystem(parent: THREE.Object3D, count: number) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const colorA = new THREE.Color(0x43c9ed);
  const colorB = new THREE.Color(0xc5f5ff);

  for (let index = 0; index < count; index += 1) {
    const distance = 2.4 + Math.random() * 5.2;
    const angle = Math.random() * Math.PI * 2;
    positions[index * 3] = Math.cos(angle) * distance;
    positions[index * 3 + 1] = (Math.random() - 0.5) * 7;
    positions[index * 3 + 2] = Math.sin(angle) * distance;
    const color = colorA.clone().lerp(colorB, Math.random() * 0.7);
    colors[index * 3] = color.r;
    colors[index * 3 + 1] = color.g;
    colors[index * 3 + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const particles = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size: 0.025,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
      depthWrite: false,
    }),
  );
  parent.add(particles);
  return particles;
}

export function disposeScene(scene: THREE.Scene) {
  scene.traverse((object) => {
    if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
      object.geometry.dispose();
      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];
      materials.forEach((material) => material.dispose());
    }
  });
}
