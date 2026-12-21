/* eslint-disable react-hooks/immutability -- R3F useFrame is an imperative render loop; mutating Three.js objects and shared refs is intentional. */
"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type PulsarInteraction = {
  targetYaw: number;
  targetPitch: number;
  yaw: number;
  pitch: number;
  pointerX: number;
  pointerY: number;
  dragging: boolean;
  scroll: number;
  pulseAt: number;
};

const STAR_RADIUS = 0.72;
const BEAM_LENGTH = 3.55;
const SPIN_SPEED = 0.56;
const DIPOLE_TILT = 0.56;
const BASE_CAMERA_Z = 10.35;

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

function makeGlowTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, "rgba(243, 241, 234, 0.6)");
  gradient.addColorStop(0.16, "rgba(188, 235, 217, 0.32)");
  gradient.addColorStop(0.42, "rgba(158, 223, 197, 0.09)");
  gradient.addColorStop(1, "rgba(158, 223, 197, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

const STAR_VERT = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vViewDirW;
  varying vec3 vLocalPos;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDirW = normalize(cameraPosition - worldPos.xyz);
    vLocalPos = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const STAR_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  uniform float uBurst;
  uniform vec3 uColorA;
  uniform vec3 uColorB;

  varying vec3 vNormalW;
  varying vec3 vViewDirW;
  varying vec3 vLocalPos;

  void main() {
    vec3 n = normalize(vNormalW);
    float ndv = clamp(dot(n, normalize(vViewDirW)), 0.0, 1.0);

    // Slow hot bands across the crust suggest a magnetized surface without noise textures.
    float bandA = sin(vLocalPos.y * 9.0 + vLocalPos.x * 4.5 + uTime * 0.28);
    float bandB = sin(vLocalPos.x * 7.0 - vLocalPos.z * 5.0 - uTime * 0.2);
    float hot = smoothstep(0.1, 0.95, bandA * 0.55 + bandB * 0.45);

    vec3 base = mix(uColorB * 0.36, uColorA * 0.86, pow(ndv, 1.35));
    base = mix(base, uColorB, 0.16 + hot * 0.22);

    float fresnel = pow(1.0 - ndv, 2.8);
    vec3 col = base * (0.82 + 0.3 * ndv) + uColorB * fresnel * 0.78;
    col += mix(uColorB, uColorA, 0.55) * (uPulse * 0.34 + uBurst * 0.55);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const BEAM_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BEAM_FRAG = /* glsl */ `
  uniform float uPulse;
  uniform float uBurst;
  uniform float uOpacity;
  uniform vec3 uColorCore;
  uniform vec3 uColorEdge;

  varying vec2 vUv;

  void main() {
    // Cone UVs are 1 at the apex (star) and 0 at the outer edge.
    float along = pow(clamp(vUv.y, 0.0, 1.0), 2.6);
    float intensity = along * uOpacity * (0.6 + uPulse * 1.15 + uBurst * 1.5);
    vec3 col = mix(uColorEdge, uColorCore, along * along);
    gl_FragColor = vec4(col * intensity, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function Beam({
  direction,
  radius,
  material,
}: {
  direction: 1 | -1;
  radius: number;
  material: THREE.ShaderMaterial;
}) {
  if (direction === 1) {
    return (
      <mesh position={[0, BEAM_LENGTH / 2, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[radius, BEAM_LENGTH, 40, 1, true]} />
        <primitive object={material} attach="material" />
      </mesh>
    );
  }
  return (
    <mesh position={[0, -BEAM_LENGTH / 2, 0]}>
      <coneGeometry args={[radius, BEAM_LENGTH, 40, 1, true]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function PulsarRig({
  interaction,
  onReady,
}: {
  interaction: React.RefObject<PulsarInteraction>;
  onReady?: () => void;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);
  const magRef = useRef<THREE.Group>(null);
  const dustRef = useRef<THREE.Points>(null);
  const glowOuterRef = useRef<THREE.Sprite>(null);
  const glowInnerRef = useRef<THREE.Sprite>(null);
  const glowOuterMat = useRef<THREE.SpriteMaterial>(null);
  const glowInnerMat = useRef<THREE.SpriteMaterial>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringAMat = useRef<THREE.MeshBasicMaterial>(null);
  const ringBMat = useRef<THREE.MeshBasicMaterial>(null);
  const readyRef = useRef(false);

  const shared = useMemo(
    () => ({
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uBurst: { value: 0 },
    }),
    [],
  );

  const colors = useMemo(
    () => ({
      paper: new THREE.Color("#f3f1ea"),
      accent: new THREE.Color("#9edfc5"),
      accentBright: new THREE.Color("#c6f1e1"),
    }),
    [],
  );

  const glowTexture = useMemo(() => makeGlowTexture(), []);

  const starMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: shared.uTime,
          uPulse: shared.uPulse,
          uBurst: shared.uBurst,
          uColorA: { value: colors.paper },
          uColorB: { value: colors.accent },
        },
        vertexShader: STAR_VERT,
        fragmentShader: STAR_FRAG,
      }),
    [shared, colors],
  );

  const beamMaterials = useMemo(() => {
    const make = (opacity: number) =>
      new THREE.ShaderMaterial({
        uniforms: {
          uPulse: shared.uPulse,
          uBurst: shared.uBurst,
          uOpacity: { value: opacity },
          uColorCore: { value: colors.accentBright },
          uColorEdge: { value: colors.accent },
        },
        vertexShader: BEAM_VERT,
        fragmentShader: BEAM_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendEquation: THREE.AddEquation,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneFactor,
        blendSrcAlpha: THREE.ZeroFactor,
        blendDstAlpha: THREE.OneFactor,
        side: THREE.DoubleSide,
      });
    return {
      core: make(0.85),
      mid: make(0.3),
      sheath: make(0.1),
    };
  }, [shared, colors]);

  const fieldGroup = useMemo(() => {
    const group = new THREE.Group();
    const shells = [1.26, 1.72, 2.26, 2.9];
    const planes = 6;
    const steps = 72;
    const geometries: THREE.BufferGeometry[] = [];

    for (const L of shells) {
      const theta0 = Math.asin(Math.min(1, Math.sqrt(STAR_RADIUS / L)));
      const points: THREE.Vector3[] = [];
      for (let i = 0; i <= steps; i++) {
        const theta = theta0 + (Math.PI - 2 * theta0) * (i / steps);
        const r = L * Math.sin(theta) ** 2;
        points.push(new THREE.Vector3(r * Math.sin(theta), r * Math.cos(theta), 0));
      }
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      geometries.push(geometry);
      for (let p = 0; p < planes; p++) {
        const material = new THREE.LineBasicMaterial({
          color: colors.accent,
          transparent: true,
          opacity: p % 2 === 0 ? 0.3 : 0.16,
          blending: THREE.CustomBlending,
          blendEquation: THREE.AddEquation,
          blendSrc: THREE.SrcAlphaFactor,
          blendDst: THREE.OneFactor,
          blendSrcAlpha: THREE.ZeroFactor,
          blendDstAlpha: THREE.OneFactor,
          depthWrite: false,
        });
        const line = new THREE.Line(geometry, material);
        line.rotation.y = (p / planes) * Math.PI;
        group.add(line);
      }
    }

    group.userData.owned = { geometries };
    return group;
  }, [colors]);

  const dust = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    const rand = mulberry32(17);
    for (let i = 0; i < count; i++) {
      const r = 1.85 + Math.pow(rand(), 0.75) * 2.2;
      const angle = rand() * Math.PI * 2;
      const y = (rand() - 0.5) * 0.16 * (r / 4);
      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(angle) * r;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      color: colors.paper,
      size: 0.021,
      transparent: true,
      opacity: 0.55,
      blending: THREE.CustomBlending,
      blendEquation: THREE.AddEquation,
      blendSrc: THREE.SrcAlphaFactor,
      blendDst: THREE.OneFactor,
      blendSrcAlpha: THREE.ZeroFactor,
      blendDstAlpha: THREE.OneFactor,
      depthWrite: false,
      sizeAttenuation: true,
    });
    return new THREE.Points(geometry, material);
  }, [colors]);

  const scratch = useMemo(
    () => ({
      quat: new THREE.Quaternion(),
      magDir: new THREE.Vector3(),
      camDir: new THREE.Vector3(),
      state: { pulse: 0, burst: 0, lastPulse: -1, ringT: 2 },
    }),
    [],
  );

  useEffect(() => {
    return () => {
      starMaterial.dispose();
      beamMaterials.core.dispose();
      beamMaterials.mid.dispose();
      beamMaterials.sheath.dispose();
      glowTexture?.dispose();
      const owned = fieldGroup.userData.owned as { geometries: THREE.BufferGeometry[] };
      owned.geometries.forEach((geometry) => geometry.dispose());
      fieldGroup.children.forEach((child) => {
        const line = child as THREE.Line;
        (line.material as THREE.Material).dispose();
      });
      dust.geometry.dispose();
      (dust.material as THREE.Material).dispose();
    };
  }, [starMaterial, beamMaterials, glowTexture, fieldGroup, dust]);

  useFrame((frame, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = (shared.uTime.value += dt);

    if (!readyRef.current) {
      readyRef.current = true;
      onReady?.();
    }

    const state = scratch.state;
    const it = interaction.current;

    if (it) {
      if (it.pulseAt !== state.lastPulse) {
        if (it.pulseAt > 0) {
          state.burst = 1;
          state.ringT = 0;
        }
        state.lastPulse = it.pulseAt;
      }
      const ease = 1 - Math.exp(-dt * 5.5);
      it.yaw += (it.targetYaw + it.pointerX * 0.1 - it.yaw) * ease;
      it.pitch += (it.targetPitch + it.pointerY * 0.07 - it.pitch) * ease;
      if (rigRef.current) rigRef.current.rotation.set(it.pitch, it.yaw, 0);
    }

    if (spinRef.current) {
      spinRef.current.rotation.y += dt * (SPIN_SPEED + state.burst * 0.8);
    }
    if (dustRef.current) {
      dustRef.current.rotation.y = t * -0.055;
    }

    state.burst *= Math.exp(-dt * 2.2);

    if (magRef.current) {
      magRef.current.updateWorldMatrix(true, false);
      magRef.current.getWorldQuaternion(scratch.quat);
      scratch.magDir.set(0, 1, 0).applyQuaternion(scratch.quat).normalize();
    }
    scratch.camDir.copy(frame.camera.position).normalize();
    const align = Math.pow(Math.min(1, Math.abs(scratch.magDir.dot(scratch.camDir))), 5);
    state.pulse += (align - state.pulse) * (1 - Math.exp(-dt * 9));

    shared.uPulse.value = state.pulse;
    shared.uBurst.value = state.burst;

    if (glowOuterRef.current) {
      glowOuterRef.current.scale.setScalar(3.7 + state.pulse * 0.85 + state.burst * 0.95);
    }
    if (glowOuterMat.current) {
      glowOuterMat.current.opacity = 0.5 + state.pulse * 0.24 + state.burst * 0.28;
    }
    if (glowInnerRef.current) {
      glowInnerRef.current.scale.setScalar(1.85 + state.pulse * 0.4 + state.burst * 0.5);
    }
    if (glowInnerMat.current) {
      glowInnerMat.current.opacity = 0.55 + state.pulse * 0.22 + state.burst * 0.26;
    }

    if (state.ringT < 1.25) {
      state.ringT += dt / 1.75;
    }

    const setRing = (
      mesh: THREE.Mesh | null,
      material: THREE.MeshBasicMaterial | null,
      progress: number,
    ) => {
      if (!mesh || !material) return;
      if (progress < 0 || progress > 1) {
        mesh.visible = false;
        return;
      }
      mesh.visible = true;
      const scale = 0.78 + progress * 3.35;
      mesh.scale.setScalar(scale);
      material.opacity = Math.pow(1 - progress, 2) * 0.48;
    };
    setRing(ringARef.current, ringAMat.current, state.ringT);
    setRing(ringBRef.current, ringBMat.current, state.ringT - 0.2);

    const scroll = Math.max(0, Math.min(1, it?.scroll ?? 0));
    const camera = frame.camera;
    camera.position.z = BASE_CAMERA_Z - scroll * 1.2;
    camera.position.y = 0.2 - scroll * 0.18;
    camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={rigRef} scale={0.9}>
      {/* Bloom sprites */}
      <sprite ref={glowOuterRef} renderOrder={2}>
        <spriteMaterial
          ref={glowOuterMat}
          map={glowTexture ?? undefined}
          transparent
          opacity={0.5}
          depthWrite={false}
          depthTest={false}
          blending={THREE.CustomBlending}
          blendEquation={THREE.AddEquation}
          blendSrc={THREE.SrcAlphaFactor}
          blendDst={THREE.OneFactor}
          blendSrcAlpha={THREE.ZeroFactor}
          blendDstAlpha={THREE.OneFactor}
        />
      </sprite>
      <sprite ref={glowInnerRef} renderOrder={3}>
        <spriteMaterial
          ref={glowInnerMat}
          map={glowTexture ?? undefined}
          transparent
          opacity={0.55}
          depthWrite={false}
          depthTest={false}
          blending={THREE.CustomBlending}
          blendEquation={THREE.AddEquation}
          blendSrc={THREE.SrcAlphaFactor}
          blendDst={THREE.OneFactor}
          blendSrcAlpha={THREE.ZeroFactor}
          blendDstAlpha={THREE.OneFactor}
        />
      </sprite>

      {/* Spin axis frame */}
      <group ref={spinRef} rotation={[0.14, 0, -0.34]}>
        {/* Neutron star */}
        <mesh>
          <sphereGeometry args={[STAR_RADIUS, 64, 48]} />
          <primitive object={starMaterial} attach="material" />
        </mesh>

        {/* Equatorial orbit line + dust */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.42, 0.0045, 6, 160]} />
          <meshBasicMaterial
            color={colors.accent}
            transparent
            opacity={0.28}
            blending={THREE.CustomBlending}
            blendEquation={THREE.AddEquation}
            blendSrc={THREE.SrcAlphaFactor}
            blendDst={THREE.OneFactor}
            blendSrcAlpha={THREE.ZeroFactor}
            blendDstAlpha={THREE.OneFactor}
            depthWrite={false}
          />
        </mesh>
        <primitive ref={dustRef} object={dust} />

        {/* Misaligned magnetic dipole */}
        <group ref={magRef} rotation={[0, 0, DIPOLE_TILT]}>
          <primitive object={fieldGroup} />

          <Beam direction={1} radius={0.12} material={beamMaterials.core} />
          <Beam direction={-1} radius={0.12} material={beamMaterials.core} />
          <Beam direction={1} radius={0.27} material={beamMaterials.mid} />
          <Beam direction={-1} radius={0.27} material={beamMaterials.mid} />
          <Beam direction={1} radius={0.58} material={beamMaterials.sheath} />
          <Beam direction={-1} radius={0.58} material={beamMaterials.sheath} />

          {/* Magnetic equator wave fronts (visible on interaction pulses) */}
          <mesh ref={ringARef} rotation={[Math.PI / 2, 0, 0]} visible={false}>
            <ringGeometry args={[0.985, 1.0, 96]} />
            <meshBasicMaterial
              ref={ringAMat}
              color={colors.accentBright}
              transparent
              opacity={0}
              side={THREE.DoubleSide}
              blending={THREE.CustomBlending}
              blendEquation={THREE.AddEquation}
              blendSrc={THREE.SrcAlphaFactor}
              blendDst={THREE.OneFactor}
              blendSrcAlpha={THREE.ZeroFactor}
              blendDstAlpha={THREE.OneFactor}
              depthWrite={false}
            />
          </mesh>
          <mesh ref={ringBRef} rotation={[Math.PI / 2, 0, 0]} visible={false}>
            <ringGeometry args={[0.985, 1.0, 96]} />
            <meshBasicMaterial
              ref={ringBMat}
              color={colors.paper}
              transparent
              opacity={0}
              side={THREE.DoubleSide}
              blending={THREE.CustomBlending}
              blendEquation={THREE.AddEquation}
              blendSrc={THREE.SrcAlphaFactor}
              blendDst={THREE.OneFactor}
              blendSrcAlpha={THREE.ZeroFactor}
              blendDstAlpha={THREE.OneFactor}
              depthWrite={false}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export function PulsarScene({
  interaction,
  active = true,
  onReady,
}: {
  interaction: React.RefObject<PulsarInteraction>;
  active?: boolean;
  onReady?: () => void;
}) {
  return (
    <Canvas
      flat
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.2, BASE_CAMERA_Z], fov: 33, near: 0.1, far: 60 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      aria-hidden="true"
    >
      <PulsarRig interaction={interaction} onReady={onReady} />
    </Canvas>
  );
}

export default PulsarScene;
