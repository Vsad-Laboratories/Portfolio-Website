/* eslint-disable react-hooks/immutability -- R3F useFrame is an imperative render loop; mutating Three.js objects and the shared interaction ref is intentional. */
"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export type VortexInteraction = {
  targetX: number;
  targetY: number;
  currentX: number;
  currentY: number;
  dragging: boolean;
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

function Ring({
  radius,
  tube,
  rotation,
  speed,
  accentAngles = [],
  color = "#3b3b3f",
  metalness = 0.72,
  roughness = 0.26,
}: {
  radius: number;
  tube: number;
  rotation: [number, number, number];
  speed: [number, number, number];
  accentAngles?: number[];
  color?: string;
  metalness?: number;
  roughness?: number;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const group = ref.current;
    if (!group) return;
    const step = Math.min(delta, 0.05);
    group.rotation.x += speed[0] * step;
    group.rotation.y += speed[1] * step;
    group.rotation.z += speed[2] * step;
  });

  return (
    <group ref={ref} rotation={rotation}>
      <mesh>
        <torusGeometry args={[radius, tube, 10, 180]} />
        <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} />
      </mesh>
      {accentAngles.map((angle, index) => (
        <group key={index} rotation={[0, 0, angle]}>
          <mesh position={[radius, 0, 0]}>
            <boxGeometry args={[tube * 3.4, tube * 3.4, 0.16]} />
            <meshStandardMaterial
              color="#ff5a24"
              emissive="#ff4d1c"
              emissiveIntensity={2.6}
              roughness={0.35}
              metalness={0.2}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Core() {
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 1 },
    }),
    [],
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (shaderRef.current) shaderRef.current.uniforms.uTime.value = t;
    if (innerRef.current) {
      innerRef.current.rotation.y += delta * 0.24;
      innerRef.current.rotation.x += delta * 0.08;
    }
    if (shellRef.current) {
      shellRef.current.rotation.y -= delta * 0.12;
      shellRef.current.rotation.z += delta * 0.06;
    }
    if (haloRef.current) {
      const s = 2.9 + Math.sin(t * 1.4) * 0.14;
      haloRef.current.scale.setScalar(s);
    }
  });

  return (
    <group>
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.92, 3]} />
        <shaderMaterial
          ref={shaderRef}
          uniforms={uniforms}
          vertexShader={/* glsl */ `
            uniform float uTime;
            varying vec3 vNormal;
            varying vec3 vView;
            varying vec3 vPos;
            void main() {
              vec3 p = position;
              float pulse = sin(position.y * 3.2 + uTime * 1.5) * 0.02
                          + sin(position.x * 4.1 - uTime * 1.1) * 0.014;
              p += normal * pulse;
              vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
              vNormal = normalize(normalMatrix * normal);
              vView = normalize(-mvPosition.xyz);
              vPos = position;
              gl_Position = projectionMatrix * mvPosition;
            }
          `}
          fragmentShader={/* glsl */ `
            uniform float uTime;
            uniform float uIntensity;
            varying vec3 vNormal;
            varying vec3 vView;
            varying vec3 vPos;
            void main() {
              vec3 N = normalize(vNormal);
              vec3 V = normalize(vView);
              float facing = clamp(dot(N, V), 0.0, 1.0);
              float fresnel = pow(1.0 - facing, 2.3);
              float veins = sin(vPos.x * 4.6 + uTime * 0.85)
                          * sin(vPos.y * 4.1 - uTime * 0.65)
                          * sin(vPos.z * 5.2 + uTime * 0.45);
              float crack = smoothstep(0.58, 0.95, veins);
              float pulse = 0.82 + 0.18 * sin(uTime * 1.7);
              vec3 base = vec3(0.038, 0.033, 0.031);
              vec3 ember = vec3(1.0, 0.24, 0.055);
              vec3 color = base + ember * (fresnel * 1.45 + crack * 1.15 * pulse) * uIntensity;
              color += vec3(1.0, 0.68, 0.4) * crack * 0.22 * pulse;
              color += vec3(0.9, 0.32, 0.12) * pow(fresnel, 4.0) * 0.6;
              gl_FragColor = vec4(color, 1.0);
            }
          `}
        />
      </mesh>

      <mesh ref={shellRef} scale={1.14}>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshBasicMaterial color="#ff6a36" wireframe transparent opacity={0.2} toneMapped={false} />
      </mesh>

      <mesh ref={haloRef} scale={2.9} position={[0, 0, -0.05]}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          depthTest={false}
          blending={THREE.AdditiveBlending}
          uniforms={{ uTime: { value: 0 } }}
          vertexShader={/* glsl */ `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={/* glsl */ `
            varying vec2 vUv;
            void main() {
              float d = clamp(length(vUv - 0.5) * 2.0, 0.0, 1.0);
              float glow = pow(1.0 - d, 3.6);
              vec3 col = mix(vec3(1.0, 0.2, 0.04), vec3(1.0, 0.5, 0.18), glow);
              gl_FragColor = vec4(col, glow * 0.5);
            }
          `}
        />
      </mesh>
    </group>
  );
}

function Accretion() {
  const emberRef = useRef<THREE.Points>(null);
  const dustRef = useRef<THREE.Points>(null);

  const { emberGeometry, dustGeometry } = useMemo(() => {
    const rand = mulberry32(4517);

    const emberCount = 1000;
    const emberPositions = new Float32Array(emberCount * 3);
    const emberColors = new Float32Array(emberCount * 3);
    const warm = new THREE.Color("#ff6a33");
    const hot = new THREE.Color("#ffd2b0");
    const dim = new THREE.Color("#8d2c12");
    for (let i = 0; i < emberCount; i++) {
      const arm = Math.floor(rand() * 3);
      const radius = 1.05 + Math.pow(rand(), 0.62) * 2.35;
      const spin = arm * ((Math.PI * 2) / 3) + radius * 1.35 + (rand() - 0.5) * 0.9;
      const spread = (rand() - 0.5) * (0.12 + radius * 0.14);
      emberPositions[i * 3] = Math.cos(spin) * radius;
      emberPositions[i * 3 + 1] = spread;
      emberPositions[i * 3 + 2] = Math.sin(spin) * radius;
      const mix = rand();
      const c = mix > 0.86 ? hot : mix > 0.45 ? warm : dim;
      emberColors[i * 3] = c.r;
      emberColors[i * 3 + 1] = c.g;
      emberColors[i * 3 + 2] = c.b;
    }
    const ember = new THREE.BufferGeometry();
    ember.setAttribute("position", new THREE.BufferAttribute(emberPositions, 3));
    ember.setAttribute("color", new THREE.BufferAttribute(emberColors, 3));

    const dustCount = 520;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const radius = 3.1 + rand() * 2.5;
      dustPositions[i * 3] = Math.sin(phi) * Math.cos(theta) * radius;
      dustPositions[i * 3 + 1] = Math.cos(phi) * radius * 0.55;
      dustPositions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * radius;
    }
    const dust = new THREE.BufferGeometry();
    dust.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));

    return { emberGeometry: ember, dustGeometry: dust };
  }, []);

  useFrame((_, delta) => {
    const step = Math.min(delta, 0.05);
    if (emberRef.current) emberRef.current.rotation.y += step * 0.075;
    if (dustRef.current) {
      dustRef.current.rotation.y -= step * 0.018;
      dustRef.current.rotation.x += step * 0.006;
    }
  });

  return (
    <group rotation={[0.4, 0, -0.2]}>
      <points ref={emberRef} geometry={emberGeometry}>
        <pointsMaterial
          size={0.021}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.88}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>
      <points ref={dustRef} geometry={dustGeometry}>
        <pointsMaterial
          size={0.014}
          sizeAttenuation
          color="#a8a5a0"
          transparent
          opacity={0.34}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

function Rig({ interaction }: { interaction: React.RefObject<VortexInteraction> }) {
  const group = useRef<THREE.Group>(null);
  const baseY = useRef(0.35);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    const groupRef = group.current;
    const controls = interaction.current;
    if (!groupRef || !controls) return;

    const step = Math.min(delta, 0.05);
    if (!controls.dragging) baseY.current += step * 0.1;

    const ease = 1 - Math.pow(0.0015, step);
    controls.currentX += (controls.targetX - controls.currentX) * ease;
    controls.currentY += (controls.targetY - controls.currentY) * ease;

    const t = state.clock.elapsedTime;
    groupRef.rotation.y = baseY.current + controls.currentY + pointer.x * 0.18;
    groupRef.rotation.x = -0.2 + controls.currentX + pointer.y * 0.11 + Math.sin(t * 0.35) * 0.025;
    groupRef.rotation.z = Math.sin(t * 0.28) * 0.03;
    const scale = 1 + Math.sin(t * 1.1) * 0.008;
    groupRef.scale.setScalar(scale);
  });

  return (
    <group ref={group} rotation={[-0.2, 0.35, 0]}>
      <Core />
      <Ring
        radius={2.6}
        tube={0.016}
        rotation={[Math.PI / 2.22, 0.15, 0]}
        speed={[0.03, 0.14, 0.01]}
        accentAngles={[0.2, 2.3, 4.4]}
        color="#46464b"
        metalness={0.78}
        roughness={0.22}
      />
      <Ring
        radius={2.1}
        tube={0.022}
        rotation={[Math.PI / 3.05, 0.9, 0.4]}
        speed={[-0.08, -0.11, 0.04]}
        accentAngles={[1.15, 3.9]}
        color="#35353a"
      />
      <Ring
        radius={1.62}
        tube={0.027}
        rotation={[0.32, 0.12, 1.08]}
        speed={[0.11, 0.1, -0.09]}
        accentAngles={[0.4, 2.85, 5.1]}
        color="#2c2c30"
      />
      <Ring
        radius={1.16}
        tube={0.032}
        rotation={[1.2, 0.4, 0.2]}
        speed={[0.09, -0.2, 0.07]}
        color="#26262a"
        metalness={0.7}
        roughness={0.3}
      />
      <Accretion />
    </group>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4.5, 6, 7]} intensity={3.1} color="#fff2e4" />
      <directionalLight position={[-6, -3, -4]} intensity={1.9} color="#ff5b27" />
      <directionalLight position={[-4, 5, -5]} intensity={1.2} color="#b8c4dd" />
      <pointLight position={[0, 0, 0]} intensity={22} distance={5.5} decay={2} color="#ff4d1c" />
    </>
  );
}

export function VortexScene({
  interaction,
  active = true,
  onReady,
}: {
  interaction: React.RefObject<VortexInteraction>;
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
      camera={{ position: [0, 0.1, 8.4], fov: 36, near: 0.1, far: 60 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      aria-hidden="true"
    >
      <Lights />
      <Rig interaction={interaction} />
    </Canvas>
  );
}

export default VortexScene;
