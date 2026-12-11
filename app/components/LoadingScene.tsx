"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function LoadingScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 280;
    const height = container.clientHeight || 280;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.z = 5.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Multi-layered lighting for 3D shadow/depth effect
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const keyLight = new THREE.PointLight(0xe31b23, 30, 15);
    keyLight.position.set(3, 3, 3);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xffffff, 15, 12);
    rimLight.position.set(-3, -2, -2);
    scene.add(rimLight);

    // Root group for rotation
    const group = new THREE.Group();
    scene.add(group);

    // Layer 1: Inner Solid Core (Dark metallic with red emission)
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a0a,
      emissive: 0xe31b23,
      emissiveIntensity: 0.4,
      roughness: 0.15,
      metalness: 0.9,
    });
    const innerCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.9, 2), coreMat);
    group.add(innerCore);

    // Layer 2: Middle Wireframe (Floating geometric layer)
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xe31b23,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
    });
    const middleWire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, 1), wireMat);
    group.add(middleWire);

    // Layer 3: Outer Aura Shell (Transparent glowing outer layer)
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0xe31b23,
      emissive: 0xe31b23,
      emissiveIntensity: 0.2,
      roughness: 0.1,
      metalness: 0.1,
      transparent: true,
      opacity: 0.25,
      transmission: 0.6,
      side: THREE.DoubleSide,
    });
    const outerShell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 2), outerMat);
    group.add(outerShell);

    // Layer 4: Multi-layered Orbit Rings
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0xe31b23, transparent: true, opacity: 0.6 });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.018, 16, 120), ringMat1);
    ring1.rotation.x = Math.PI / 3;
    group.add(ring1);

    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3 });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.01, 16, 120), ringMat2);
    ring2.rotation.y = Math.PI / 4;
    group.add(ring2);

    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Multi-directional layered rotation for rich 3D depth
      group.rotation.x = elapsedTime * 0.25;
      group.rotation.y = elapsedTime * 0.35;
      
      innerCore.rotation.y = elapsedTime * -0.5;
      middleWire.rotation.x = elapsedTime * 0.4;
      middleWire.rotation.z = elapsedTime * 0.3;
      
      outerShell.rotation.y = elapsedTime * -0.2;
      ring1.rotation.z = elapsedTime * 0.4;
      ring2.rotation.x = elapsedTime * -0.3;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 280;
      const h = container.clientHeight || 280;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-72 w-72 sm:h-88 sm:w-88 filter drop-shadow-[0_20px_50px_rgba(227,27,35,0.35)]"
    />
  );
}
