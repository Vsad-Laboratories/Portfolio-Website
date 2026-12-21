/* eslint-disable react-hooks/immutability -- R3F useFrame is an imperative render loop; mutating Three.js objects and shared refs is intentional. */
"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export type InstrumentInteraction = {
  targetX: number;
  targetY: number;
  currentX: number;
  currentY: number;
  dragging: boolean;
  scroll: number;
};

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Calibrated degree tick marks mounted around the outer titanium bezel.
 */
function BezelTicks({ radius }: { radius: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const count = 72;

  useEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const major = i % 9 === 0;
      const mid = i % 3 === 0;
      const len = major ? 0.14 : mid ? 0.085 : 0.048;
      const thick = major ? 0.018 : 0.009;
      dummy.position.set(
        Math.cos(angle) * (radius - 0.08),
        Math.sin(angle) * (radius - 0.08),
        0,
      );
      dummy.rotation.set(0, 0, angle);
      dummy.scale.set(len, thick, major ? 0.06 : 0.032);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [radius]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#8e9bb0" metalness={0.85} roughness={0.28} />
    </instancedMesh>
  );
}

/**
 * Precision pivot pin pair connecting adjacent gimbal frames.
 */
function TrunnionPins({
  radius,
  length = 0.28,
  axis = "x",
}: {
  radius: number;
  length?: number;
  axis?: "x" | "y";
}) {
  const rot: [number, number, number] =
    axis === "x" ? [0, 0, Math.PI / 2] : [0, 0, 0];
  const positions: [number, number, number][] =
    axis === "x"
      ? [
          [radius, 0, 0],
          [-radius, 0, 0],
        ]
      : [
          [0, radius, 0],
          [0, -radius, 0],
        ];

  return (
    <>
      {positions.map((pos, i) => (
        <group key={i} position={pos} rotation={rot}>
          <mesh>
            <cylinderGeometry args={[0.032, 0.032, length, 24]} />
            <meshStandardMaterial color="#a9b4c4" metalness={0.92} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.056, 0.056, 0.065, 24]} />
            <meshStandardMaterial color="#20252e" metalness={0.88} roughness={0.28} />
          </mesh>
        </group>
      ))}
    </>
  );
}

/**
 * Central machined obsidian core with a calm steel-blue Fresnel rim shader.
 */
function PrecisionCore() {
  const shellRef = useRef<THREE.Mesh>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  const meridianRef = useRef<THREE.Group>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSteel: { value: new THREE.Color("#7fa7db") },
      uBone: { value: new THREE.Color("#edeae4") },
    }),
    [],
  );

  useFrame((state, delta) => {
    const step = Math.min(delta, 0.05);
    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
    if (shellRef.current) {
      shellRef.current.rotation.y += step * 0.14;
      shellRef.current.rotation.x += step * 0.05;
    }
    if (meridianRef.current) {
      meridianRef.current.rotation.y -= step * 0.18;
    }
  });

  return (
    <group>
      {/* Matte dark-obsidian inner sphere with Fresnel steel-blue sheen */}
      <mesh>
        <sphereGeometry args={[0.74, 72, 72]} />
        <shaderMaterial
          ref={shaderRef}
          uniforms={uniforms}
          vertexShader={/* glsl */ `
            varying vec3 vNormal;
            varying vec3 vView;
            varying vec3 vLocal;
            void main() {
              vLocal = position;
              vec4 mv = modelViewMatrix * vec4(position, 1.0);
              vNormal = normalize(normalMatrix * normal);
              vView = normalize(-mv.xyz);
              gl_Position = projectionMatrix * mv;
            }
          `}
          fragmentShader={/* glsl */ `
            uniform float uTime;
            uniform vec3 uSteel;
            uniform vec3 uBone;
            varying vec3 vNormal;
            varying vec3 vView;
            varying vec3 vLocal;
            void main() {
              vec3 N = normalize(vNormal);
              vec3 V = normalize(vView);
              float ndv = clamp(dot(N, V), 0.0, 1.0);
              float fresnel = pow(1.0 - ndv, 3.0);
              float fine = pow(1.0 - ndv, 6.0);

              // Subtle latitude machining bands
              float lat = 0.5 + 0.5 * sin(vLocal.y * 42.0);
              float band = smoothstep(0.86, 1.0, lat) * 0.04;

              // Calm directional sheen
              vec3 L = normalize(vec3(0.55, 0.75, 0.85));
              vec3 H = normalize(L + V);
              float spec = pow(max(dot(N, H), 0.0), 48.0) * 0.42;

              float breath = 0.88 + 0.12 * sin(uTime * 0.9);
              vec3 base = vec3(0.035, 0.042, 0.056) + vec3(band);
              vec3 col = base
                + uSteel * (fresnel * 0.72 * breath)
                + uBone * (fine * 0.36 + spec);
              gl_FragColor = vec4(col, 1.0);
            }
          `}
        />
      </mesh>

      {/* Precision meridian rings hugging the core */}
      <group ref={meridianRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.82, 0.008, 12, 120]} />
          <meshStandardMaterial color="#7fa7db" metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh rotation={[0, 0, 0]}>
          <torusGeometry args={[0.82, 0.006, 10, 120]} />
          <meshStandardMaterial color="#4e5868" metalness={0.9} roughness={0.26} />
        </mesh>
      </group>

      {/* Architectural outer geodesic wireframe cage */}
      <mesh ref={shellRef}>
        <icosahedronGeometry args={[0.98, 1]} />
        <meshBasicMaterial color="#7fa7db" wireframe transparent opacity={0.14} />
      </mesh>
    </group>
  );
}

