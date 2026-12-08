"use client";

import * as THREE from "three";
import { useEffect, useRef } from "react";
import type { DestinationIndex } from "./content";
import {
  createCentralCore,
  createOrbitalRing,
  createParticleSystem,
  disposeScene,
} from "./orbital-objects";

type OrbitalSceneProps = {
  selectedIndex: DestinationIndex;
  hoveredIndex: DestinationIndex | null;
  onError: (message: string) => void;
};

export default function OrbitalScene({
  selectedIndex,
  hoveredIndex,
  onError,
}: OrbitalSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef(selectedIndex);
  const hoveredRef = useRef(hoveredIndex);

  useEffect(() => {
    selectedRef.current = selectedIndex;
  }, [selectedIndex]);

  useEffect(() => {
    hoveredRef.current = hoveredIndex;
  }, [hoveredIndex]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
    camera.position.set(0, 0, 9.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      onError("3D rendering is unavailable. Use the menu links below to navigate.");
      return;
    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.25 : 1.75),
    );
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0x61b8dc, 0.65));
    const keyLight = new THREE.PointLight(0x71eaff, 26, 18);
    keyLight.position.set(-2.2, 2.8, 3);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x267dff, 18, 16);
    rimLight.position.set(3, -1.5, -2);
    scene.add(rimLight);

    const root = new THREE.Group();
    scene.add(root);
    const core = createCentralCore(root);
    const rings = [
      createOrbitalRing(root, 1.45, [0.85, 0.15, 0.08], 0.48),
      createOrbitalRing(root, 1.9, [1.12, -0.5, -0.12], 0.3),
      createOrbitalRing(root, 2.35, [0.45, 0.78, 0.25], 0.19),
    ];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const particleCount = window.innerWidth < 600 ? 70 : window.innerWidth < 1000 ? 125 : 220;
    const particles = createParticleSystem(root, particleCount);
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let pulse = 0;
    let previousSelection = selectedRef.current;
    let pulseUntil = 0;

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.position.z = width < 600 ? 10.8 : width < 900 ? 10 : 9.5;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const resizeObserver = new ResizeObserver(resize);
    const handlePointerMove = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect();
      targetY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.17;
      targetX = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.12;
    };
    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    host.addEventListener("pointermove", handlePointerMove);
    host.addEventListener("pointerleave", handlePointerLeave);
    resizeObserver.observe(host);
    resize();

    renderer.setAnimationLoop((time) => {
      const motionEnabled = !reducedMotion.matches;
      const seconds = time * 0.001;

      if (selectedRef.current !== previousSelection) {
        previousSelection = selectedRef.current;
        pulseUntil = time + 760;
      }

      if (motionEnabled) {
        pointerX += (targetX - pointerX) * 0.025;
        pointerY += (targetY - pointerY) * 0.025;
        root.rotation.x += (pointerX - root.rotation.x) * 0.018;
        root.rotation.y += (pointerY - root.rotation.y) * 0.018;
        root.rotation.z += 0.00016;
        core.position.y = Math.sin(seconds * 0.7) * 0.045;
        core.rotation.y = seconds * 0.08;
        core.rotation.x = Math.sin(seconds * 0.28) * 0.04;
        (core.userData.wireframe as THREE.Mesh).rotation.y = -seconds * 0.035;
        rings[0].rotation.z += hoveredRef.current === null ? 0.00045 : 0.00065;
        rings[1].rotation.z -= 0.00028;
        rings[2].rotation.y += 0.0002;
        particles.rotation.y += hoveredRef.current === null ? 0.00008 : 0.00014;
      }

      const selectedPulse = selectedRef.current === 0 ? 0.035 : 0.075;
      const energyPulse = Math.max(0, (pulseUntil - time) / 760) * 0.28;
      pulse += (selectedPulse + energyPulse - pulse) * 0.08;
      const scale = 1 + pulse + (motionEnabled ? Math.sin(seconds * 1.25) * 0.012 : 0);
      core.scale.setScalar(scale);
      renderer.render(scene, camera);
    });

    return () => {
      resizeObserver.disconnect();
      renderer.setAnimationLoop(null);
      host.removeEventListener("pointermove", handlePointerMove);
      host.removeEventListener("pointerleave", handlePointerLeave);
      disposeScene(scene);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onError]);

  return <div aria-hidden="true" className="orbital-canvas" ref={hostRef} />;
}
