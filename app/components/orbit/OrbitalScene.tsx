"use client";

import { animate, type JSAnimation } from "animejs";
import * as THREE from "three";
import { useEffect, useRef } from "react";
import type { DestinationIndex } from "./content";
import { createCentralKey, disposeScene } from "./key-object";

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
      onError("3D rendering is unavailable. Use the navigation controls to navigate.");
      return;
    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.25 : 1.75),
    );
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0x9ab5c5, 0.7));
    const keyLight = new THREE.PointLight(0x71eaff, 26, 18);
    keyLight.position.set(-2.2, 2.8, 3.5);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x267dff, 22, 16);
    rimLight.position.set(3, -1.5, -3);
    scene.add(rimLight);
    const fillLight = new THREE.PointLight(0xc9f2ff, 12, 12);
    fillLight.position.set(1, 2, 4);
    scene.add(fillLight);

    const key = createCentralKey(scene);
    const keySpin = key.userData.spin as THREE.Group;
    const flashLight = key.children.find(
      (child): child is THREE.PointLight => child instanceof THREE.PointLight,
    );

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const keyMaterials: THREE.MeshPhysicalMaterial[] = [];
    key.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];
      materials.forEach((material) => {
        if (material instanceof THREE.MeshPhysicalMaterial) {
          keyMaterials.push(material);
        }
      });
    });
    const baseEmissiveIntensities = keyMaterials.map(
      (material) => material.emissiveIntensity,
    );
    const visual = {
      reveal: reducedMotion.matches ? 1 : 0,
      hover: 0,
      pulse: 0,
    };

    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let lastFrameTime = 0;
    let previousSelection = selectedRef.current;
    let previousHover = hoveredRef.current;
    let hoverAnimation: JSAnimation | null = null;
    let interactionAnimation: JSAnimation | null = null;
    let clickRotationAnimation: JSAnimation | null = null;
    let entranceAnimation: JSAnimation | null = null;
    let rotationEntranceAnimation: JSAnimation | null = null;

    if (!reducedMotion.matches) {
      keySpin.rotation.y = -0.5;
      entranceAnimation = animate(visual, {
        reveal: 1,
        duration: 1100,
        ease: "out(3)",
      });
      rotationEntranceAnimation = animate(keySpin.rotation, {
        y: 0,
        duration: 1100,
        ease: "out(3)",
        onComplete: () => {
          rotationEntranceAnimation = null;
        },
      });
    }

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
      const delta = lastFrameTime
        ? Math.min((time - lastFrameTime) / 1000, 0.05)
        : 0;
      lastFrameTime = time;

      if (selectedRef.current !== previousSelection) {
        const selectionDelta = selectedRef.current - previousSelection;
        previousSelection = selectedRef.current;
        if (motionEnabled) {
          let shortestStep = ((selectionDelta % 6) + 6) % 6;
          if (shortestStep > 3) shortestStep -= 6;
          rotationEntranceAnimation?.cancel();
          rotationEntranceAnimation = null;
          clickRotationAnimation?.cancel();
          clickRotationAnimation = animate(keySpin.rotation, {
            y: keySpin.rotation.y - shortestStep * (Math.PI / 9),
            duration: 620,
            ease: "inOut(3)",
            onComplete: () => {
              clickRotationAnimation = null;
            },
          });
          interactionAnimation?.cancel();
          visual.pulse = 0;
          interactionAnimation = animate(visual, {
            pulse: [0, 1, 0],
            duration: 760,
            ease: "out(3)",
          });
        }
      }

      if (hoveredRef.current !== previousHover) {
        previousHover = hoveredRef.current;
        hoverAnimation?.cancel();
        if (motionEnabled) {
          hoverAnimation = animate(visual, {
            hover: previousHover === null ? 0 : 1,
            duration: 420,
            ease: "out(3)",
          });
        } else {
          visual.hover = previousHover === null ? 0 : 1;
        }
      }

      if (motionEnabled) {
        pointerX += (targetX - pointerX) * 0.025;
        pointerY += (targetY - pointerY) * 0.025;
        key.rotation.x += (pointerX - key.rotation.x) * 0.018;
        key.rotation.y += (pointerY - key.rotation.y) * 0.018;
        key.position.y = Math.sin(seconds * 0.7) * 0.045;
        if (!clickRotationAnimation && !rotationEntranceAnimation) {
          keySpin.rotation.y += delta * 0.18;
        }
        keySpin.rotation.x = Math.sin(seconds * 0.28) * 0.025;
      }

      key.scale.setScalar((0.7 + visual.reveal * 0.3) * (1 + visual.hover * 0.06));
      keyMaterials.forEach((material, index) => {
        material.opacity = visual.reveal;
        material.emissiveIntensity =
          baseEmissiveIntensities[index] + visual.hover * 0.2 + visual.pulse * 0.55;
      });
      keyLight.intensity = 26 + visual.hover * 10;
      fillLight.intensity = 12 + visual.hover * 5;
      if (flashLight) {
        flashLight.intensity = 2.2 + visual.hover * 1.8 + visual.pulse * 5;
      }
      renderer.render(scene, camera);
    });

    return () => {
      resizeObserver.disconnect();
      renderer.setAnimationLoop(null);
      host.removeEventListener("pointermove", handlePointerMove);
      host.removeEventListener("pointerleave", handlePointerLeave);
      entranceAnimation?.cancel();
      hoverAnimation?.cancel();
      interactionAnimation?.cancel();
      clickRotationAnimation?.cancel();
      rotationEntranceAnimation?.cancel();
      disposeScene(scene);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onError]);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-1 h-full w-full [&_canvas]:absolute [&_canvas]:inset-0 [&_canvas]:block [&_canvas]:h-full [&_canvas]:w-full"
      ref={hostRef}
    />
  );
}
