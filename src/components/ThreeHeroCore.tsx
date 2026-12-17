import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export function ThreeHeroCore() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSmallScreen,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.5 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100,
    );
    camera.position.set(0, 0, isSmallScreen ? 8.2 : 6.6);

    const group = new THREE.Group();
    scene.add(group);

    // Core inner sphere (glowing #B5FF36 energy core)
    const innerGeo = new THREE.IcosahedronGeometry(1.15, 2);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xb5ff36,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerCore);

    // Outer geodesic shell
    const outerGeo = new THREE.IcosahedronGeometry(1.95, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const outerShell = new THREE.Mesh(outerGeo, outerMat);
    group.add(outerShell);

    // rex.ai gyroscopic rings
    const ringGeo1 = new THREE.TorusGeometry(2.55, 0.015, 12, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xb5ff36,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = 0.35;
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.05, 0.01, 12, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xa1a1aa,
      transparent: true,
      opacity: 0.25,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.z = 0.5;
    group.add(ring2);

    // Subtle floating light-green & white particles
    const particleCount = isSmallScreen ? 140 : 280;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const green = new THREE.Color(0xb5ff36);
    const white = new THREE.Color(0xd4d4d8);

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.6 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const c = i % 3 === 0 ? green : white;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: isSmallScreen ? 0.04 : 0.036,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Mouse parallax target
    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      targetX = nx * 0.35;
      targetY = -ny * 0.25;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const t = clock.getElapsedTime();
      if (!prefersReducedMotion) {
        innerCore.rotation.y = t * 0.28;
        innerCore.rotation.x = t * 0.16;
        outerShell.rotation.y = -t * 0.14;
        outerShell.rotation.z = t * 0.1;
        ring1.rotation.z = t * 0.22;
        ring2.rotation.y = -t * 0.18;
        particles.rotation.y = t * 0.04;

        group.position.x += (targetX - group.position.x) * 0.04;
        group.position.y += (targetY - group.position.y) * 0.04;
        group.position.y += Math.sin(t * 1.1) * 0.0012;
      }
      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      innerGeo.dispose();
      innerMat.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="hero-canvas-wrap" aria-hidden="true">
        <div
          style={{
            position: 'absolute',
            inset: '15%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(181,255,54,0.14) 0%, transparent 65%)',
          }}
        />
      </div>
    );
  }

  return <div ref={mountRef} className="hero-canvas-wrap" aria-hidden="true" />;
}
