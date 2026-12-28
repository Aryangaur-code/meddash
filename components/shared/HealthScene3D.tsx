'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HealthScene3DProps {
  variant?: 'hero' | 'orb';
  height?: number | string;
  interactive?: boolean;
  statusColor?: string;
}

export default function HealthScene3D({
  variant = 'orb',
  height = 220,
  interactive = true,
  statusColor = '#1f7a4c',
}: HealthScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: any = null;
    let animationFrameId = 0;

    try {
      const width = container.clientWidth || 320;
      const h = container.clientHeight || (typeof height === 'number' ? height : 220);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / h, 0.1, 100);
      camera.position.set(0, 0, variant === 'hero' ? 7.2 : 4.8);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, h);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Soft botanical & daylight studio lighting
      const ambientLight = new THREE.AmbientLight(0xd9efe0, 1.35);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
      keyLight.position.set(4, 6, 5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x88d4ab, 1.4);
      rimLight.position.set(-5, -3, 3);
      scene.add(rimLight);

      const fillLight = new THREE.PointLight(0x3cb371, 1.2, 16);
      fillLight.position.set(0, 2, 4);
      scene.add(fillLight);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // Clay-matte & frosted-glass botanical palette
      const accentHex = new THREE.Color(statusColor);
      const sageMat = new THREE.MeshPhysicalMaterial({
        color: variant === 'hero' ? 0xa5cfb5 : 0xc2dfd0,
        roughness: 0.42,
        metalness: 0.05,
        clearcoat: 0.35,
        clearcoatRoughness: 0.28,
      });

      const deepForestMat = new THREE.MeshPhysicalMaterial({
        color: accentHex,
        roughness: 0.28,
        metalness: 0.1,
        clearcoat: 0.6,
        clearcoatRoughness: 0.2,
      });

      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.12,
        metalness: 0.02,
        transmission: 0.55,
        transparent: true,
        opacity: 0.72,
        ior: 1.45,
      });

      const disposables: Array<{ dispose: () => void }> = [sageMat, deepForestMat, glassMat];

      let coreMesh: any;
      let outerRing: any;
      let secondaryRing: any;
      const floatingNodes: any[] = [];

      if (variant === 'hero') {
        // Organic sculpted clay torus knot + soft floating spheres
        const knotGeo = new THREE.TorusKnotGeometry(1.18, 0.34, 140, 28, 2, 3);
        coreMesh = new THREE.Mesh(knotGeo, sageMat);
        rootGroup.add(coreMesh);
        disposables.push(knotGeo);

        const ringGeo = new THREE.TorusGeometry(2.15, 0.08, 32, 120);
        outerRing = new THREE.Mesh(ringGeo, glassMat);
        outerRing.rotation.x = Math.PI * 0.38;
        outerRing.rotation.y = Math.PI * 0.15;
        rootGroup.add(outerRing);
        disposables.push(ringGeo);

        const secRingGeo = new THREE.TorusGeometry(2.55, 0.035, 24, 100);
        secondaryRing = new THREE.Mesh(secRingGeo, deepForestMat);
        secondaryRing.rotation.x = -Math.PI * 0.28;
        secondaryRing.rotation.z = Math.PI * 0.22;
        rootGroup.add(secondaryRing);
        disposables.push(secRingGeo);

        const nodePositions: [number, number, number, number][] = [
          [-2.6, 1.35, -0.5, 0.36],
          [2.75, -1.0, 0.4, 0.44],
          [1.85, 1.75, -0.9, 0.24],
          [-2.1, -1.55, 0.7, 0.28],
          [0.15, -2.2, -0.3, 0.2],
        ];
        nodePositions.forEach(([x, y, z, r], idx) => {
          const geo = new THREE.SphereGeometry(r, 32, 32);
          const mesh = new THREE.Mesh(geo, idx % 2 === 0 ? deepForestMat : glassMat);
          mesh.position.set(x, y, z);
          mesh.userData = { baseY: y, phase: idx * 1.3 };
          rootGroup.add(mesh);
          floatingNodes.push(mesh);
          disposables.push(geo);
        });
      } else {
        // Minimal clinical 3D vitals core (Icosahedron + precision rings + orbiting telemetry nodes)
        const icoGeo = new THREE.IcosahedronGeometry(0.95, 2);
        coreMesh = new THREE.Mesh(icoGeo, deepForestMat);
        rootGroup.add(coreMesh);
        disposables.push(icoGeo);

        const shellGeo = new THREE.SphereGeometry(1.16, 36, 36);
        const shellMesh = new THREE.Mesh(shellGeo, glassMat);
        rootGroup.add(shellMesh);
        disposables.push(shellGeo);

        const ringGeo = new THREE.TorusGeometry(1.52, 0.045, 24, 96);
        outerRing = new THREE.Mesh(ringGeo, sageMat);
        outerRing.rotation.x = Math.PI * 0.36;
        rootGroup.add(outerRing);
        disposables.push(ringGeo);

        const secRingGeo = new THREE.TorusGeometry(1.78, 0.025, 20, 96);
        secondaryRing = new THREE.Mesh(secRingGeo, deepForestMat);
        secondaryRing.rotation.x = -Math.PI * 0.28;
        secondaryRing.rotation.y = Math.PI * 0.25;
        rootGroup.add(secondaryRing);
        disposables.push(secRingGeo);

        for (let i = 0; i < 4; i++) {
          const angle = (i * Math.PI) / 2;
          const nodeGeo = new THREE.SphereGeometry(0.11, 20, 20);
          const node = new THREE.Mesh(nodeGeo, i === 0 ? deepForestMat : sageMat);
          node.position.set(Math.cos(angle) * 1.52, Math.sin(angle) * 0.45, Math.sin(angle) * 1.1);
          node.userData = { angle, radius: 1.52, phase: i * 1.5 };
          rootGroup.add(node);
          floatingNodes.push(node);
          disposables.push(nodeGeo);
        }
      }

      // Pointer interactivity
      let targetRotX = 0;
      let targetRotY = 0;
      let isDragging = false;
      let dragStartX = 0;
      let dragStartY = 0;
      let userOffsetX = 0;
      let userOffsetY = 0;

      const onPointerMove = (e: PointerEvent) => {
        if (!interactive) return;
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        if (isDragging) {
          userOffsetY += (e.clientX - dragStartX) * 0.009;
          userOffsetX += (e.clientY - dragStartY) * 0.009;
          dragStartX = e.clientX;
          dragStartY = e.clientY;
        } else {
          targetRotY = nx * 0.35;
          targetRotX = ny * 0.25;
        }
      };

      const onPointerDown = (e: PointerEvent) => {
        if (!interactive || variant === 'hero') return;
        isDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
      };

      const onPointerUp = () => {
        isDragging = false;
      };

      if (interactive) {
        container.addEventListener('pointermove', onPointerMove);
        container.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('pointerup', onPointerUp);
      }

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 320;
        const nh = container.clientHeight || (typeof height === 'number' ? height : 220);
        camera.aspect = w / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(w, nh);
      };
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        // Gentle breathing scale pulse
        const breath = 1 + Math.sin(t * 1.45) * 0.032;
        coreMesh.scale.setScalar(breath);
        coreMesh.rotation.y = t * 0.24;
        coreMesh.rotation.x = Math.sin(t * 0.3) * 0.14;

        outerRing.rotation.z = t * 0.2;
        secondaryRing.rotation.z = -t * 0.16;

        floatingNodes.forEach((node) => {
          if (variant === 'hero') {
            node.position.y = node.userData.baseY + Math.sin(t * 1.1 + node.userData.phase) * 0.18;
          } else {
            const a = node.userData.angle + t * 0.55;
            node.position.x = Math.cos(a) * node.userData.radius;
            node.position.z = Math.sin(a) * node.userData.radius * 0.72;
            node.position.y = Math.sin(a * 1.5) * 0.48;
          }
        });

        rootGroup.rotation.y += (targetRotY + userOffsetY - rootGroup.rotation.y) * 0.06;
        rootGroup.rotation.x += (targetRotX + userOffsetX - rootGroup.rotation.x) * 0.06;

        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('resize', handleResize);
        if (interactive) {
          container.removeEventListener('pointermove', onPointerMove);
          container.removeEventListener('pointerdown', onPointerDown);
          window.removeEventListener('pointerup', onPointerUp);
        }
        disposables.forEach((d) => d.dispose());
        renderer?.dispose();
      };
    } catch {
      setWebglReady(false);
    }
  }, [variant, height, interactive, statusColor]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: typeof height === 'number' ? `${height}px` : height,
        position: 'relative',
        cursor: interactive && variant === 'orb' ? 'grab' : 'default',
        userSelect: 'none',
      }}
      aria-label="Interactive 3D clinical visualization"
    >
      {!webglReady && (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '20px',
            background: 'radial-gradient(circle, rgba(31,122,76,0.18), transparent 70%)',
            color: 'var(--color-accent)',
            fontSize: '13px',
            fontWeight: 500,
          }}
        >
          Clinical 3D Core Ready
        </div>
      )}
    </div>
  );
}
