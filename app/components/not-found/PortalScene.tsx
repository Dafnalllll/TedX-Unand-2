"use client";

import { animate, createTimeline, type JSAnimation, type Timeline } from "animejs";
import * as THREE from "three";
import { useEffect, useRef } from "react";

type PortalSceneProps = {
  activated: boolean;
  onError: (message: string) => void;
  onSequenceComplete: () => void;
};

export default function PortalScene({
  activated,
  onError,
  onSequenceComplete,
}: PortalSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<Timeline | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.set(0.65, 0, 9);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      onError("3D rendering is unavailable. The home button is still available.");
      return;
    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.25 : 1.75),
    );
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffe6b5, 0.55));
    const keyLight = new THREE.PointLight(0xe8b75b, 22, 14);
    keyLight.position.set(2.5, 2.5, 3.5);
    scene.add(keyLight);

    const portalLight = new THREE.PointLight(0xc3851d, 3, 7);
    portalLight.position.set(1.15, 0, -0.2);
    scene.add(portalLight);

    const portal = new THREE.Group();
    portal.position.set(1.15, 0, -0.35);
    scene.add(portal);

    const energyMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPower: { value: 0.14 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uPower;
        varying vec2 vUv;
        void main() {
          vec2 centered = vUv - 0.5;
          float radius = length(centered);
          float edge = smoothstep(0.52, 0.12, radius);
          float ripple = 0.78 + 0.22 * sin(radius * 65.0 - uTime * 2.0);
          float core = smoothstep(0.46, 0.02, radius);
          float alpha = (edge * 0.2 + core * 0.28) * ripple * uPower;
          vec3 amber = vec3(0.76, 0.42, 0.08);
          vec3 gold = vec3(0.91, 0.72, 0.36);
          gl_FragColor = vec4(mix(amber, gold, core), alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const energy = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 3.3), energyMaterial);
    energy.position.z = -0.08;
    portal.add(energy);

    const ringMaterials = [
      new THREE.MeshBasicMaterial({
        color: 0xe8b75b,
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
      }),
      new THREE.MeshBasicMaterial({
        color: 0xc3851d,
        transparent: true,
        opacity: 0.38,
        blending: THREE.AdditiveBlending,
      }),
      new THREE.MeshBasicMaterial({
        color: 0xf4d08b,
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
      }),
    ];
    const rings = [1.46, 1.62, 1.78].map((radius, index) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, index === 0 ? 0.018 : 0.009, 12, 144),
        ringMaterials[index],
      );
      ring.rotation.x = index === 1 ? 0.28 : 0;
      ring.rotation.y = index === 2 ? 0.18 : 0;
      portal.add(ring);
      return ring;
    });

    const gold = new THREE.MeshPhysicalMaterial({
      color: 0xd9a84e,
      emissive: 0x482b08,
      emissiveIntensity: 0.3,
      roughness: 0.22,
      metalness: 0.92,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      transparent: true,
    });
    const key = new THREE.Group();
    key.position.set(1.15, 0, 0.35);
    key.rotation.z = -0.42;
    scene.add(key);

    const headShape = new THREE.Shape();
    headShape.absarc(-0.68, 0, 0.45, 0, Math.PI * 2, false);
    const headHole = new THREE.Path();
    headHole.absarc(-0.68, 0, 0.23, 0, Math.PI * 2, true);
    headShape.holes.push(headHole);
    const head = new THREE.Mesh(
      new THREE.ExtrudeGeometry(headShape, {
        depth: 0.16,
        bevelEnabled: true,
        bevelSegments: 4,
        bevelSize: 0.035,
        bevelThickness: 0.035,
        curveSegments: 48,
      }),
      gold,
    );
    head.position.z = -0.08;
    key.add(head);

    const shaftShape = new THREE.Shape();
    shaftShape.moveTo(-0.34, 0.105);
    shaftShape.lineTo(1.12, 0.105);
    shaftShape.lineTo(1.12, -0.075);
    shaftShape.lineTo(0.87, -0.075);
    shaftShape.lineTo(0.87, -0.31);
    shaftShape.lineTo(0.65, -0.31);
    shaftShape.lineTo(0.65, -0.075);
    shaftShape.lineTo(0.43, -0.075);
    shaftShape.lineTo(0.43, -0.23);
    shaftShape.lineTo(0.22, -0.23);
    shaftShape.lineTo(0.22, -0.075);
    shaftShape.lineTo(-0.34, -0.075);
    shaftShape.closePath();
    const shaft = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shaftShape, {
        depth: 0.16,
        bevelEnabled: true,
        bevelSegments: 4,
        bevelSize: 0.035,
        bevelThickness: 0.035,
      }),
      gold,
    );
    shaft.position.z = -0.08;
    key.add(shaft);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const visual = { reveal: reducedMotion.matches ? 1 : 0, activation: 0 };
    let entranceAnimation: JSAnimation | null = null;
    if (!reducedMotion.matches) {
      entranceAnimation = animate(visual, {
        reveal: 1,
        duration: 900,
        ease: "out(3)",
      });
    }

    const particleCount = window.innerWidth < 760 ? 220 : 520;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleAngles = new Float32Array(particleCount);
    const particleRadii = new Float32Array(particleCount);
    const particleSpeeds = new Float32Array(particleCount);
    for (let index = 0; index < particleCount; index += 1) {
      particleAngles[index] = Math.random() * Math.PI * 2;
      particleRadii[index] = 0.7 + Math.random() * 1.2;
      particleSpeeds[index] = 0.15 + Math.random() * 0.45;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3),
    );
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0xe8b75b,
        size: window.innerWidth < 760 ? 0.022 : 0.03,
        transparent: true,
        opacity: 0.68,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    portal.add(particles);

    const timeline = createTimeline({
      autoplay: false,
      onComplete: onSequenceComplete,
    })
      .add(
        visual,
        {
          activation: 0.34,
          duration: reducedMotion.matches ? 100 : 520,
          ease: "inOut(3)",
        },
        0,
      )
      .add(
        visual,
        {
          activation: 0.72,
          duration: reducedMotion.matches ? 120 : 650,
          ease: "inOut(3)",
        },
        reducedMotion.matches ? 80 : 430,
      )
      .add(
        visual,
        {
          activation: 1,
          duration: reducedMotion.matches ? 140 : 760,
          ease: "inOut(3)",
        },
        reducedMotion.matches ? 170 : 980,
      );
    timelineRef.current = timeline;

    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.position.z = width < 600 ? 10.2 : width < 900 ? 9.6 : 9;
      renderer.setSize(width, height, false);
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(resize);
    const handlePointerMove = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect();
      targetY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.16;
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
      const seconds = time * 0.001;
      const power = visual.activation;
      const motionEnabled = !reducedMotion.matches;
      if (motionEnabled) {
        pointerX += (targetX - pointerX) * 0.025;
        pointerY += (targetY - pointerY) * 0.025;
        key.rotation.x += (pointerX - key.rotation.x) * 0.018;
        key.rotation.y += (pointerY - key.rotation.y) * 0.018;
        key.position.y = Math.sin(seconds * 0.75) * 0.06;
        key.rotation.z = -0.42 + Math.sin(seconds * 0.24) * 0.025;
        portal.rotation.z = Math.sin(seconds * 0.12) * 0.025;
        rings[0].rotation.z = seconds * 0.06 + power * 0.75;
        rings[1].rotation.z = -seconds * 0.045 - power * 0.9;
        rings[2].rotation.z = seconds * 0.025 + power * 1.1;
      }

      const collapse = power * 0.86;
      for (let index = 0; index < particleCount; index += 1) {
        const angle =
          particleAngles[index] +
          (motionEnabled ? seconds : 0) * particleSpeeds[index] * (1 + power * 8) +
          power * 2.2;
        const radius = Math.max(0.06, particleRadii[index] * (1 - collapse));
        particlePositions[index * 3] = Math.cos(angle) * radius;
        particlePositions[index * 3 + 1] = Math.sin(angle) * radius;
        particlePositions[index * 3 + 2] =
          Math.sin(angle * 2 + seconds) * 0.08;
      }
      particleGeometry.attributes.position.needsUpdate = true;
      portal.scale.setScalar(1 + power * 1.65);
      key.scale.setScalar(visual.reveal * (1 - power * 0.48));
      key.position.x = 1.15 - power * 0.55;
      key.position.z = 0.35 + power * 0.55;
      portalLight.intensity = 3 + power * 38;
      keyLight.intensity = 22 + power * 20;
      energyMaterial.uniforms.uTime.value = motionEnabled ? seconds : 0;
      energyMaterial.uniforms.uPower.value = 0.14 + power * 1.6;
      ringMaterials.forEach((material, index) => {
        material.opacity = [0.62, 0.38, 0.22][index] + power * 0.25;
      });
      renderer.render(scene, camera);
    });

    return () => {
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", handlePointerMove);
      host.removeEventListener("pointerleave", handlePointerLeave);
      renderer.setAnimationLoop(null);
      entranceAnimation?.cancel();
      timeline.pause();
      timeline.revert();
      timelineRef.current = null;
      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          geometries.add(object.geometry);
          const objectMaterials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          objectMaterials.forEach((material) => materials.add(material));
        }
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onError, onSequenceComplete]);

  useEffect(() => {
    if (activated) timelineRef.current?.play();
  }, [activated]);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 [&_canvas]:absolute [&_canvas]:inset-0 [&_canvas]:block [&_canvas]:h-full [&_canvas]:w-full"
      ref={hostRef}
    />
  );
}
