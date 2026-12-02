import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { disposeThreeResources, isWebGLAvailable, loadSRGBTexture } from './threeUtils';

const FLOOR_COUNT = 4;

const FloorStackCanvas = ({ exploded = true, activeFloor = 2, className = '' }) => {
  const containerRef = useRef(null);
  const explodedRef = useRef(exploded);
  const activeFloorRef = useRef(activeFloor);
  const [webglOk, setWebglOk] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    activeFloorRef.current = activeFloor;
  }, [activeFloor]);

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setWebglOk(false);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglOk(false);
      return;
    }

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 2.85, 8.8);
    camera.lookAt(0, -0.05, 0);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const loader = new THREE.TextureLoader();
    const plateTex = loadSRGBTexture(loader, '/3d/floorplate-cutout.png', () => setReady(true));

    const tiers = [];
    // 1:1 Plane matching 1200x1200 processed RGBA isometric floorplate cutout
    const slabGeo = new THREE.PlaneGeometry(4.45, 4.45);

    for (let i = 0; i < FLOOR_COUNT; i++) {
      const tierGroup = new THREE.Group();

      // Exact alpha-masked shadow/accent silhouette beneath each floorplate (zero protruding box corners)
      const glowMat = new THREE.MeshBasicMaterial({
        map: plateTex,
        color: i === activeFloorRef.current ? 0x22e55a : 0x0a0b0a,
        transparent: true,
        alphaTest: 0.05,
        opacity: i === activeFloorRef.current ? 0.28 : 0.08,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const glowMesh = new THREE.Mesh(slabGeo, glowMat);
      glowMesh.rotation.x = -0.32;
      glowMesh.position.set(0, -0.11, -0.06);
      tierGroup.add(glowMesh);

      // Clean isometric cutaway plate rotated cleanly toward camera
      const mat = new THREE.MeshBasicMaterial({
        map: plateTex,
        transparent: true,
        alphaTest: 0.05,
        depthWrite: true,
        side: THREE.DoubleSide,
      });
      const plane = new THREE.Mesh(slabGeo, mat);
      plane.rotation.x = -0.32;
      tierGroup.add(plane);

      rootGroup.add(tierGroup);
      tiers.push({ tierGroup, baseMat: glowMat, mat, plane });
    }

    let targetRotY = 0;
    let rotY = 0;
    let isDragging = false;
    let startX = 0;
    let startRot = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      startX = e.clientX;
      startRot = targetRotY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (isDragging) {
        targetRotY = Math.max(-0.55, Math.min(0.55, startRot + (e.clientX - startX) * 0.0045));
      } else if (rect.width) {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        targetRotY = nx * 0.24;
      }
    };

    const onPointerUp = (e) => {
      isDragging = false;
      container.releasePointerCapture?.(e.pointerId);
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        if (w > 10 && h > 10) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      rotY += (targetRotY - rotY) * 0.08;
      rootGroup.rotation.y = rotY;

      const spread = explodedRef.current ? 0.82 : 0.22;
      const startY = -((FLOOR_COUNT - 1) * spread) / 2;

      tiers.forEach((tier, i) => {
        const isCurrent = i === activeFloorRef.current;
        const desiredY = startY + i * spread + (isCurrent ? 0.06 : 0) + Math.sin(t * 1.2 + i * 0.7) * 0.015;
        tier.tierGroup.position.y += (desiredY - tier.tierGroup.position.y) * 0.12;
        tier.tierGroup.position.z += ((isCurrent ? 0.24 : 0) - tier.tierGroup.position.z) * 0.12;

        tier.baseMat.color.setHex(isCurrent ? 0x22e55a : 0x0a0b0a);
        tier.baseMat.opacity += ((isCurrent ? 0.32 : 0.07) - tier.baseMat.opacity) * 0.12;
        tier.mat.opacity += ((isCurrent || explodedRef.current ? 1.0 : 0.85) - tier.mat.opacity) * 0.1;
      });

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      disposeThreeResources(scene, renderer);
    };
  }, []);

  if (!webglOk) {
    return (
      <div className={`w-full h-full flex items-center justify-center bg-[#F7F8F7] ${className}`}>
        <img src="/3d/floorplate-cutout.png" alt="4BHK Architectural Floorplate" className="max-h-[90%] w-auto object-contain" />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full bg-[#F7F8F7] ${className}`}>
      <div
        ref={containerRef}
        data-testid="floor-stack-3d"
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-xs font-mono text-neutral-500">Preparing Floor Stack</span>
        </div>
      )}
    </div>
  );
};

export default FloorStackCanvas;
