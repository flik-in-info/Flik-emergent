import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { disposeThreeResources, isWebGLAvailable, loadSRGBTexture } from './threeUtils';

const MATERIAL_CONFIGS = {
  marble: {
    albedo: '/3d/mat-marble-albedo.jpg',
    normal: '/3d/mat-marble-normal.jpg',
    roughness: 0.22,
    metalness: 0.04,
    normalScale: 0.55,
    repeat: 1.6,
  },
  teak: {
    albedo: '/3d/mat-teak-albedo.jpg',
    normal: '/3d/mat-teak-normal.jpg',
    roughness: 0.52,
    metalness: 0.02,
    normalScale: 1.25,
    repeat: 1.5,
  },
  travertine: {
    albedo: '/3d/mat-travertine-albedo.jpg',
    normal: '/3d/mat-travertine-normal.jpg',
    roughness: 0.68,
    metalness: 0.02,
    normalScale: 0.9,
    repeat: 1.8,
  },
};

const MaterialLabCanvas = ({ materialId = 'marble', sunAngle = 0.25, className = '' }) => {
  const containerRef = useRef(null);
  const materialRef = useRef(materialId);
  const sunAngleRef = useRef(sunAngle);
  const applyMaterialFnRef = useRef(null);
  const [webglOk, setWebglOk] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    materialRef.current = materialId;
    if (applyMaterialFnRef.current) {
      applyMaterialFnRef.current(materialId);
    }
  }, [materialId]);

  useEffect(() => {
    sunAngleRef.current = sunAngle;
  }, [sunAngle]);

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
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F7F8F7');

    // Studio IBL environment so polished stone, satin bronze, and fluted wood never go black
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.72;

    const camera = new THREE.PerspectiveCamera(37, width / height, 0.1, 100);
    camera.position.set(3.95, 3.15, 5.45);
    camera.lookAt(0, 0.52, 0);

    // Bright museum architectural lighting rig
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe7e5e4, 1.15);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff5e6, 2.25);
    sunLight.position.set(4.5, 5.2, 3.8);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.camera.left = -3.5;
    sunLight.shadow.camera.right = 3.5;
    sunLight.shadow.camera.top = 3.5;
    sunLight.shadow.camera.bottom = -3.5;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xeef6ff, 0.75);
    fillLight.position.set(-4.2, 2.8, 2.2);
    scene.add(fillLight);

    // Preload all 3 PBR maps for zero-flicker live swatch switching
    const loader = new THREE.TextureLoader();
    const texCache = {};
    let loaded = 0;

    Object.entries(MATERIAL_CONFIGS).forEach(([key, cfg]) => {
      const albedo = loadSRGBTexture(loader, cfg.albedo, () => {
        loaded += 1;
        if (loaded >= 2) setReady(true);
      });
      const normal = loader.load(cfg.normal);
      [albedo, normal].forEach((t) => {
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(cfg.repeat, cfg.repeat);
      });
      texCache[key] = { albedo, normal, cfg };
    });

    const showcaseGroup = new THREE.Group();
    showcaseGroup.position.y = -0.15;
    scene.add(showcaseGroup);

    // Primary selected architectural finish (swapped cleanly across swatches)
    const activeMat = new THREE.MeshStandardMaterial({
      map: texCache[materialRef.current].albedo,
      normalMap: texCache[materialRef.current].normal,
      roughness: texCache[materialRef.current].cfg.roughness,
      metalness: texCache[materialRef.current].cfg.metalness,
      normalScale: new THREE.Vector2(
        texCache[materialRef.current].cfg.normalScale,
        texCache[materialRef.current].cfg.normalScale
      ),
    });

    // Complement architectural limestone dado & brushed champagne bronze joinery
    const baseStoneMat = new THREE.MeshStandardMaterial({
      color: 0xe6e4df,
      roughness: 0.78,
      metalness: 0.02,
    });
    const champagneBronzeMat = new THREE.MeshStandardMaterial({
      color: 0x9b8770,
      roughness: 0.34,
      metalness: 0.74,
    });

    // 1. Neutral architectural gallery plinth base
    const floorSlab = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.14, 2.85), baseStoneMat);
    floorSlab.position.set(0, -0.07, 0);
    floorSlab.receiveShadow = true;
    floorSlab.castShadow = true;
    showcaseGroup.add(floorSlab);

    // 2. Backdrop gallery wall frame
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(3.45, 1.95, 0.14), baseStoneMat);
    backWall.position.set(0, 0.97, -1.35);
    backWall.receiveShadow = true;
    backWall.castShadow = true;
    showcaseGroup.add(backWall);

    // 3. Large Hero Specimen Monolith showcasing active finish (Marble / Teak / Travertine)
    const featureMonolith = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.72, 0.14), activeMat);
    featureMonolith.position.set(-0.32, 0.88, -1.16);
    featureMonolith.castShadow = true;
    featureMonolith.receiveShadow = true;
    showcaseGroup.add(featureMonolith);

    // 4. Vertical champagne-bronze shadow-gap reveal trim & pergola fins casting raking sun stripes
    const trimFrame = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.76, 0.17), champagneBronzeMat);
    trimFrame.position.set(0.79, 0.88, -1.16);
    trimFrame.castShadow = true;
    showcaseGroup.add(trimFrame);

    for (let f = 0; f < 4; f++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.09, 1.15), champagneBronzeMat);
      fin.position.set(-0.95 + f * 0.56, 1.88, -0.78);
      fin.castShadow = true;
      showcaseGroup.add(fin);
    }

    // 5. Cantilevered Island Specimen Counter + recessed bronze leg plinth showing active material top/side
    const counterSlab = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.24, 0.88), activeMat);
    counterSlab.position.set(0.28, 0.42, 0.48);
    counterSlab.castShadow = true;
    counterSlab.receiveShadow = true;
    showcaseGroup.add(counterSlab);

    const counterPedestal = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.3, 0.58), champagneBronzeMat);
    counterPedestal.position.set(0.28, 0.15, 0.48);
    counterPedestal.castShadow = true;
    counterPedestal.receiveShadow = true;
    showcaseGroup.add(counterPedestal);

    // Subtle ground receiver shadow disc
    const shadowCatcher = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 8),
      new THREE.ShadowMaterial({ opacity: 0.12 })
    );
    shadowCatcher.rotation.x = -Math.PI / 2;
    shadowCatcher.position.y = -0.31;
    shadowCatcher.receiveShadow = true;
    scene.add(shadowCatcher);

    applyMaterialFnRef.current = (id) => {
      const next = texCache[id] || texCache.marble;
      activeMat.map = next.albedo;
      activeMat.normalMap = next.normal;
      activeMat.roughness = next.cfg.roughness;
      activeMat.metalness = next.cfg.metalness;
      activeMat.normalScale.set(next.cfg.normalScale, next.cfg.normalScale);
      activeMat.needsUpdate = true;
    };

    let targetRotY = -0.16;
    let rotY = -0.16;
    let isDragging = false;
    let startX = 0;
    let startRotY = -0.16;

    const onPointerDown = (e) => {
      isDragging = true;
      startX = e.clientX;
      startRotY = targetRotY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (isDragging) {
        targetRotY = Math.max(-0.9, Math.min(0.65, startRotY + (e.clientX - startX) * 0.005));
      } else if (rect.width) {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        targetRotY = -0.16 + nx * 0.22;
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
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      rotY += (targetRotY - rotY) * 0.08;
      showcaseGroup.rotation.y = rotY;

      // Move directional sun smoothly from crisp morning East -> twilight West across specimen
      const angle = (sunAngleRef.current - 0.5) * 2.2;
      sunLight.position.x = Math.sin(angle) * 5.8;
      sunLight.position.y = 3.2 + Math.cos(angle * 0.8) * 2.4;
      sunLight.position.z = 4.2;

      // Color temperature shift (cool morning -> crisp noon -> warm sunset glow)
      const warmth = Math.max(0, sunAngleRef.current);
      sunLight.color.setHSL(0.1 - warmth * 0.025, 0.25 + warmth * 0.45, 0.94);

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
      envTex.dispose();
      pmrem.dispose();
      disposeThreeResources(scene, renderer);
    };
  }, []);

  if (!webglOk) {
    return (
      <div className={`w-full h-full bg-[#F7F8F7] ${className}`}>
        <img
          src={MATERIAL_CONFIGS[materialId]?.albedo || MATERIAL_CONFIGS.marble.albedo}
          alt={materialId}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full bg-[#F7F8F7] ${className}`}>
      <div
        ref={containerRef}
        data-testid="material-lab-3d"
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-xs font-mono text-neutral-500">Loading PBR Material Corner</span>
        </div>
      )}
    </div>
  );
};

export default MaterialLabCanvas;
