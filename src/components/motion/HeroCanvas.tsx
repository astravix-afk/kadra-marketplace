"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/motion";

interface HeroCanvasProps {
  mode?: "daylight" | "vault";
  className?: string;
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

/*
 * Architectural caustic silk shader:
 * Simulates slow sunlight refracting across curved travertine plaster (daylight)
 * or brushed titanium champagne sheen across obsidian slate (vault).
 * Zero purple, zero neon, restrained gallery luminosity.
 */
const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec2 uResolution;
  uniform float uMode;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.9;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;
    vec2 ptr = (uPointer - 0.5) * aspect;

    float t = uTime * 0.14;
    vec2 q = vec2(
      fbm(uv * 1.6 + vec2(0.0, t)),
      fbm(uv * 1.6 + vec2(3.2, -t * 0.8))
    );
    float ridge = fbm(uv * 2.1 + q * 1.25 - ptr * 0.38);

    // Architectural diagonal sunlight / rim shaft
    float beam = exp(-pow((uv.x * 0.72 + uv.y * 0.58 - (uPointer.x - 0.5) * 0.25) * 2.15, 2.0));
    float ripple = sin(ridge * 6.28 + t * 2.4) * 0.5 + 0.5;

    if (uMode < 0.5) {
      // Daylight Alabaster Plaster
      vec3 base = vec3(0.957, 0.945, 0.925);
      vec3 warmShadow = vec3(0.878, 0.851, 0.808);
      vec3 sunlit = vec3(0.985, 0.976, 0.956);
      vec3 col = mix(warmShadow, base, smoothstep(0.22, 0.82, ridge));
      col = mix(col, sunlit, beam * 0.42 * (0.65 + 0.35 * ripple));
      gl_FragColor = vec4(col, 1.0);
    } else {
      // Obsidian Cinema Vault with subtle champagne-bronze caustic sheen
      vec3 obsidian = vec3(0.047, 0.047, 0.043);
      vec3 graphite = vec3(0.11, 0.105, 0.095);
      vec3 brass = vec3(0.55, 0.45, 0.29);
      vec3 col = mix(obsidian, graphite, smoothstep(0.3, 0.88, ridge));
      col += brass * beam * 0.11 * (0.55 + 0.45 * ripple);
      gl_FragColor = vec4(col, 1.0);
    }
  }
`;

export function HeroCanvas({ mode = "daylight", className }: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isLowPower =
      typeof window !== "undefined" &&
      (window.innerWidth < 640 || (navigator.hardwareConcurrency || 4) <= 2);

    if (prefersReducedMotion()) {
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isLowPower ? 1 : 1.5));
      renderer.setSize(width, height);
      container.appendChild(renderer.domElement);

      const uniforms = {
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(0.55, 0.45) },
        uResolution: { value: new THREE.Vector2(width, height) },
        uMode: { value: mode === "vault" ? 1.0 : 0.0 },
      };

      const geometry = new THREE.PlaneGeometry(2, 2);
      const material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms,
        depthWrite: false,
        depthTest: false,
      });

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const targetPointer = new THREE.Vector2(0.55, 0.45);
      const onPointerMove = (e: PointerEvent) => {
        targetPointer.x = e.clientX / Math.max(window.innerWidth, 1);
        targetPointer.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
      };

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        renderer.setSize(w, h);
        uniforms.uResolution.value.set(w, h);
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });

      const clock = new THREE.Clock();
      let visible = true;

      const observer = new IntersectionObserver(
        (entries) => {
          visible = entries.some((entry) => entry.isIntersecting);
        },
        { threshold: 0.01 }
      );
      observer.observe(container);

      const renderLoop = () => {
        rafId = window.requestAnimationFrame(renderLoop);
        if (!visible || !renderer) return;
        uniforms.uTime.value = clock.getElapsedTime();
        uniforms.uPointer.value.lerp(targetPointer, 0.04);
        renderer.render(scene, camera);
      };
      renderLoop();

      return () => {
        window.cancelAnimationFrame(rafId);
        observer.disconnect();
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("resize", onResize);
        geometry.dispose();
        material.dispose();
        renderer?.dispose();
        if (renderer?.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      // Gracefully fall back to CSS surface color if WebGL context is unavailable
      if (renderer) renderer.dispose();
    }
  }, [mode]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        background:
          mode === "vault"
            ? "radial-gradient(ellipse 70% 60% at 55% 40%, rgba(197, 165, 114, 0.09), transparent 70%), #0c0c0b"
            : "radial-gradient(ellipse 80% 65% at 62% 32%, rgba(255, 252, 245, 0.85), rgba(235, 229, 219, 0.45) 60%, #f4f1ec 100%)",
      }}
    />
  );
}