/**
 * 1,200 precision particles that assemble smoothly on load from a dispersed
 * cloud into a calibrated equatorial ring, then open into a vertical helix
 * as the user scrolls past the hero.
 */
function ParticleAssembly({
  interaction,
}: {
  interaction: React.RefObject<InstrumentInteraction>;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const assembleRef = useRef(0);

  const { geometry, cloudPos, ringPos, helixPos, count } = useMemo(() => {
    const rand = mulberry32(9021);
    const total = 1100;
    const cloud = new Float32Array(total * 3);
    const ring = new Float32Array(total * 3);
    const helix = new Float32Array(total * 3);
    const current = new Float32Array(total * 3);
    const colors = new Float32Array(total * 3);

    const cBone = new THREE.Color("#edeae4");
    const cSteel = new THREE.Color("#7fa7db");
    const cSlate = new THREE.Color("#525e70");

    for (let i = 0; i < total; i++) {
      // State A: dispersed constellation
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const rCloud = 2.4 + rand() * 3.0;
      cloud[i * 3] = Math.sin(phi) * Math.cos(theta) * rCloud;
      cloud[i * 3 + 1] = Math.cos(phi) * rCloud * 0.72;
      cloud[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * rCloud;

      // State B: disciplined equatorial calibration disc + subtle outer halo
      const isBand = i < total * 0.76;
      const angle = (i / (total * 0.76)) * Math.PI * 2 + (rand() - 0.5) * 0.08;
      if (isBand) {
        const bandR = 2.75 + (rand() - 0.5) * 0.52;
        ring[i * 3] = Math.cos(angle) * bandR;
        ring[i * 3 + 1] = (rand() - 0.5) * 0.08;
        ring[i * 3 + 2] = Math.sin(angle) * bandR;
      } else {
        const hr = 1.65 + rand() * 2.55;
        const ha = rand() * Math.PI * 2;
        ring[i * 3] = Math.cos(ha) * hr;
        ring[i * 3 + 1] = (rand() - 0.5) * 1.45;
        ring[i * 3 + 2] = Math.sin(ha) * hr;
      }

      // State C: scroll-transformed ascending spiral
      const t = i / total;
      const hAngle = t * Math.PI * 10 + (rand() - 0.5) * 0.16;
      const hRadius = 1.4 + Math.sin(t * Math.PI) * 2.15 + (rand() - 0.5) * 0.25;
      helix[i * 3] = Math.cos(hAngle) * hRadius;
      helix[i * 3 + 1] = (t - 0.5) * 4.8;
      helix[i * 3 + 2] = Math.sin(hAngle) * hRadius;

      current[i * 3] = cloud[i * 3];
      current[i * 3 + 1] = cloud[i * 3 + 1];
      current[i * 3 + 2] = cloud[i * 3 + 2];

      const pick = rand();
      const col = pick > 0.76 ? cSteel : pick > 0.34 ? cBone : cSlate;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(current, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return { geometry: geo, cloudPos: cloud, ringPos: ring, helixPos: helix, count: total };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const step = Math.min(delta, 0.05);
    // Smooth mount assembly over ~1.4s
    assembleRef.current = Math.min(1, assembleRef.current + step * 0.72);
    const a = 1 - Math.pow(1 - assembleRef.current, 3);
    const scroll = Math.max(0, Math.min(1, interaction.current?.scroll ?? 0));

    const attr = geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count * 3; i++) {
      const assembled = cloudPos[i] + (ringPos[i] - cloudPos[i]) * a;
      arr[i] = assembled + (helixPos[i] - assembled) * scroll;
    }
    attr.needsUpdate = true;

    pts.rotation.y += step * (0.045 + scroll * 0.08);
    pts.rotation.x = 0.34 - scroll * 0.28;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.022}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function InstrumentRig({
  interaction,
}: {
  interaction: React.RefObject<InstrumentInteraction>;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Group>(null);
  const midRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const baseY = useRef(0.32);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    const root = rootRef.current;
    const controls = interaction.current;
    if (!root || !controls) return;

    const step = Math.min(delta, 0.05);
    const scroll = Math.max(0, Math.min(1, controls.scroll));
    const t = state.clock.elapsedTime;

    if (!controls.dragging) baseY.current += step * 0.065;

    const ease = 1 - Math.pow(0.002, step);
    controls.currentX += (controls.targetX - controls.currentX) * ease;
    controls.currentY += (controls.targetY - controls.currentY) * ease;

    // Whole instrument transforms smoothly with scroll: tilts, shrinks slightly, drifts.
    root.rotation.y = baseY.current + controls.currentY + pointer.x * 0.16 + scroll * 1.15;
    root.rotation.x = -0.22 + controls.currentX + pointer.y * 0.1 + Math.sin(t * 0.28) * 0.02 - scroll * 0.32;
    root.rotation.z = Math.sin(t * 0.22) * 0.025 + scroll * 0.16;

    const scale = 1 - scroll * 0.18 + Math.sin(t * 0.8) * 0.004;
    root.scale.setScalar(scale);

    // Individual gimbal rings open and counter-rotate smoothly
    if (outerRef.current) {
      const s = 1 + scroll * 0.14;
      outerRef.current.scale.setScalar(s);
      outerRef.current.rotation.z = t * 0.03 + scroll * 0.45;
    }
    if (midRef.current) {
      midRef.current.rotation.y = -t * 0.095 - scroll * 0.85;
      midRef.current.rotation.x = 0.62 + Math.sin(t * 0.25) * 0.06 + scroll * 0.55;
      midRef.current.scale.setScalar(1 + scroll * 0.08);
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = t * 0.14 + scroll * 1.1;
      innerRef.current.rotation.z = 0.45 - t * 0.06;
    }
  });

  const outerRadius = 2.26;
  const midRadius = 1.76;
  const innerRadius = 1.32;

  return (
    <group ref={rootRef} position={[0, 0, 0]}>
      <PrecisionCore />

      {/* Outer calibrated titanium bezel */}
      <group ref={outerRef} rotation={[Math.PI / 2.25, 0.12, 0]}>
        <mesh>
          <torusGeometry args={[outerRadius, 0.042, 24, 180]} />
          <meshStandardMaterial color="#3c434f" metalness={0.9} roughness={0.24} />
        </mesh>
        {/* Subtle chamfered bone edge ring */}
        <mesh position={[0, 0, 0.035]}>
          <torusGeometry args={[outerRadius, 0.009, 12, 180]} />
          <meshStandardMaterial color="#cfc9be" metalness={0.75} roughness={0.28} />
        </mesh>
        <BezelTicks radius={outerRadius} />
        {/* Four cardinal steel-blue index blocks */}
        {[0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].map((angle, i) => (
          <group key={i} rotation={[0, 0, angle]}>
            <mesh position={[outerRadius, 0, 0]}>
              <boxGeometry args={[0.14, 0.055, 0.11]} />
              <meshStandardMaterial
                color="#7fa7db"
                emissive="#4c70a1"
                emissiveIntensity={0.45}
                metalness={0.6}
                roughness={0.25}
              />
            </mesh>
          </group>
        ))}
        <TrunnionPins radius={(outerRadius + midRadius) / 2} length={0.48} axis="x" />
      </group>

      {/* Mid brushed graphite gimbal yoke */}
      <group ref={midRef} rotation={[0.62, 0.4, 0.18]}>
        <mesh>
          <torusGeometry args={[midRadius, 0.036, 20, 160]} />
          <meshStandardMaterial color="#2a2f38" metalness={0.92} roughness={0.26} />
        </mesh>
        <mesh rotation={[0, 0, 0]}>
          <torusGeometry args={[midRadius - 0.045, 0.008, 12, 160]} />
          <meshStandardMaterial color="#7fa7db" metalness={0.8} roughness={0.24} />
        </mesh>
        <TrunnionPins radius={(midRadius + innerRadius) / 2} length={0.42} axis="y" />
      </group>

      {/* Inner anodized raceway ring */}
      <group ref={innerRef} rotation={[1.18, 0.1, 0.45]}>
        <mesh>
          <torusGeometry args={[innerRadius, 0.028, 20, 140]} />
          <meshStandardMaterial color="#464f5e" metalness={0.88} roughness={0.2} />
        </mesh>
        <mesh>
          <torusGeometry args={[innerRadius + 0.034, 0.007, 10, 140]} />
          <meshStandardMaterial color="#edeae4" metalness={0.7} roughness={0.32} />
        </mesh>
      </group>

      <ParticleAssembly interaction={interaction} />
    </group>
  );
}

function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.42} color="#dce3ee" />
      <directionalLight position={[5, 6.5, 6]} intensity={2.6} color="#f5f2eb" />
      <directionalLight position={[-6, -2.5, -4]} intensity={1.85} color="#7fa7db" />
      <directionalLight position={[-2.5, 5, -5.5]} intensity={1.35} color="#b7c6dc" />
      <pointLight position={[0, 0, 2.2]} intensity={3.2} distance={7} decay={2} color="#9bc0f0" />
    </>
  );
}

export function InstrumentScene({
  interaction,
  active = true,
  onReady,
}: {
  interaction: React.RefObject<InstrumentInteraction>;
  active?: boolean;
  onReady?: () => void;
}) {
  useEffect(() => {
    onReady?.();
  }, [onReady]);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.08, 7.6], fov: 35, near: 0.1, far: 60 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        preserveDrawingBuffer: true,
      }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      aria-hidden="true"
    >
      <StudioLights />
      <InstrumentRig interaction={interaction} />
    </Canvas>
  );
}

export default InstrumentScene;
