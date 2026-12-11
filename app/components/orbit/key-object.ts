import * as THREE from "three";

export function createCentralKey(parent: THREE.Object3D) {
  const key = new THREE.Group();
  const spin = new THREE.Group();
  const model = new THREE.Group();
  const metal = new THREE.MeshPhysicalMaterial({
    color: 0xb9c9d4,
    emissive: 0x07314a,
    emissiveIntensity: 0.28,
    roughness: 0.2,
    metalness: 0.88,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    transparent: true,
  });
  const accent = new THREE.MeshPhysicalMaterial({
    color: 0x50c9f3,
    emissive: 0x0877b8,
    emissiveIntensity: 0.55,
    roughness: 0.24,
    metalness: 0.65,
    clearcoat: 1,
    transparent: true,
  });

  const head = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.105, 24, 72), metal);
  head.position.x = -0.43;
  model.add(head);

  const headInset = new THREE.Mesh(
    new THREE.TorusGeometry(0.255, 0.012, 8, 64),
    accent,
  );
  headInset.position.set(-0.43, 0, 0.015);
  model.add(headInset);

  const shaftShape = new THREE.Shape();
  shaftShape.moveTo(-0.12, 0.125);
  shaftShape.lineTo(0.98, 0.125);
  shaftShape.lineTo(0.98, -0.055);
  shaftShape.lineTo(0.79, -0.055);
  shaftShape.lineTo(0.79, -0.22);
  shaftShape.lineTo(0.62, -0.22);
  shaftShape.lineTo(0.62, -0.055);
  shaftShape.lineTo(0.39, -0.055);
  shaftShape.lineTo(0.39, -0.165);
  shaftShape.lineTo(0.22, -0.165);
  shaftShape.lineTo(0.22, -0.055);
  shaftShape.lineTo(-0.12, -0.055);
  shaftShape.closePath();

  const shaft = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shaftShape, {
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.025,
      bevelThickness: 0.025,
      depth: 0.14,
      curveSegments: 16,
    }),
    metal,
  );
  shaft.position.z = -0.07;
  model.add(shaft);
  model.rotation.z = -Math.PI / 4;
  spin.add(model);

  const keyTexture = new THREE.TextureLoader().load("/key.webp");
  keyTexture.colorSpace = THREE.SRGBColorSpace;
  const imageMaterial = new THREE.MeshPhysicalMaterial({
    map: keyTexture,
    transparent: true,
    alphaTest: 0.04,
    depthWrite: false,
    side: THREE.DoubleSide,
    metalness: 0.3,
    roughness: 0.26,
    clearcoat: 0.85,
  });
  const image = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 1.67), imageMaterial);
  image.position.z = 0.13;
  image.renderOrder = 2;
  spin.add(image);
  key.add(spin);
  key.userData.spin = spin;

  const glow = new THREE.PointLight(0x49cfff, 2.2, 3.2);
  glow.position.set(0.1, 0, 0.8);
  key.add(glow);

  parent.add(key);
  return key;
}

export function disposeScene(scene: THREE.Scene) {
  const geometries = new Set<THREE.BufferGeometry>();
  const sceneMaterials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();

  scene.traverse((object) => {
    if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
      geometries.add(object.geometry);
      const objectMaterials = Array.isArray(object.material)
        ? object.material
        : [object.material];
      objectMaterials.forEach((material) => sceneMaterials.add(material));
    }
  });

  geometries.forEach((geometry) => geometry.dispose());
  sceneMaterials.forEach((material) => {
    material.dispose();
    const materialWithMaps = material as THREE.Material & {
      map?: THREE.Texture | null;
      alphaMap?: THREE.Texture | null;
      emissiveMap?: THREE.Texture | null;
      metalnessMap?: THREE.Texture | null;
      roughnessMap?: THREE.Texture | null;
    };
    [
      materialWithMaps.map,
      materialWithMaps.alphaMap,
      materialWithMaps.emissiveMap,
      materialWithMaps.metalnessMap,
      materialWithMaps.roughnessMap,
    ].forEach((texture) => {
      if (texture) textures.add(texture);
    });
  });
  textures.forEach((texture) => texture.dispose());
}
