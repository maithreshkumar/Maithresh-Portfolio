import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface DigitalNetworkProps {
  scrollProgress: number;
}

interface ClusterDef {
  center: [number, number, number];
  color: number;
  count: number;
  spread: number;
}

const CLUSTERS: ClusterDef[] = [
  { center: [0, 0.4, 0], color: 0x22d3ee, count: 22, spread: 3.1 }, // Cryptographic Core (Cyan)
  { center: [-4.2, 1.4, -1.6], color: 0x3b82f6, count: 16, spread: 2.4 }, // AI Security Mesh (Blue)
  { center: [4.3, -1.0, -1.2], color: 0x8b5cf6, count: 16, spread: 2.3 }, // Quantum / PQC Node (Restrained Violet)
  { center: [-2.6, -2.5, 1.1], color: 0x06b6d4, count: 14, spread: 2.1 }, // DFIR Provenance
  { center: [2.9, 2.3, -0.8], color: 0x10b981, count: 14, spread: 2.1 }, // GRC Governance Ring
];

function detectLowPowerOrReduced(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  if (window.innerWidth < 768) return true;
  const cores = navigator.hardwareConcurrency ?? 8;
  if (cores <= 2) return true;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
  } catch {
    return true;
  }
  return false;
}

export function DigitalNetwork({ scrollProgress }: DigitalNetworkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(scrollProgress);
  const [useFallback, setUseFallback] = useState<boolean>(() => detectLowPowerOrReduced());

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setUseFallback(detectLowPowerOrReduced());
    mq.addEventListener('change', onChange);
    window.addEventListener('resize', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
      window.removeEventListener('resize', onChange);
    };
  }, []);

  useEffect(() => {
    if (useFallback || !containerRef.current) return;
    const container = containerRef.current;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      queueMicrotask(() => setUseFallback(true));
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070b, 0.055);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 12.2);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Deterministic seeded PRNG so topology is coherent on every load
    let seed = 26141;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    interface NodeData {
      base: THREE.Vector3;
      phase: number;
      amp: number;
      clusterIndex: number;
      color: THREE.Color;
    }

    const nodes: NodeData[] = [];
    CLUSTERS.forEach((cluster, cIdx) => {
      const col = new THREE.Color(cluster.color);
      for (let i = 0; i < cluster.count; i++) {
        const theta = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        const r = (0.35 + rand() * 0.65) * cluster.spread;
        const x = cluster.center[0] + r * Math.sin(phi) * Math.cos(theta);
        const y = cluster.center[1] + r * Math.sin(phi) * Math.sin(theta) * 0.78;
        const z = cluster.center[2] + r * Math.cos(phi) * 0.85;
        nodes.push({
          base: new THREE.Vector3(x, y, z),
          phase: rand() * Math.PI * 2,
          amp: 0.08 + rand() * 0.14,
          clusterIndex: cIdx,
          color: col,
        });
      }
    });

    // Build sparse, readable connections (intra-cluster + selected cross-cluster bridges)
    const edges: Array<[number, number]> = [];
    for (let i = 0; i < nodes.length; i++) {
      let links = 0;
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].base.distanceTo(nodes[j].base);
        const sameCluster = nodes[i].clusterIndex === nodes[j].clusterIndex;
        const threshold = sameCluster ? 2.35 : 3.2;
        if (dist < threshold && links < 4) {
          edges.push([i, j]);
          links++;
        }
      }
    }

    // Node geometry
    const nodePositions = new Float32Array(nodes.length * 3);
    const nodeColors = new Float32Array(nodes.length * 3);
    nodes.forEach((n, idx) => {
      nodePositions[idx * 3] = n.base.x;
      nodePositions[idx * 3 + 1] = n.base.y;
      nodePositions[idx * 3 + 2] = n.base.z;
      nodeColors[idx * 3] = n.color.r;
      nodeColors[idx * 3 + 1] = n.color.g;
      nodeColors[idx * 3 + 2] = n.color.b;
    });

    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    nodeGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));

    const nodeMat = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);
    rootGroup.add(nodePoints);

    // Subtle larger core hub rings (subtle orbital architecture)
    const ringGeo = new THREE.RingGeometry(4.6, 4.62, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.11,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.38;
    ring.rotation.y = -0.22;
    rootGroup.add(ring);

    const outerRingGeo = new THREE.RingGeometry(6.4, 6.42, 112);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.07,
      side: THREE.DoubleSide,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = -Math.PI * 0.34;
    outerRing.rotation.z = 0.25;
    rootGroup.add(outerRing);

    // Edge geometry
    const edgePositions = new Float32Array(edges.length * 6);
    const edgeColors = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], idx) => {
      const ca = nodes[a].color;
      const cb = nodes[b].color;
      edgeColors[idx * 6] = ca.r * 0.7;
      edgeColors[idx * 6 + 1] = ca.g * 0.7;
      edgeColors[idx * 6 + 2] = ca.b * 0.7;
      edgeColors[idx * 6 + 3] = cb.r * 0.7;
      edgeColors[idx * 6 + 4] = cb.g * 0.7;
      edgeColors[idx * 6 + 5] = cb.b * 0.7;
    });

    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.BufferAttribute(edgePositions, 3));
    edgeGeo.setAttribute('color', new THREE.BufferAttribute(edgeColors, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    rootGroup.add(edgeLines);

    // Animated data-flow pulses traveling along selected edges
    const pulseCount = Math.min(28, edges.length);
    const pulseEdges = edges.filter((_, i) => i % Math.max(1, Math.floor(edges.length / pulseCount)) === 0).slice(0, pulseCount);
    const pulsePositions = new Float32Array(pulseEdges.length * 3);
    const pulseOffsets = pulseEdges.map((_, i) => (i / pulseEdges.length) + rand() * 0.3);
    const pulseSpeeds = pulseEdges.map(() => 0.16 + rand() * 0.18);

    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute('position', new THREE.BufferAttribute(pulsePositions, 3));
    const pulseMat = new THREE.PointsMaterial({
      size: 0.21,
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pulsePoints = new THREE.Points(pulseGeo, pulseMat);
    rootGroup.add(pulsePoints);

    // Ambient distant field particles (minimal, calm)
    const bgCount = 110;
    const bgPos = new Float32Array(bgCount * 3);
    for (let i = 0; i < bgCount; i++) {
      bgPos[i * 3] = (rand() - 0.5) * 26;
      bgPos[i * 3 + 1] = (rand() - 0.5) * 18;
      bgPos[i * 3 + 2] = (rand() - 0.5) * 14 - 4;
    }
    const bgGeo = new THREE.BufferGeometry();
    bgGeo.setAttribute('position', new THREE.BufferAttribute(bgPos, 3));
    const bgMat = new THREE.PointsMaterial({
      size: 0.055,
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });
    const bgPoints = new THREE.Points(bgGeo, bgMat);
    scene.add(bgPoints);

    // Smooth cursor tracking
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const currentNodeCoords = nodes.map((n) => n.base.clone());
    const tmpVec = new THREE.Vector3();
    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const s = scrollRef.current;

      // Damped mouse smoothing
      mouse.x += (mouse.targetX - mouse.x) * 0.045;
      mouse.y += (mouse.targetY - mouse.y) * 0.045;

      // Scroll-reactive camera & ecosystem state shift
      const targetCamX = mouse.x * 0.85 + Math.sin(s * Math.PI * 1.3) * 1.4;
      const targetCamY = mouse.y * 0.55 - s * 1.35 + 0.3;
      const targetCamZ = 12.2 - Math.sin(s * Math.PI) * 1.8;

      camera.position.x += (targetCamX - camera.position.x) * 0.04;
      camera.position.y += (targetCamY - camera.position.y) * 0.04;
      camera.position.z += (targetCamZ - camera.position.z) * 0.04;
      camera.lookAt(0, -s * 0.6, 0);

      rootGroup.rotation.y = t * 0.045 + s * 0.85 + mouse.x * 0.14;
      rootGroup.rotation.x = Math.sin(t * 0.12) * 0.06 + s * 0.25 - mouse.y * 0.09;

      ring.rotation.z = t * 0.05 + s * 0.6;
      outerRing.rotation.z = -t * 0.035 - s * 0.4;
      edgeMat.opacity = 0.2 + Math.sin(s * Math.PI) * 0.08;

      // Update nodes subtly
      const nAttr = nodeGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const nx = n.base.x + Math.sin(t * 0.6 + n.phase) * n.amp;
        const ny = n.base.y + Math.cos(t * 0.5 + n.phase * 1.3) * n.amp;
        const nz = n.base.z + Math.sin(t * 0.45 + n.phase * 0.7) * n.amp;
        currentNodeCoords[i].set(nx, ny, nz);
        nAttr.setXYZ(i, nx, ny, nz);
      }
      nAttr.needsUpdate = true;

      // Sync edges
      const eAttr = edgeGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < edges.length; i++) {
        const [a, b] = edges[i];
        const va = currentNodeCoords[a];
        const vb = currentNodeCoords[b];
        eAttr.setXYZ(i * 2, va.x, va.y, va.z);
        eAttr.setXYZ(i * 2 + 1, vb.x, vb.y, vb.z);
      }
      eAttr.needsUpdate = true;

      // Update packet pulses
      const pAttr = pulseGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < pulseEdges.length; i++) {
        const [a, b] = pulseEdges[i];
        const progress = (t * pulseSpeeds[i] + pulseOffsets[i]) % 1;
        tmpVec.lerpVectors(currentNodeCoords[a], currentNodeCoords[b], progress);
        pAttr.setXYZ(i, tmpVec.x, tmpVec.y, tmpVec.z);
      }
      pAttr.needsUpdate = true;

      bgPoints.rotation.y = -t * 0.012;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      nodeGeo.dispose();
      nodeMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      bgGeo.dispose();
      bgMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [useFallback]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Atmospheric Lighting */}
      <div
        className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full opacity-25 blur-[130px] transition-transform duration-700"
        style={{
          background: 'radial-gradient(circle, rgba(34,211,238,0.34) 0%, transparent 70%)',
          transform: `translate3d(${Math.sin(scrollProgress * Math.PI) * 60}px, ${scrollProgress * -80}px, 0)`,
        }}
      />
      <div
        className="absolute top-1/3 right-1/6 h-[460px] w-[460px] rounded-full opacity-20 blur-[140px] transition-transform duration-700"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.28) 0%, rgba(59,130,246,0.18) 50%, transparent 75%)',
          transform: `translate3d(${-scrollProgress * 50}px, ${Math.cos(scrollProgress * Math.PI) * 50}px, 0)`,
        }}
      />

      {/* Technical Grid Overlay */}
      <div className="tech-grid absolute inset-0 opacity-60" />

      {useFallback ? (
        /* Lightweight Responsive / Reduced-Motion Topological Fallback */
        <svg
          className="absolute inset-0 h-full w-full opacity-40"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <linearGradient id="fallbackLine" x1="0" y1="0" x2="1200" y2="800" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <g stroke="url(#fallbackLine)" strokeWidth="1">
            <path d="M120 180 L380 260 L620 150 L890 280 L1080 190" />
            <path d="M180 560 L410 420 L620 150 L740 520 L1020 460" />
            <path d="M380 260 L410 420 L740 520 L890 280" />
            <circle cx="600" cy="400" r="240" strokeOpacity="0.16" strokeDasharray="4 6" />
            <circle cx="600" cy="400" r="340" strokeOpacity="0.1" />
          </g>
          {[
            [120, 180, '#22D3EE'],
            [380, 260, '#22D3EE'],
            [620, 150, '#3B82F6'],
            [890, 280, '#8B5CF6'],
            [1080, 190, '#8B5CF6'],
            [180, 560, '#06B6D4'],
            [410, 420, '#3B82F6'],
            [740, 520, '#10B981'],
            [1020, 460, '#10B981'],
          ].map(([cx, cy, fill], i) => (
            <circle key={i} cx={cx as number} cy={cy as number} r="4" fill={fill as string} fillOpacity="0.75" />
          ))}
        </svg>
      ) : (
        <div ref={containerRef} className="absolute inset-0 h-full w-full" />
      )}

      {/* Subtle Vignette for Readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, transparent 25%, rgba(5, 7, 11, 0.58) 75%, rgba(5, 7, 11, 0.92) 100%)',
        }}
      />
    </div>
  );
}
