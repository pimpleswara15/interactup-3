import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles } from 'lucide-react';
import { YouthverseWorld } from '../../data/worldsData';
import { detectWebGLSupport, useReducedMotionPreference } from '../../hooks/useDeviceCapabilities';
import { useTheme } from '../../services/themeStore';

interface YouthverseScene3DProps {
  worlds: YouthverseWorld[];
  focusedWorld: YouthverseWorld | null;
  onFocusWorld: (world: YouthverseWorld | null) => void;
  onEnterWorld: (world: YouthverseWorld) => void;
}

/** Generate crisp procedural planetary texture in-memory (zero network dependencies). */
function createCentralGlobeTexture(isDark: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    if (isDark) {
      grad.addColorStop(0, '#12183A');
      grad.addColorStop(0.5, '#0A1026');
      grad.addColorStop(1, '#1A1140');
    } else {
      grad.addColorStop(0, '#E0E7FF');
      grad.addColorStop(0.5, '#C7D2FE');
      grad.addColorStop(1, '#DDD6FE');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // Subtle latitude/longitude meridian lines
    ctx.strokeStyle = isDark ? 'rgba(200, 255, 69, 0.18)' : 'rgba(134, 87, 255, 0.28)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }
    for (let y = 0; y < 256; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // Glowing youth ecosystem node clusters
    for (let i = 0; i < 65; i++) {
      const px = (Math.sin(i * 19.7) * 0.5 + 0.5) * 512;
      const py = (Math.cos(i * 11.3) * 0.42 + 0.5) * 256;
      const r = 2 + (i % 4) * 1.4;
      ctx.fillStyle =
        i % 3 === 0
          ? isDark
            ? 'rgba(200, 255, 69, 0.72)'
            : 'rgba(101, 163, 13, 0.72)'
          : 'rgba(134, 87, 255, 0.65)';
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function createPlanetBandTexture(primary: string, secondary: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, secondary);
    grad.addColorStop(0.35, primary);
    grad.addColorStop(0.65, accent);
    grad.addColorStop(1, secondary);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);

    // Atmospheric swirl bands
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    for (let y = 12; y < 120; y += 22) {
      ctx.fillRect(0, y, 256, 5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

export const YouthverseScene3D: React.FC<YouthverseScene3DProps> = ({
  worlds,
  focusedWorld,
  onFocusWorld,
  onEnterWorld,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionPreference();
  const { isDark } = useTheme();
  const [webglReady, setWebglReady] = useState(true);
  const [hoveredInfo, setHoveredInfo] = useState<{
    world: YouthverseWorld;
    x: number;
    y: number;
  } | null>(null);

  const focusedSlugRef = useRef<string | null>(focusedWorld?.slug ?? null);
  focusedSlugRef.current = focusedWorld?.slug ?? null;

  const onFocusRef = useRef(onFocusWorld);
  onFocusRef.current = onFocusWorld;

  const onEnterRef = useRef(onEnterWorld);
  onEnterRef.current = onEnterWorld;

  useEffect(() => {
    setWebglReady(detectWebGLSupport());
  }, []);

  useEffect(() => {
    if (!webglReady) return;
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 540;
    const isMobile = width < 640;
    const isTablet = width >= 640 && width < 1024;
    const orbitScale = isMobile ? 0.72 : isTablet ? 0.88 : 1;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(isMobile ? 48 : 44, width / height, 0.1, 180);

    // Responsive overview framing so big central globe + all 4 orbits stay comfortably inside viewport
    const overviewCamPos = new THREE.Vector3(
      0,
      isMobile ? 5.9 : isTablet ? 5.2 : 4.8,
      isMobile ? 14.2 : isTablet ? 12.6 : 12.2
    );
    const overviewLookAt = new THREE.Vector3(0, 0, 0);
    camera.position.copy(overviewCamPos);
    camera.lookAt(overviewLookAt);

    // Lighting & shadows tailored for Dark and Light mode
    const ambientLight = new THREE.AmbientLight(
      isDark ? '#A7A5C5' : '#FFFFFF',
      isDark ? 0.7 : 1.15
    );
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', isDark ? 1.7 : 1.5);
    keyLight.position.set(10, 12, 9);
    if (!isMobile) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
    }
    scene.add(keyLight);

    const coreLight = new THREE.PointLight(
      isDark ? '#C8FF45' : '#8657FF',
      isDark ? 2.4 : 1.8,
      30
    );
    coreLight.position.set(0, 0.4, 0);
    scene.add(coreLight);

    const rimLight = new THREE.DirectionalLight('#8657FF', isDark ? 1.0 : 0.65);
    rimLight.position.set(-10, -5, -7);
    scene.add(rimLight);

    const universeGroup = new THREE.Group();
    scene.add(universeGroup);

    const disposableGeos: THREE.BufferGeometry[] = [];
    const disposableMats: THREE.Material[] = [];
    const disposableTex: THREE.Texture[] = [];

    // 1. BIG DOMINANT CENTRAL INTERACTUP GLOBE
    const centralRadius = isMobile ? 1.55 : 2.05;
    const centralTex = createCentralGlobeTexture(isDark);
    disposableTex.push(centralTex);

    const globeGeo = new THREE.SphereGeometry(centralRadius, isMobile ? 36 : 56, isMobile ? 36 : 56);
    const globeMat = new THREE.MeshStandardMaterial({
      map: centralTex,
      roughness: 0.36,
      metalness: 0.25,
      emissive: new THREE.Color(isDark ? '#191445' : '#4C1D95'),
      emissiveIntensity: isDark ? 0.55 : 0.14,
    });
    const centralGlobe = new THREE.Mesh(globeGeo, globeMat);
    centralGlobe.castShadow = !isMobile;
    centralGlobe.receiveShadow = !isMobile;
    universeGroup.add(centralGlobe);
    disposableGeos.push(globeGeo);
    disposableMats.push(globeMat);

    // Geodesic wireframe network shell around the central globe
    const netGeo = new THREE.IcosahedronGeometry(centralRadius * 1.035, 2);
    const netMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(isDark ? '#C8FF45' : '#8657FF'),
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.2 : 0.18,
    });
    const netShell = new THREE.Mesh(netGeo, netMat);
    universeGroup.add(netShell);
    disposableGeos.push(netGeo);
    disposableMats.push(netMat);

    // Atmospheric outer halo shell around the central globe
    const atmoGeo = new THREE.SphereGeometry(centralRadius * 1.14, 32, 32);
    const atmoMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(isDark ? '#8657FF' : '#C8FF45'),
      transparent: true,
      opacity: isDark ? 0.12 : 0.1,
      side: THREE.BackSide,
    });
    universeGroup.add(new THREE.Mesh(atmoGeo, atmoMat));
    disposableGeos.push(atmoGeo);
    disposableMats.push(atmoMat);

    // Dual inclined glowing rings hugging the central INTERACTUP globe
    const eqRingGeo1 = new THREE.TorusGeometry(centralRadius * 1.26, 0.018, 12, 96);
    const eqRingMat1 = new THREE.MeshBasicMaterial({
      color: isDark ? '#C8FF45' : '#65A30D',
      transparent: true,
      opacity: 0.55,
    });
    const eqRing1 = new THREE.Mesh(eqRingGeo1, eqRingMat1);
    eqRing1.rotation.x = Math.PI * 0.44;
    eqRing1.rotation.y = Math.PI * 0.12;
    universeGroup.add(eqRing1);
    disposableGeos.push(eqRingGeo1);
    disposableMats.push(eqRingMat1);

    const eqRingGeo2 = new THREE.TorusGeometry(centralRadius * 1.38, 0.012, 10, 96);
    const eqRingMat2 = new THREE.MeshBasicMaterial({
      color: '#8657FF',
      transparent: true,
      opacity: 0.42,
    });
    const eqRing2 = new THREE.Mesh(eqRingGeo2, eqRingMat2);
    eqRing2.rotation.x = -Math.PI * 0.36;
    eqRing2.rotation.y = -Math.PI * 0.18;
    universeGroup.add(eqRing2);
    disposableGeos.push(eqRingGeo2);
    disposableMats.push(eqRingMat2);

    // 2. Distant Starfield for depth
    const starCount = isMobile ? 220 : 560;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const cLime = new THREE.Color('#C8FF45');
    const cViolet = new THREE.Color('#8657FF');
    const cMuted = new THREE.Color(isDark ? '#A7A5C5' : '#64748B');

    for (let i = 0; i < starCount; i++) {
      const r = 10 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi) * 0.65;
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const pick = i % 11 === 0 ? cLime : i % 4 === 0 ? cViolet : cMuted;
      starColors[i * 3] = pick.r;
      starColors[i * 3 + 1] = pick.g;
      starColors[i * 3 + 2] = pick.b;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const dustMat = new THREE.PointsMaterial({
      size: isMobile ? 0.085 : 0.075,
      vertexColors: true,
      transparent: true,
      opacity: isDark ? 0.8 : 0.52,
    });
    const starField = new THREE.Points(dustGeo, dustMat);
    scene.add(starField);
    disposableGeos.push(dustGeo);
    disposableMats.push(dustMat);

    // 3. FOUR ORBITING PLANETS + MOONS + ORBITAL PATHS
    interface PlanetRuntime {
      world: YouthverseWorld;
      orbitRadius: number;
      planetGroup: THREE.Group;
      mesh: THREE.Mesh;
      halo: THREE.Mesh;
      moon?: THREE.Mesh;
      angle: number;
    }

    const planetRuntimes: PlanetRuntime[] = [];
    const hitTargets: THREE.Mesh[] = [];

    worlds.forEach((world, idx) => {
      const scaledOrbit = world.orbitRadius * orbitScale;
      const scaledPlanetR = world.planetRadius * (isMobile ? 0.88 : 1);

      // Orbital path ring
      const trackGeo = new THREE.RingGeometry(
        scaledOrbit - 0.015,
        scaledOrbit + 0.015,
        96
      );
      const trackMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(world.primaryColor),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: isDark ? 0.25 : 0.34,
      });
      const trackMesh = new THREE.Mesh(trackGeo, trackMat);
      trackMesh.rotation.x = Math.PI / 2 + world.orbitTilt;
      universeGroup.add(trackMesh);
      disposableGeos.push(trackGeo);
      disposableMats.push(trackMat);

      const pivot = new THREE.Group();
      pivot.rotation.x = world.orbitTilt;
      universeGroup.add(pivot);

      const planetGroup = new THREE.Group();
      planetGroup.position.set(
        Math.cos(world.initialAngle) * scaledOrbit,
        0,
        Math.sin(world.initialAngle) * scaledOrbit
      );
      pivot.add(planetGroup);

      // Procedural CanvasTexture unique to each planet
      const pTex = createPlanetBandTexture(world.primaryColor, world.secondaryColor, world.ringColor);
      disposableTex.push(pTex);

      const geo = new THREE.SphereGeometry(scaledPlanetR, 32, 32);
      const mat = new THREE.MeshStandardMaterial({
        map: pTex,
        roughness: idx === 1 ? 0.25 : 0.42,
        metalness: idx === 2 ? 0.35 : 0.15,
        emissive: new THREE.Color(world.secondaryColor),
        emissiveIntensity: isDark ? 0.32 : 0.15,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = !isMobile;
      mesh.receiveShadow = !isMobile;
      mesh.userData = { world };
      planetGroup.add(mesh);
      disposableGeos.push(geo);
      disposableMats.push(mat);

      // Unique planet rings / atmospheric shells
      if (idx === 0 || idx === 2) {
        const cageGeo = new THREE.IcosahedronGeometry(scaledPlanetR * 1.15, 1);
        const cageMat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(world.ringColor),
          wireframe: true,
          transparent: true,
          opacity: 0.32,
        });
        planetGroup.add(new THREE.Mesh(cageGeo, cageMat));
        disposableGeos.push(cageGeo);
        disposableMats.push(cageMat);
      }

      if (idx === 1 || idx === 3) {
        const satRingGeo = new THREE.TorusGeometry(scaledPlanetR * 1.55, 0.022, 12, 64);
        const satRingMat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(world.ringColor),
          transparent: true,
          opacity: 0.72,
        });
        const satRing = new THREE.Mesh(satRingGeo, satRingMat);
        satRing.rotation.x = Math.PI * 0.36;
        satRing.rotation.y = Math.PI * 0.14;
        planetGroup.add(satRing);
        disposableGeos.push(satRingGeo);
        disposableMats.push(satRingMat);
      }

      // Highlight selection halo
      const haloGeo = new THREE.RingGeometry(
        scaledPlanetR * 1.34,
        scaledPlanetR * 1.46,
        40
      );
      const haloMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(world.primaryColor),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      planetGroup.add(halo);
      disposableGeos.push(haloGeo);
      disposableMats.push(haloMat);

      // Decorative orbiting moon
      const moonGeo = new THREE.SphereGeometry(scaledPlanetR * 0.22, 14, 14);
      const moonMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(idx % 2 === 0 ? '#F5F5F0' : '#C8FF45'),
        emissive: new THREE.Color(world.primaryColor),
        emissiveIntensity: 0.28,
      });
      const moon = new THREE.Mesh(moonGeo, moonMat);
      moon.position.set(scaledPlanetR * 1.9, 0.14, 0);
      planetGroup.add(moon);
      disposableGeos.push(moonGeo);
      disposableMats.push(moonMat);

      // Generous invisible touch/click target
      const hitGeo = new THREE.SphereGeometry(scaledPlanetR * 2.0, 14, 14);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.userData = { world };
      planetGroup.add(hitMesh);
      hitTargets.push(hitMesh);
      disposableGeos.push(hitGeo);
      disposableMats.push(hitMat);

      planetRuntimes.push({
        world,
        orbitRadius: scaledOrbit,
        planetGroup,
        mesh,
        halo,
        moon,
        angle: world.initialAngle,
      });
    });

    // Pointer drag + raycast hover & click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let downPos = { x: 0, y: 0 };
    let lastPos = { x: 0, y: 0 };
    let userOrbitYaw = 0;
    let userOrbitPitch = 0;
    let yawVelocity = 0;
    let hoveredSlug: string | null = null;

    const updateNDC = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      return rect;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      downPos = { x: e.clientX, y: e.clientY };
      lastPos = { x: e.clientX, y: e.clientY };
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = updateNDC(e.clientX, e.clientY);

      if (isDragging) {
        const dx = e.clientX - lastPos.x;
        const dy = e.clientY - lastPos.y;
        yawVelocity = dx * 0.0045;
        userOrbitYaw += yawVelocity;
        userOrbitPitch = THREE.MathUtils.clamp(userOrbitPitch + dy * 0.0035, -0.45, 0.45);
        lastPos = { x: e.clientX, y: e.clientY };
        setHoveredInfo(null);
        return;
      }

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        const hitWorld = hits[0].object.userData.world as YouthverseWorld;
        hoveredSlug = hitWorld.slug;
        renderer.domElement.style.cursor = 'pointer';
        setHoveredInfo({
          world: hitWorld,
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      } else {
        hoveredSlug = null;
        renderer.domElement.style.cursor = 'grab';
        setHoveredInfo(null);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';

      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      if (dist < 8) {
        updateNDC(e.clientX, e.clientY);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(hitTargets, false);
        if (hits.length > 0) {
          const hitWorld = hits[0].object.userData.world as YouthverseWorld;
          if (focusedSlugRef.current === hitWorld.slug) {
            onEnterRef.current(hitWorld);
          } else {
            onFocusRef.current(hitWorld);
          }
        }
      }
    };

    const domEl = renderer.domElement;
    domEl.style.cursor = 'grab';
    domEl.style.touchAction = 'pan-y';
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const currentLookAt = new THREE.Vector3(0, 0, 0);
    const targetCamPos = new THREE.Vector3().copy(overviewCamPos);
    const targetLookAt = new THREE.Vector3(0, 0, 0);
    const worldPosTmp = new THREE.Vector3();

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!isDragging) {
        userOrbitYaw += yawVelocity;
        yawVelocity *= 0.92;
      }

      universeGroup.rotation.y = userOrbitYaw;
      universeGroup.rotation.x = userOrbitPitch;

      if (!reducedMotion) {
        centralGlobe.rotation.y += dt * 0.14;
        netShell.rotation.y -= dt * 0.08;
        eqRing1.rotation.z += dt * 0.16;
        eqRing2.rotation.z -= dt * 0.11;
        starField.rotation.y = elapsed * 0.012;
      }

      planetRuntimes.forEach((rt, idx) => {
        const isFocused = focusedSlugRef.current === rt.world.slug;
        const isHovered = hoveredSlug === rt.world.slug;

        if (!reducedMotion) {
          const speedFactor = isFocused ? 0.1 : 1;
          rt.angle += dt * rt.world.orbitSpeed * speedFactor;
          rt.planetGroup.position.set(
            Math.cos(rt.angle) * rt.orbitRadius,
            0,
            Math.sin(rt.angle) * rt.orbitRadius
          );
          rt.mesh.rotation.y += dt * (0.45 + idx * 0.1);
          if (rt.moon) {
            const moonR = rt.world.planetRadius * (isMobile ? 1.65 : 1.9);
            rt.moon.position.x = Math.cos(elapsed * 1.4 + idx) * moonR;
            rt.moon.position.z = Math.sin(elapsed * 1.4 + idx) * moonR;
          }
        }

        const targetScale = isFocused ? 1.28 : isHovered ? 1.18 : 1.0;
        rt.planetGroup.scale.lerp(
          new THREE.Vector3(targetScale, targetScale, targetScale),
          0.1
        );

        rt.halo.lookAt(camera.position);
        const haloMat = rt.halo.material as THREE.MeshBasicMaterial;
        haloMat.opacity = isFocused ? 0.94 : isHovered ? 0.8 : 0.36;
      });

      const focusedRt = planetRuntimes.find((r) => r.world.slug === focusedSlugRef.current);
      if (focusedRt) {
        focusedRt.planetGroup.getWorldPosition(worldPosTmp);
        const radialDir = worldPosTmp.clone().normalize();
        const camDist = isMobile ? 2.9 : 2.35;
        targetCamPos
          .copy(worldPosTmp)
          .addScaledVector(radialDir, camDist)
          .add(new THREE.Vector3(0, 0.45, 0));
        targetLookAt.copy(worldPosTmp);
      } else {
        targetCamPos.copy(overviewCamPos);
        targetLookAt.copy(overviewLookAt);
      }

      camera.position.lerp(targetCamPos, reducedMotion ? 0.35 : 0.065);
      currentLookAt.lerp(targetLookAt, reducedMotion ? 0.35 : 0.08);
      camera.lookAt(currentLookAt);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      disposableTex.forEach((t) => t.dispose());
    };
  }, [worlds, webglReady, reducedMotion, isDark]);

  if (!webglReady) {
    return (
      <div className="surface-card flex h-full w-full flex-col items-center justify-center rounded-3xl border p-6 text-center">
        <Sparkles className="h-8 w-8 text-lime-accent" />
        <p className="mt-3 font-display text-xl font-bold text-ink">
          WebGL 3D Unavailable on This Device
        </p>
        <p className="mt-1 max-w-md text-xs text-ink-secondary">
          Select any of the four InteractUp worlds below to explore directly.
        </p>
        <div className="mt-5 grid w-full max-w-md grid-cols-2 gap-2.5">
          {worlds.map((w) => (
            <button
              key={w.slug}
              onClick={() => onFocusWorld(w)}
              className="rounded-2xl border border-theme surface-input px-3 py-2.5 text-left text-xs font-bold text-ink hover:border-[#84CC16]"
            >
              {w.index} · {w.name}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full select-none">
      <div
        ref={containerRef}
        className="h-full w-full"
        aria-label="Interactive 3D Youthverse with a large central InteractUp globe and four orbiting planets: Skillverse, Opportunity Galaxy, Challenge Zone, and Impact World. Drag to orbit or click a planet to zoom in."
      />

      {hoveredInfo && (
        <div
          className="glass-panel-lime pointer-events-none absolute z-20 max-w-[220px] -translate-x-1/2 -translate-y-full rounded-2xl px-3.5 py-2.5 shadow-2xl sm:max-w-[260px]"
          style={{
            left: Math.min(
              Math.max(hoveredInfo.x, 120),
              Math.max(120, (containerRef.current?.clientWidth ?? 360) - 120),
            ),
            top: Math.max(hoveredInfo.y - 14, 65),
          }}
        >
          <p className="font-mono-tech text-[9px] uppercase tracking-wider text-lime-accent">
            {hoveredInfo.world.index}
          </p>
          <p className="font-display text-sm font-bold text-ink">
            {hoveredInfo.world.name}
          </p>
          <p className="mt-0.5 text-[11px] leading-snug text-ink-secondary">
            {hoveredInfo.world.tagline}
          </p>
        </div>
      )}
    </div>
  );
};
