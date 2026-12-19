import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { UniverseConnection, UniverseNode } from '../../data/universeData';
import { detectWebGLSupport, useReducedMotionPreference } from '../../hooks/useDeviceCapabilities';
import { useTheme } from '../../services/themeStore';
import { UniverseFallback2D } from './UniverseFallback2D';

interface InteractUpGlobeProps {
  nodes: UniverseNode[];
  connections: UniverseConnection[];
  selectedNode: UniverseNode | null;
  onSelectNode: (node: UniverseNode) => void;
  scrollProgress?: number;
  force2D?: boolean;
}

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const mappedLat = (lat - 20) * 3.1;
  const mappedLon = (lon - 78) * 5.6;
  const phi = (90 - mappedLat) * (Math.PI / 180);
  const theta = (mappedLon + 90) * (Math.PI / 180);

  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

export const InteractUpGlobe: React.FC<InteractUpGlobeProps> = ({
  nodes,
  connections,
  selectedNode,
  onSelectNode,
  scrollProgress = 0,
  force2D = false,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionPreference();
  const { isDark } = useTheme();
  const [webglAvailable, setWebglAvailable] = useState<boolean>(true);
  const [hoveredInfo, setHoveredInfo] = useState<{
    node: UniverseNode;
    x: number;
    y: number;
  } | null>(null);

  const onSelectRef = useRef(onSelectNode);
  onSelectRef.current = onSelectNode;

  const selectedIdRef = useRef<string | null>(selectedNode?.id ?? null);
  selectedIdRef.current = selectedNode?.id ?? null;

  const scrollRef = useRef(scrollProgress);
  scrollRef.current = scrollProgress;

  const targetRotationRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setWebglAvailable(detectWebGLSupport());
  }, []);

  useEffect(() => {
    if (!selectedNode) return;
    const pos = latLonToVector3(selectedNode.lat, selectedNode.lon, 1);
    const yaw = Math.atan2(-pos.x, pos.z);
    const pitch = Math.asin(THREE.MathUtils.clamp(pos.y, -0.8, 0.8)) * 0.65;
    targetRotationRef.current = { x: pitch, y: yaw };
  }, [selectedNode]);

  useEffect(() => {
    if (force2D || !webglAvailable) return;
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || Math.min(window.innerWidth, 520);
    const height = container.clientHeight || 420;
    const isMobile = width < 640;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglAvailable(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, isMobile ? 6.2 : 5.3);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const RADIUS = 1.85;

    // Theme-aware core & lattice
    const coreGeo = new THREE.SphereGeometry(RADIUS * 0.96, 40, 40);
    const coreMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(isDark ? '#070C22' : '#EDE9FE'),
      transparent: true,
      opacity: isDark ? 0.92 : 0.78,
    });
    globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

    const wireGeo = new THREE.IcosahedronGeometry(RADIUS * 0.985, isMobile ? 2 : 3);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(isDark ? '#4C1D95' : '#7C3AED'),
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.24 : 0.2,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // Fibonacci dotted surface points
    const dotCount = isMobile ? 380 : 900;
    const dotPositions = new Float32Array(dotCount * 3);
    const dotColors = new Float32Array(dotCount * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const cBase = new THREE.Color(isDark ? '#475569' : '#64748B');
    const cViolet = new THREE.Color('#7C3AED');
    const cLime = new THREE.Color(isDark ? '#C8FF00' : '#65A30D');

    for (let i = 0; i < dotCount; i++) {
      const y = 1 - (i / (dotCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      dotPositions[i * 3] = x * RADIUS;
      dotPositions[i * 3 + 1] = y * RADIUS;
      dotPositions[i * 3 + 2] = z * RADIUS;

      const pick = i % 19 === 0 ? cLime : i % 4 === 0 ? cViolet : cBase;
      dotColors[i * 3] = pick.r;
      dotColors[i * 3 + 1] = pick.g;
      dotColors[i * 3 + 2] = pick.b;
    }

    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPositions, 3));
    dotGeo.setAttribute('color', new THREE.BufferAttribute(dotColors, 3));
    const dotMat = new THREE.PointsMaterial({
      size: isMobile ? 0.032 : 0.026,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
    });
    globeGroup.add(new THREE.Points(dotGeo, dotMat));

    const ringGeo1 = new THREE.TorusGeometry(RADIUS * 1.24, 0.006, 8, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: isDark ? '#C8FF00' : '#65A30D',
      transparent: true,
      opacity: isDark ? 0.3 : 0.45,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.42;
    ring1.rotation.y = Math.PI * 0.14;
    globeGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(RADIUS * 1.38, 0.005, 8, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: '#7C3AED',
      transparent: true,
      opacity: isDark ? 0.35 : 0.3,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.34;
    ring2.rotation.y = -Math.PI * 0.22;
    globeGroup.add(ring2);

    const particleCount = isMobile ? 55 : 140;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const dist = RADIUS * (1.3 + Math.random() * 0.9);
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      pPositions[i * 3] = dist * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = dist * Math.sin(phi) * Math.sin(theta);
      pPositions[i * 3 + 2] = dist * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: isDark ? '#A78BFA' : '#7C3AED',
      size: 0.028,
      transparent: true,
      opacity: isDark ? 0.5 : 0.38,
    });
    const ambientParticles = new THREE.Points(pGeo, pMat);
    scene.add(ambientParticles);

    const nodePosMap = new Map<string, THREE.Vector3>();
    const interactiveMeshes: THREE.Mesh[] = [];
    const pulseRings: { mesh: THREE.Mesh; nodeId: string }[] = [];

    nodes.forEach((node) => {
      const pos = latLonToVector3(node.lat, node.lon, RADIUS * 1.02);
      nodePosMap.set(node.id, pos);

      const beaconGeo = new THREE.SphereGeometry(node.isVerifiedLocation ? 0.078 : 0.058, 20, 20);
      const beaconMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(node.accentColor),
      });
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.copy(pos);
      beacon.userData = { node };
      globeGroup.add(beacon);

      const hitGeo = new THREE.SphereGeometry(0.18, 12, 12);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.position.copy(pos);
      hitMesh.userData = { node };
      globeGroup.add(hitMesh);
      interactiveMeshes.push(hitMesh);

      const haloGeo = new THREE.RingGeometry(0.095, 0.125, 28);
      const haloMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(node.accentColor),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: node.isVerifiedLocation ? 0.85 : 0.45,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.copy(pos.clone().multiplyScalar(1.005));
      halo.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(halo);
      pulseRings.push({ mesh: halo, nodeId: node.id });
    });

    const travellingSignals: {
      curve: THREE.QuadraticBezierCurve3;
      mesh: THREE.Mesh;
      offset: number;
      speed: number;
    }[] = [];

    connections.forEach((conn, idx) => {
      const start = nodePosMap.get(conn.from);
      const end = nodePosMap.get(conn.to);
      if (!start || !end) return;

      const mid = start.clone().add(end).multiplyScalar(0.5);
      const arcLift = 1.18 + (start.distanceTo(end) / RADIUS) * 0.25;
      mid.normalize().multiplyScalar(RADIUS * arcLift);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const arcPoints = curve.getPoints(36);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
      const arcMat = new THREE.LineBasicMaterial({
        color: idx % 2 === 0 ? (isDark ? '#C8FF00' : '#65A30D') : '#7C3AED',
        transparent: true,
        opacity: isDark ? 0.36 : 0.48,
      });
      globeGroup.add(new THREE.Line(arcGeo, arcMat));

      if (!reducedMotion) {
        const sigGeo = new THREE.SphereGeometry(0.028, 10, 10);
        const sigMat = new THREE.MeshBasicMaterial({
          color: idx % 2 === 0 ? '#C8FF00' : '#0284C7',
        });
        const sigMesh = new THREE.Mesh(sigGeo, sigMat);
        globeGroup.add(sigMesh);
        travellingSignals.push({
          curve,
          mesh: sigMesh,
          offset: (idx * 0.19) % 1,
          speed: 0.16 + (idx % 3) * 0.05,
        });
      }
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let pointerDownPos = { x: 0, y: 0 };
    let lastPointer = { x: 0, y: 0 };
    let velocity = { x: 0, y: 0 };

    const updatePointerNDC = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      return rect;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      targetRotationRef.current = null;
      pointerDownPos = { x: e.clientX, y: e.clientY };
      lastPointer = { x: e.clientX, y: e.clientY };
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = updatePointerNDC(e.clientX, e.clientY);

      if (isDragging) {
        const dx = e.clientX - lastPointer.x;
        const dy = e.clientY - lastPointer.y;
        velocity.y = dx * 0.0055;
        velocity.x = dy * 0.0055;
        globeGroup.rotation.y += velocity.y;
        globeGroup.rotation.x = THREE.MathUtils.clamp(
          globeGroup.rotation.x + velocity.x,
          -1.05,
          1.05
        );
        lastPointer = { x: e.clientX, y: e.clientY };
        setHoveredInfo(null);
        return;
      }

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        const hitNode = hits[0].object.userData.node as UniverseNode;
        renderer.domElement.style.cursor = 'pointer';
        setHoveredInfo({
          node: hitNode,
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      } else {
        renderer.domElement.style.cursor = 'grab';
        setHoveredInfo(null);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';

      const distMoved = Math.hypot(
        e.clientX - pointerDownPos.x,
        e.clientY - pointerDownPos.y
      );
      if (distMoved < 6) {
        updatePointerNDC(e.clientX, e.clientY);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes, false);
        if (hits.length > 0) {
          const hitNode = hits[0].object.userData.node as UniverseNode;
          onSelectRef.current(hitNode);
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
      const w = container.clientWidth || Math.min(window.innerWidth, 520);
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (!isDragging) {
        if (targetRotationRef.current) {
          globeGroup.rotation.y +=
            (targetRotationRef.current.y - globeGroup.rotation.y) * 0.06;
          globeGroup.rotation.x +=
            (targetRotationRef.current.x - globeGroup.rotation.x) * 0.06;
          if (
            Math.abs(targetRotationRef.current.y - globeGroup.rotation.y) < 0.01 &&
            Math.abs(targetRotationRef.current.x - globeGroup.rotation.x) < 0.01
          ) {
            targetRotationRef.current = null;
          }
        } else {
          globeGroup.rotation.y += velocity.y;
          globeGroup.rotation.x = THREE.MathUtils.clamp(
            globeGroup.rotation.x + velocity.x,
            -1.05,
            1.05
          );
          velocity.x *= 0.93;
          velocity.y *= 0.93;

          if (!reducedMotion) {
            globeGroup.rotation.y += 0.0018;
          }
        }
      }

      const targetZ = (isMobile ? 6.2 : 5.3) - scrollRef.current * 0.55;
      camera.position.z += (targetZ - camera.position.z) * 0.08;
      camera.position.y += (0.15 - scrollRef.current * 0.35 - camera.position.y) * 0.08;

      if (!reducedMotion) {
        ambientParticles.rotation.y = elapsed * 0.03;
        ring1.rotation.z = elapsed * 0.12;
        ring2.rotation.z = -elapsed * 0.09;

        travellingSignals.forEach((sig) => {
          const t = (elapsed * sig.speed + sig.offset) % 1;
          sig.mesh.position.copy(sig.curve.getPoint(t));
        });
      }

      pulseRings.forEach((pr, idx) => {
        const isSelected = selectedIdRef.current === pr.nodeId;
        const pulse = reducedMotion
          ? isSelected
            ? 1.45
            : 1
          : (isSelected ? 1.5 : 1) + Math.sin(elapsed * 3.2 + idx) * 0.16;
        pr.mesh.scale.setScalar(pulse);
      });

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
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      dotGeo.dispose();
      dotMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      pGeo.dispose();
      pMat.dispose();
    };
  }, [nodes, connections, reducedMotion, webglAvailable, force2D, isDark]);

  if (force2D || !webglAvailable) {
    return (
      <UniverseFallback2D
        nodes={nodes}
        selectedNode={selectedNode}
        onSelectNode={onSelectNode}
        reason={force2D ? 'manual' : 'no-webgl'}
      />
    );
  }

  return (
    <div className="relative h-full w-full select-none">
      <div
        ref={containerRef}
        className="h-full w-full"
        aria-label="Interactive 3D globe of the InteractUp ecosystem. Drag to rotate or click glowing nodes to inspect."
      />

      {hoveredInfo && (
        <div
          className="glass-panel-lime pointer-events-none absolute z-20 max-w-[230px] -translate-x-1/2 -translate-y-full rounded-xl px-3 py-2 shadow-2xl"
          style={{
            left: Math.min(
              Math.max(hoveredInfo.x, 110),
              Math.max(110, (containerRef.current?.clientWidth ?? 420) - 110),
            ),
            top: Math.max(hoveredInfo.y - 12, 60),
          }}
        >
          <p className="font-mono-tech text-[10px] uppercase tracking-wider text-lime-accent">
            {hoveredInfo.node.regionTag}
          </p>
          <p className="mt-0.5 text-xs font-semibold text-ink">
            {hoveredInfo.node.label}
          </p>
          <p className="mt-0.5 text-[11px] text-ink-muted">Click node to inspect</p>
        </div>
      )}
    </div>
  );
};
