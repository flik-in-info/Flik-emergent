import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  DEPTH_PARALLAX_FRAG,
  DEPTH_PARALLAX_VERT,
  disposeThreeResources,
  isWebGLAvailable,
  loadSRGBTexture,
} from './threeUtils';

const DepthParallaxCanvas = ({ src, depthSrc, alt = 'Architectural 3D View', strength = 0.028, className = '' }) => {
  const containerRef = useRef(null);
  const [webglOk, setWebglOk] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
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

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    const loader = new THREE.TextureLoader();
    const tex = loadSRGBTexture(loader, src, () => setReady(true));
    const depth = loader.load(depthSrc);

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: tex },
        uDepthMap: { value: depth },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uStrength: { value: strength },
      },
      vertexShader: DEPTH_PARALLAX_VERT,
      fragmentShader: DEPTH_PARALLAX_FRAG,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
    scene.add(mesh);

    const targetMouse = new THREE.Vector2(0, 0);
    const currentMouse = new THREE.Vector2(0, 0);

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouse.set(Math.max(-1, Math.min(1, nx)), Math.max(-1, Math.min(1, ny)));
    };

    const onPointerLeave = () => {
      targetMouse.set(0, 0);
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
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      currentMouse.lerp(targetMouse, 0.075);
      mat.uniforms.uMouse.value.copy(currentMouse);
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
  }, [src, depthSrc, strength]);

  if (!webglOk) {
    return <img src={src} alt={alt} className={`w-full h-full object-cover ${className}`} />;
  }

  return (
    <div className={`relative w-full h-full ${className}`}>
      <div
        ref={containerRef}
        data-testid="depth-parallax-3d"
        className="w-full h-full cursor-crosshair"
      />
      {!ready && (
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      )}
    </div>
  );
};

export default DepthParallaxCanvas;
