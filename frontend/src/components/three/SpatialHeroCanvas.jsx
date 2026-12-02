import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  DEPTH_PARALLAX_FRAG,
  DEPTH_PARALLAX_VERT,
  disposeThreeResources,
  isWebGLAvailable,
  loadSRGBTexture,
} from './threeUtils';

const SCENE_CAMERAS = {
  podium: { y: -1.45, z: 6.7, lookY: -1.5, ringY: -2.05, fov: 44 },
  garden: { y: 0.12, z: 6.5, lookY: 0.15, ringY: -0.02, fov: 44 },
  tower: { y: 0.18, z: 9.4, lookY: 0.05, ringY: 0.72, fov: 44 },
  penthouse: { y: 1.75, z: 6.4, lookY: 1.9, ringY: 2.38, fov: 42 },
};

const SpatialHeroCanvas = ({ sceneId = 'tower', className = '' }) => {
  const containerRef = useRef(null);
  const sceneKeyRef = useRef(sceneId);
  const [webglOk, setWebglOk] = useState(true);
  const [texturesReady, setTexturesReady] = useState(false);

  useEffect(() => {
    sceneKeyRef.current = sceneId;
  }, [sceneId]);

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setWebglOk(false);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglOk(false);
      return;
    }

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 600;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0E1117');
    const initialCam = SCENE_CAMERAS[sceneKeyRef.current] || SCENE_CAMERAS.tower;
    const camera = new THREE.PerspectiveCamera(initialCam.fov, width / height, 0.1, 100);
    camera.position.set(0, initialCam.y, initialCam.z);

    const loader = new THREE.TextureLoader();
    let loadedCount = 0;
    const markLoaded = () => {
      loadedCount += 1;
      if (loadedCount >= 2) setTexturesReady(true);
    };

    // 1. Coastal Mumbai Skyline Backdrop with iterative depth parallax (wide overscan prevents edge reveal)
    const bgTex = loadSRGBTexture(loader, '/3d/coastal-horizon.jpg', markLoaded);
    const bgDepth = loader.load('/3d/coastal-horizon-depth.jpg');
    const bgMat = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: bgTex },
        uDepthMap: { value: bgDepth },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uStrength: { value: 0.018 },
      },
      vertexShader: DEPTH_PARALLAX_VERT,
      fragmentShader: DEPTH_PARALLAX_FRAG,
      depthWrite: false,
    });
    const bgMesh = new THREE.Mesh(new THREE.PlaneGeometry(36, 23), bgMat);
    bgMesh.position.set(0, 0.2, -5.5);
    scene.add(bgMesh);

    // Subtle atmospheric horizon glaze
    const hazeMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#ffffff'),
      transparent: true,
      opacity: 0.05,
      depthWrite: false,
    });
    const hazePlane = new THREE.Mesh(new THREE.PlaneGeometry(38, 24), hazeMat);
    hazePlane.position.set(0, 0, -2.8);
    scene.add(hazePlane);

    // 2. Hero Tower Volumetric Cutout Group (pivots slightly in 3D space)
    const towerGroup = new THREE.Group();
    towerGroup.position.set(0.05, -0.1, 0);
    scene.add(towerGroup);

    const towerTex = loadSRGBTexture(loader, '/3d/hero-tower-cutout.png', markLoaded);
    const towerMat = new THREE.MeshBasicMaterial({
      map: towerTex,
      transparent: true,
      alphaTest: 0.04,
      side: THREE.DoubleSide,
    });
    // Ratio from processed asset (957 x 1450 ~ 0.66)
    const towerHeight = 6.2;
    const towerWidth = towerHeight * (957 / 1450);
    const towerPlane = new THREE.Mesh(new THREE.PlaneGeometry(towerWidth, towerHeight), towerMat);
    towerGroup.add(towerPlane);

    // Precision architectural elevation guide ring + translucent datum glow
    const ringGroup = new THREE.Group();
    const ringGeo = new THREE.RingGeometry(1.48, 1.505, 84);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#22E55A'),
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const ringHaloGeo = new THREE.RingGeometry(0.95, 1.48, 84);
    const ringHaloMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#22E55A'),
      transparent: true,
      opacity: 0.09,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const altitudeRing = new THREE.Mesh(ringGeo, ringMat);
    const altitudeHalo = new THREE.Mesh(ringHaloGeo, ringHaloMat);
    ringGroup.add(altitudeHalo);
    ringGroup.add(altitudeRing);
    ringGroup.rotation.x = Math.PI / 2.22;
    ringGroup.position.set(0, initialCam.ringY, 0.06);
    towerGroup.add(ringGroup);

    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);
    const camPosCurrent = new THREE.Vector3(0, initialCam.y, initialCam.z);
    const lookTarget = new THREE.Vector3(0, initialCam.lookY, 0);
    let currentRingY = initialCam.ringY;

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerTarget.set(Math.max(-1, Math.min(1, nx)), Math.max(-1, Math.min(1, ny)));
    };

    const onPointerLeave = () => {
      pointerTarget.set(0, 0);
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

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

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      pointerCurrent.lerp(pointerTarget, 0.08);
      bgMat.uniforms.uMouse.value.copy(pointerCurrent);

      const cfg = SCENE_CAMERAS[sceneKeyRef.current] || SCENE_CAMERAS.tower;

      // Subtle micro-float + pointer parallax orbit around the hero tower
      const desiredX = pointerCurrent.x * 0.65;
      const desiredY = cfg.y + pointerCurrent.y * 0.28 + Math.sin(t * 0.65) * 0.03;
      const desiredZ = cfg.z;

      camPosCurrent.lerp(new THREE.Vector3(desiredX, desiredY, desiredZ), 1 - Math.exp(-4.5 * dt));
      camera.position.copy(camPosCurrent);

      lookTarget.y += (cfg.lookY - lookTarget.y) * (1 - Math.exp(-5 * dt));
      if (Math.abs(camera.fov - cfg.fov) > 0.05) {
        camera.fov += (cfg.fov - camera.fov) * (1 - Math.exp(-5 * dt));
        camera.updateProjectionMatrix();
      }
      camera.lookAt(0.05, lookTarget.y, 0);

      // Gentle 3D yaw response on tower centerpiece
      towerGroup.rotation.y = pointerCurrent.x * 0.12;
      towerGroup.rotation.x = -pointerCurrent.y * 0.035;

      currentRingY += (cfg.ringY - currentRingY) * (1 - Math.exp(-5 * dt));
      ringGroup.position.y = currentRingY;
      ringGroup.rotation.z = t * 0.15;

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      disposeThreeResources(scene, renderer);
    };
  }, []);

  if (!webglOk) {
    return (
      <div className={`relative w-full h-full overflow-hidden ${className}`}>
        <img
          src="/3d/coastal-horizon.jpg"
          alt="Mumbai coastal horizon"
          className="w-full h-full object-cover"
        />
        <img
          src="/3d/hero-tower-cutout.png"
          alt="Flik architectural tower"
          className="absolute inset-0 m-auto h-[92%] w-auto object-contain pointer-events-none"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full ${className}`}>
      <div
        ref={containerRef}
        data-testid="hero-3d-canvas"
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />
      {!texturesReady && (
        <div className="absolute inset-0 bg-[#F7F8F7] pointer-events-none z-10 flex items-center justify-center">
          <span className="text-xs font-mono text-neutral-500">Initializing 3D Viewport</span>
        </div>
      )}
    </div>
  );
};

export default SpatialHeroCanvas;
