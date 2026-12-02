import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { disposeThreeResources, isWebGLAvailable, loadSRGBTexture } from './threeUtils';

const PANO_FRAG = `
  uniform sampler2D uDayTex;
  uniform sampler2D uDuskTex;
  uniform float uDuskBlend;
  varying vec2 vUv;

  void main() {
    vec4 dayCol = texture2D(uDayTex, vUv);
    vec4 duskCol = texture2D(uDuskTex, vUv);
    gl_FragColor = mix(dayCol, duskCol, uDuskBlend);
  }
`;

const PANO_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const Panorama360Canvas = ({ duskBlend = 0, autoOrbit = false, className = '' }) => {
  const containerRef = useRef(null);
  const blendRef = useRef(duskBlend);
  const autoOrbitRef = useRef(autoOrbit);
  const [webglOk, setWebglOk] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    blendRef.current = duskBlend;
  }, [duskBlend]);

  useEffect(() => {
    autoOrbitRef.current = autoOrbit;
  }, [autoOrbit]);

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setWebglOk(false);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      setWebglOk(false);
      return;
    }

    const width = container.clientWidth || 1000;
    const height = container.clientHeight || 560;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(68, width / height, 0.1, 200);
    camera.position.set(0, 0, 0);

    const loader = new THREE.TextureLoader();
    let count = 0;
    const onLoad = () => {
      count += 1;
      if (count >= 2) setReady(true);
    };

    const dayTex = loadSRGBTexture(loader, '/3d/pano-morning.jpg', onLoad);
    const duskTex = loadSRGBTexture(loader, '/3d/pano-dusk.jpg', onLoad);

    dayTex.wrapS = THREE.RepeatWrapping;
    duskTex.wrapS = THREE.RepeatWrapping;

    const geo = new THREE.SphereGeometry(60, 96, 64);
    // Flip sphere inside-out for equirectangular interior mapping
    geo.scale(-1, 1, 1);

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uDayTex: { value: dayTex },
        uDuskTex: { value: duskTex },
        uDuskBlend: { value: blendRef.current },
      },
      vertexShader: PANO_VERT,
      fragmentShader: PANO_FRAG,
    });

    const sphere = new THREE.Mesh(geo, mat);
    scene.add(sphere);

    // Center initial view toward Mumbai window vista (lon = 90 deg)
    let targetLon = 180;
    let lon = 180;
    let targetLat = -3;
    let lat = -3;
    let targetFov = 68;

    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let startLon = 180;
    let startLat = -3;

    const onPointerDown = (e) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      startLon = targetLon;
      startLat = targetLat;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      targetLon = startLon - dx * 0.18;
      targetLat = Math.max(-36, Math.min(36, startLat + dy * 0.14));
    };

    const onPointerUp = (e) => {
      isDragging = false;
      container.releasePointerCapture?.(e.pointerId);
    };

    const onWheel = (e) => {
      if (e.ctrlKey || Math.abs(e.deltaY) > 0) {
        targetFov = Math.max(42, Math.min(86, targetFov + e.deltaY * 0.04));
      }
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    container.addEventListener('wheel', onWheel, { passive: true });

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
    const targetLook = new THREE.Vector3();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      if (autoOrbitRef.current && !isDragging) {
        targetLon += 0.06;
      }

      lon += (targetLon - lon) * 0.1;
      lat += (targetLat - lat) * 0.1;

      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov += (targetFov - camera.fov) * 0.12;
        camera.updateProjectionMatrix();
      }

      mat.uniforms.uDuskBlend.value += (blendRef.current - mat.uniforms.uDuskBlend.value) * 0.12;

      const phi = THREE.MathUtils.degToRad(90 - lat);
      const theta = THREE.MathUtils.degToRad(lon);

      targetLook.x = Math.sin(phi) * Math.cos(theta);
      targetLook.y = Math.cos(phi);
      targetLook.z = Math.sin(phi) * Math.sin(theta);

      camera.lookAt(targetLook);
      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('wheel', onWheel);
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
          src={duskBlend > 0.5 ? '/3d/pano-dusk.jpg' : '/3d/pano-morning.jpg'}
          alt="Mumbai residence panorama"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full ${className}`}>
      <div
        ref={containerRef}
        data-testid="pano-360-canvas"
        className="w-full h-full touch-pan-y cursor-grab active:cursor-grabbing"
      />
      {!ready && (
        <div className="absolute inset-0 bg-[#F7F8F7] flex items-center justify-center pointer-events-none z-10">
          <span className="text-xs font-mono text-neutral-500">Loading 360° Residence Sphere</span>
        </div>
      )}
    </div>
  );
};

export default Panorama360Canvas;
