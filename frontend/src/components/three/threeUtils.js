import * as THREE from 'three';

/**
 * Cleanly disposes all geometries, materials, textures, and renderer resources in a Three.js scene.
 */
export function disposeThreeResources(scene, renderer) {
  if (scene) {
    scene.traverse((obj) => {
      if (obj.geometry) {
        obj.geometry.dispose();
      }
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((mat) => {
          Object.keys(mat).forEach((key) => {
            const val = mat[key];
            if (val && typeof val === 'object' && typeof val.dispose === 'function' && val.isTexture) {
              val.dispose();
            }
          });
          if (mat.uniforms) {
            Object.values(mat.uniforms).forEach((u) => {
              if (u && u.value && u.value.isTexture) {
                u.value.dispose();
              }
            });
          }
          mat.dispose();
        });
      }
    });
  }
  if (renderer) {
    renderer.dispose();
  }
}

/**
 * Lightweight WebGL availability check for graceful fallback on restricted browsers.
 */
export function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Safely creates a Three.js Texture with sRGB color space cleanly configured.
 */
export function loadSRGBTexture(loader, url, onLoad) {
  const tex = loader.load(url, onLoad);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

/**
 * Shared GLSL iterative depth-parallax shaders (8-step occlusion lookup + 8% overscan scale).
 */
export const DEPTH_PARALLAX_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const DEPTH_PARALLAX_FRAG = `
  uniform sampler2D uTexture;
  uniform sampler2D uDepthMap;
  uniform vec2 uMouse;
  uniform float uStrength;
  varying vec2 vUv;

  void main() {
    // Inset slightly (7% overscan) so shifting foreground pixels never expose empty borders
    float scale = 0.93;
    vec2 centeredUv = (vUv - 0.5) * scale + 0.5;
    vec2 p = centeredUv;

    for (int i = 0; i < 8; i++) {
      float depth = texture2D(uDepthMap, clamp(p, 0.0, 1.0)).r;
      p = centeredUv - uMouse * ((depth - 0.35) * uStrength);
    }

    vec4 col = texture2D(uTexture, clamp(p, 0.002, 0.998));
    gl_FragColor = col;
  }
`;
