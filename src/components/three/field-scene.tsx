/* eslint-disable react-hooks/immutability -- R3F useFrame is an imperative render loop; mutating Three.js objects and the shared interaction ref is intentional. */
"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import { sectors } from "@/content/sectors";

export type FieldInteraction = {
  targetX: number;
  targetY: number;
  currentX: number;
  currentY: number;
  dragging: boolean;
};

const nodePositions = sectors.map((sector) => {
  const theta = (sector.angle / 180) * Math.PI;
  const radius = 2.15 + (sector.radius - 0.8) * 2.7;
  return new THREE.Vector3(
    Math.cos(theta) * radius,
    sector.depth * 1.55 + Math.sin(theta * 2) * 0.2,
    Math.sin(theta) * radius * 0.62,
  );
});

function GlowDisc({ scale = 1, opacity = 0.5 }: { scale?: number; opacity?: number }) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uOpacity: { value: opacity } },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uOpacity;
          varying vec2 vUv;
          void main() {
            float d = clamp(length(vUv - 0.5) * 2.0, 0.0, 1.0);
            float glow = pow(max(0.0, 1.0 - d), 3.2);
            vec3 col = mix(vec3(1.0, 0.22, 0.05), vec3(1.0, 0.55, 0.26), glow);
            gl_FragColor = vec4(col, glow * uOpacity);
          }
        `,
      }),
    [opacity],
  );

  return (
    <mesh scale={scale} position={[0, 0, -0.1]}>
      <planeGeometry args={[1, 1]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function FieldNode({
  position,
  active,
  index,
}: {
  position: THREE.Vector3;
  active: boolean;
  index: number;
}) {
  const group = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      const target = active ? 1.5 : 1;
      const current = group.current.scale.x;
      const next = current + (target - current) * 0.1;
      group.current.scale.setScalar(next);
    }
    if (halo.current) {
      const s = active ? 2.6 + Math.sin(t * 3 + index) * 0.35 : 1.4;
      halo.current.scale.setScalar(s);
      const mat = halo.current.material as THREE.MeshBasicMaterial;
      mat.opacity = active ? 0.55 + Math.sin(t * 3 + index) * 0.15 : 0.14;
    }
  });

  return (
    <group position={position}>
      <group ref={group}>
        <mesh>
          <sphereGeometry args={[0.1, 20, 20]} />
          <meshStandardMaterial
            color={active ? "#ffb38e" : "#7e7c77"}
            emissive={active ? "#ff4d1c" : "#2c2b29"}
            emissiveIntensity={active ? 3 : 0.2}
            roughness={0.3}
            metalness={0.2}
            toneMapped={false}
          />
        </mesh>
      </group>
      <mesh ref={halo}>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshBasicMaterial
          color="#ff5a24"
          transparent
          opacity={0.15}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function OrbitRing({
  radius,
  rotation,
  speed,
  opacity = 0.6,
}: {
  radius: number;
  rotation: [number, number, number];
  speed: number;
  opacity?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += Math.min(delta, 0.05) * speed;
  });
  return (
    <mesh ref={ref} rotation={rotation}>
      <torusGeometry args={[radius, 0.006, 6, 160]} />
      <meshBasicMaterial color="#4a4a50" transparent opacity={opacity} />
    </mesh>
  );
}

function FieldRig({
  highlight,
  interaction,
}: {
  highlight: number;
  interaction: React.RefObject<FieldInteraction>;
}) {
  const group = useRef<THREE.Group>(null);
  const baseY = useRef(0.2);
  const { pointer } = useThree();

  const spokesGeometry = useMemo(() => {
    const positions: number[] = [];
    nodePositions.forEach((node) => {
      positions.push(0, 0, 0, node.x, node.y, node.z);
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geometry;
  }, []);

  const activeGeometry = useMemo(() => {
    const node = nodePositions[highlight] ?? nodePositions[0];
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute([0, 0, 0, node.x, node.y, node.z], 3),
    );
    return geometry;
  }, [highlight]);

  useFrame((state, delta) => {
    const groupRef = group.current;
    const controls = interaction.current;
    if (!groupRef || !controls) return;
    const step = Math.min(delta, 0.05);
    if (!controls.dragging) baseY.current += step * 0.075;
    const ease = 1 - Math.pow(0.002, step);
    controls.currentX += (controls.targetX - controls.currentX) * ease;
    controls.currentY += (controls.targetY - controls.currentY) * ease;
    const t = state.clock.elapsedTime;
    groupRef.rotation.y = baseY.current + controls.currentY + pointer.x * 0.22;
    groupRef.rotation.x = 0.08 + controls.currentX + pointer.y * 0.14 + Math.sin(t * 0.3) * 0.02;
  });

  return (
    <group ref={group}>
      <GlowDisc scale={5.4} opacity={0.42} />

      <OrbitRing radius={2.6} rotation={[Math.PI / 2.15, 0, 0.2]} speed={0.04} opacity={0.5} />
      <OrbitRing radius={2.15} rotation={[Math.PI / 2.8, 0.7, 0.2]} speed={-0.06} opacity={0.38} />
      <OrbitRing radius={1.5} rotation={[0.85, 0.2, 0.4]} speed={0.08} opacity={0.3} />

      <lineSegments geometry={spokesGeometry}>
        <lineBasicMaterial color="#6a6863" transparent opacity={0.28} />
      </lineSegments>

      <lineSegments key={highlight} geometry={activeGeometry}>
        <lineBasicMaterial
          color="#ff5a24"
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </lineSegments>

      <group>
        <mesh>
          <icosahedronGeometry args={[0.36, 1]} />
          <meshBasicMaterial
            color="#ff5a24"
            wireframe
            transparent
            opacity={0.9}
            toneMapped={false}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.18, 1]} />
          <meshStandardMaterial
            color="#1a1512"
            emissive="#ff4d1c"
            emissiveIntensity={2.2}
            roughness={0.4}
            metalness={0.4}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#ffd9c2" toneMapped={false} />
        </mesh>
      </group>

      {nodePositions.map((position, index) => (
        <FieldNode
          key={sectors[index].id}
          position={position}
          index={index}
          active={index === highlight}
        />
      ))}
    </group>
  );
}

function FieldLights() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 6]} intensity={2.4} color="#fff1e2" />
      <directionalLight position={[-5, -2, -3]} intensity={1.1} color="#ff5a24" />
      <pointLight position={[0, 0, 0]} intensity={8} distance={4} color="#ff4d1c" />
    </>
  );
}

export function FieldScene({
  highlight,
  interaction,
  active = true,
  onReady,
}: {
  highlight: number;
  interaction: React.RefObject<FieldInteraction>;
  active?: boolean;
  onReady?: () => void;
}) {
  useEffect(() => {
    onReady?.();
  }, [onReady]);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.15, 8.4], fov: 34, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      aria-hidden="true"
    >
      <FieldLights />
      <FieldRig highlight={highlight} interaction={interaction} />
    </Canvas>
  );
}

export default FieldScene;
