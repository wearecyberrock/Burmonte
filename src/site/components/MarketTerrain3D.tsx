import { useEffect, useRef } from "react";
import * as THREE from "three";

interface MarketTerrain3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

/**
 * Full-bleed 60fps WebGL generative 3D market landscape & candlestick ribbon.
 * Morphs smoothly from erratic beginner volatility (chaos) at scroll=0
 * into structured golden channels & emerald liquidity waves as scroll advances.
 */
export function MarketTerrain3D({ scrollProgressRef }: MarketTerrain3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060908, 0.024);

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      200,
    );
    camera.position.set(0, 6.2, 24);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x060908, 0);
    container.appendChild(renderer.domElement);

    // Atmospheric Lights (Obsidian + Royal Gold + BURMONTE Cyan + Emerald)
    const ambient = new THREE.AmbientLight(0xd4af37, 0.35);
    scene.add(ambient);

    const goldKeyLight = new THREE.PointLight(0xf3d576, 32, 70);
    goldKeyLight.position.set(12, 14, 14);
    scene.add(goldKeyLight);

    const emeraldRimLight = new THREE.PointLight(0x10b981, 26, 75);
    emeraldRimLight.position.set(-14, 9, -8);
    scene.add(emeraldRimLight);

    const cyanFillLight = new THREE.PointLight(0x7bd8ff, 18, 65);
    cyanFillLight.position.set(0, 12, -26);
    scene.add(cyanFillLight);

    // 1. Subdivided Topological Market Landscape (Wireframe + Luminous Points)
    const segX = 68;
    const segZ = 84;
    const terrainGeo = new THREE.PlaneGeometry(76, 110, segX, segZ);
    terrainGeo.rotateX(-Math.PI / 2);

    const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
    const vertexCount = posAttr.count;
    const baseXZ = new Float32Array(vertexCount * 2);
    const colors = new Float32Array(vertexCount * 3);

    for (let i = 0; i < vertexCount; i++) {
      baseXZ[i * 2] = posAttr.getX(i);
      baseXZ[i * 2 + 1] = posAttr.getZ(i);
    }
    terrainGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const terrainMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.position.y = -4.2;
    scene.add(terrainMesh);

    // Subtle solid obsidian-emerald under-surface for depth occlusion
    const solidMat = new THREE.MeshStandardMaterial({
      color: 0x07100e,
      roughness: 0.88,
      metalness: 0.25,
      transparent: true,
      opacity: 0.72,
    });
    const solidTerrain = new THREE.Mesh(terrainGeo, solidMat);
    solidTerrain.position.y = -4.35;
    scene.add(solidTerrain);

    // 2. 3D Luminous Gold & Emerald Candlestick Ribbon along the center corridor
    const candleCount = 44;
    const candleGroup = new THREE.Group();
    scene.add(candleGroup);

    const bodyGeo = new THREE.BoxGeometry(0.46, 1, 0.46);
    const wickGeo = new THREE.CylinderGeometry(0.035, 0.035, 1, 6);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      emissive: 0x8c6d1f,
      emissiveIntensity: 0.65,
      metalness: 0.75,
      roughness: 0.25,
    });
    const emeraldMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x065f46,
      emissiveIntensity: 0.75,
      metalness: 0.45,
      roughness: 0.3,
    });
    const derivMat = new THREE.MeshStandardMaterial({
      color: 0xff444f,
      emissive: 0x7f1d24,
      emissiveIntensity: 0.55,
      metalness: 0.4,
      roughness: 0.35,
    });
    const wickMat = new THREE.MeshBasicMaterial({
      color: 0xf3d576,
      transparent: true,
      opacity: 0.6,
    });

    interface CandleData {
      group: THREE.Group;
      body: THREE.Mesh;
      wick: THREE.Mesh;
      z: number;
      chaosX: number;
      chaosY: number;
      structX: number;
      structY: number;
      height: number;
      phase: number;
    }

    const candles: CandleData[] = [];
    for (let i = 0; i < candleCount; i++) {
      const t = i / (candleCount - 1);
      const z = 14 - t * 62;
      const isBull = i % 3 !== 1;
      const isAccentGold = i % 5 === 0;
      const mat = isAccentGold ? goldMat : isBull ? emeraldMat : derivMat;

      const g = new THREE.Group();
      const body = new THREE.Mesh(bodyGeo, mat);
      const wick = new THREE.Mesh(wickGeo, wickMat);

      const h = 0.75 + ((i * 37) % 10) * 0.2;
      body.scale.y = h;
      wick.scale.y = h + 1.1;

      g.add(body);
      g.add(wick);
      candleGroup.add(g);

      const chaosX = Math.sin(i * 2.3) * 8.5 + Math.cos(i * 4.1) * 3.5;
      const chaosY = Math.cos(i * 1.9) * 3.2;
      const structX = Math.sin(t * Math.PI * 2.4) * 3.2;
      const structY = -1.2 + t * 4.4 + Math.sin(t * Math.PI * 5) * 0.55;

      candles.push({
        group: g,
        body,
        wick,
        z,
        chaosX,
        chaosY,
        structX,
        structY,
        height: h,
        phase: i * 0.45,
      });
    }

    // 3. Golden Support & Resistance Channel Rails (materialize with structure)
    const railPointsUpper: THREE.Vector3[] = [];
    const railPointsLower: THREE.Vector3[] = [];
    for (let i = 0; i <= 50; i++) {
      const t = i / 50;
      const z = 14 - t * 62;
      const x = Math.sin(t * Math.PI * 2.4) * 3.2;
      const yBase = -1.2 + t * 4.4;
      railPointsUpper.push(new THREE.Vector3(x + 2.2, yBase + 2.1, z));
      railPointsLower.push(new THREE.Vector3(x - 2.2, yBase - 1.5, z));
    }

    const upperRailGeo = new THREE.BufferGeometry().setFromPoints(
      railPointsUpper,
    );
    const lowerRailGeo = new THREE.BufferGeometry().setFromPoints(
      railPointsLower,
    );
    const upperRailMat = new THREE.LineBasicMaterial({
      color: 0xf3d576,
      transparent: true,
      opacity: 0.08,
    });
    const lowerRailMat = new THREE.LineBasicMaterial({
      color: 0x7bd8ff,
      transparent: true,
      opacity: 0.08,
    });
    const upperRail = new THREE.Line(upperRailGeo, upperRailMat);
    const lowerRail = new THREE.Line(lowerRailGeo, lowerRailMat);
    scene.add(upperRail, lowerRail);

    // 4. Floating Gold & Cyan Bokeh Particle Field
    const particleCount = 360;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const cGold = new THREE.Color(0xf3d576);
    const cCyan = new THREE.Color(0x7bd8ff);
    const cEmerald = new THREE.Color(0x10b981);

    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 68;
      pPositions[i * 3 + 1] = (Math.random() - 0.25) * 26;
      pPositions[i * 3 + 2] = 20 - Math.random() * 78;

      const pick = i % 3 === 0 ? cGold : i % 3 === 1 ? cEmerald : cCyan;
      pColors[i * 3] = pick.r;
      pColors[i * 3 + 1] = pick.g;
      pColors[i * 3 + 2] = pick.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.17,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Mouse Parallax & Smooth Scroll State
    let mouseX = 0;
    let mouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let smoothScroll = 0;

    const onPointerMove = (event: PointerEvent) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    // Pre-allocated colors for vertex blending
    const colorAttr = terrainGeo.attributes.color as THREE.BufferAttribute;
    const chaosLow = new THREE.Color(0x0c1b18);
    const chaosHigh = new THREE.Color(0xff444f);
    const structLow = new THREE.Color(0x061824);
    const structMid = new THREE.Color(0x10b981);
    const structGold = new THREE.Color(0xd4af37);
    const tmpColor = new THREE.Color();

    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      if (document.hidden) return;

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!reduceMotion) elapsed += dt;

      const targetScroll = scrollProgressRef.current;
      smoothScroll += (targetScroll - smoothScroll) * 0.075;
      currentMouseX += (mouseX - currentMouseX) * 0.05;
      currentMouseY += (mouseY - currentMouseY) * 0.05;

      // Structure factor: 0 (chaotic beginner noise) -> 1 (disciplined Blueprint geometry)
      const structure = Math.min(1, Math.max(0, smoothScroll * 1.35));

      // Update terrain vertices & colors
      for (let i = 0; i < vertexCount; i++) {
        const x = baseXZ[i * 2];
        const z = baseXZ[i * 2 + 1];

        const chaosY =
          Math.sin(x * 0.34 + elapsed * 0.7) *
            Math.cos(z * 0.28 - elapsed * 0.5) *
            2.6 +
          Math.sin((x + z) * 0.62 + elapsed * 1.1) * 1.1;

        const structY =
          Math.sin(z * 0.14 + elapsed * 0.4) * 1.45 +
          Math.cos(x * 0.16) * 1.05 -
          Math.abs(x) * 0.04;

        const y = chaosY * (1 - structure) + structY * structure;
        posAttr.setY(i, y);

        const normH = Math.min(1, Math.max(0, (y + 3.2) / 6.4));
        if (structure < 0.5) {
          tmpColor.lerpColors(chaosLow, chaosHigh, normH * 0.72);
          tmpColor.lerp(structMid, structure * 0.9);
        } else {
          if (normH > 0.58) {
            tmpColor.lerpColors(structMid, structGold, (normH - 0.58) / 0.42);
          } else {
            tmpColor.lerpColors(structLow, structMid, normH / 0.58);
          }
        }
        colorAttr.setXYZ(i, tmpColor.r, tmpColor.g, tmpColor.b);
      }
      posAttr.needsUpdate = true;
      colorAttr.needsUpdate = true;

      // Morph 3D candlestick ribbon from scattered noise into disciplined upward channel
      for (let i = 0; i < candles.length; i++) {
        const c = candles[i];
        const floatY = Math.sin(elapsed * 1.4 + c.phase) * 0.16;
        const x = c.chaosX * (1 - structure) + c.structX * structure;
        const y = c.chaosY * (1 - structure) + c.structY * structure + floatY;
        c.group.position.set(x, y, c.z);
        c.group.rotation.y = (1 - structure) * Math.sin(elapsed + c.phase) * 0.5;
      }

      // Golden support/resistance channel rails intensify with structure
      upperRailMat.opacity = 0.06 + structure * 0.62;
      lowerRailMat.opacity = 0.06 + structure * 0.52;

      // Subtle particle drift
      particles.rotation.y = elapsed * 0.025 + currentMouseX * 0.06;
      particles.position.y = Math.sin(elapsed * 0.3) * 0.5;

      // Scroll-driven cinematic camera flythrough along the 3D price terrain
      const camZ = 24 - smoothScroll * 38;
      const camY = 6.2 - smoothScroll * 1.8 - currentMouseY * 0.9;
      const camX =
        Math.sin(smoothScroll * Math.PI * 1.4) * 4.5 + currentMouseX * 1.8;
      camera.position.set(camX, camY, camZ);
      camera.lookAt(
        Math.sin(smoothScroll * Math.PI * 2) * 1.8,
        -0.4 + smoothScroll * 1.6,
        camZ - 16,
      );

      goldKeyLight.position.z = camZ - 6;
      emeraldRimLight.position.z = camZ - 18;

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      terrainGeo.dispose();
      terrainMat.dispose();
      solidMat.dispose();
      bodyGeo.dispose();
      wickGeo.dispose();
      goldMat.dispose();
      emeraldMat.dispose();
      derivMat.dispose();
      wickMat.dispose();
      upperRailGeo.dispose();
      lowerRailGeo.dispose();
      upperRailMat.dispose();
      lowerRailMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return <div className="terrain-canvas-wrap" ref={containerRef} aria-hidden="true" />;
}
