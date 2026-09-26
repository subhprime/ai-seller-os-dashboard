"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, useTexture } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

type Feature = {
  title: string;
  subtitle: string;
  description: string;
  value: string;
  color: "cyan" | "green" | "purple";
  side: "left" | "right";
  row: 0 | 1 | 2;
};

const FEATURES: Feature[] = [
  {
    title: "AI Listing",
    subtitle: "Listing Creator",
    description: "Create product listings with AI.",
    value: "$18.9K",
    color: "cyan",
    side: "left",
    row: 0,
  },
  {
    title: "SEO Optimizer",
    subtitle: "Search Growth",
    description: "Improve keywords and visibility.",
    value: "$23.5K",
    color: "green",
    side: "left",
    row: 1,
  },
  {
    title: "Inventory AI",
    subtitle: "Stock Intelligence",
    description: "Predict stock before you run out.",
    value: "$7.32K",
    color: "purple",
    side: "left",
    row: 2,
  },
  {
    title: "Analytics",
    subtitle: "Seller Intelligence",
    description: "Understand revenue and growth.",
    value: "$50.93K",
    color: "cyan",
    side: "right",
    row: 0,
  },
  {
    title: "Excel Generator",
    subtitle: "Data Automation",
    description: "Create ready-to-use seller files.",
    value: "1227.33K",
    color: "green",
    side: "right",
    row: 1,
  },
  {
    title: "Return Analysis",
    subtitle: "Loss Intelligence",
    description: "Find why products are returned.",
    value: "$127.33K",
    color: "purple",
    side: "right",
    row: 2,
  },
];

function Earth() {
  const group = useRef<THREE.Group>(null);

  const texture = useTexture(
    "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg"
  );

  texture.colorSpace = THREE.SRGBColorSpace;

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.045;
    }
  });

  return (
    <group ref={group}>
      <Sphere args={[1.04, 64, 64]}>
        <meshBasicMaterial
          color="#49e8ff"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </Sphere>

      <Sphere args={[1, 96, 96]}>
        <meshStandardMaterial
          map={texture}
          roughness={0.9}
          metalness={0}
        />
      </Sphere>
    </group>
  );
}

function OrbitRings() {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  const c = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (a.current) {
      a.current.rotation.z += delta * 0.08;
    }

    if (b.current) {
      b.current.rotation.x += delta * 0.055;
    }

    if (c.current) {
      c.current.rotation.y -= delta * 0.04;
    }
  });

  return (
    <group>
      <mesh ref={a} rotation={[0.35, 0.2, -0.3]}>
        <torusGeometry args={[1.3, 0.012, 10, 180]} />
        <meshBasicMaterial
          color="#5ceeff"
          transparent
          opacity={0.92}
        />
      </mesh>

      <mesh ref={b} rotation={[-0.5, 0.35, 0.65]}>
        <torusGeometry args={[1.37, 0.01, 10, 180]} />
        <meshBasicMaterial
          color="#8c4cff"
          transparent
          opacity={0.88}
        />
      </mesh>

      <mesh ref={c} rotation={[0.1, 0.8, 1]}>
        <torusGeometry args={[1.45, 0.008, 10, 180]} />
        <meshBasicMaterial
          color="#55e8b9"
          transparent
          opacity={0.65}
        />
      </mesh>
    </group>
  );
}

function StarField() {
  const ref = useRef<THREE.Points>(null);

  const positions = new Float32Array(2200 * 3);

  for (let i = 0; i < positions.length; i += 3) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 1.65 + Math.random() * 1.7;

    positions[i] = Math.cos(angle) * radius;
    positions[i + 1] = (Math.random() - 0.5) * 2.7;
    positions[i + 2] = Math.sin(angle) * radius;
  }

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.01;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        size={0.01}
        color="#64eaff"
        transparent
        opacity={0.58}
        sizeAttenuation
      />
    </points>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />

      <directionalLight
        position={[4, 3, 5]}
        intensity={2.5}
        color="#ffffff"
      />

      <directionalLight
        position={[-4, -1, 2]}
        intensity={0.45}
        color="#385dff"
      />

      <StarField />
      <OrbitRings />
      <Earth />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
      />
    </>
  );
}

function FeatureCard({
  feature,
}: {
  feature: Feature;
}) {
  const accent =
    feature.color === "cyan"
      ? "#16dfff"
      : feature.color === "green"
        ? "#27e59b"
        : "#9b55ff";

  const border =
    feature.color === "cyan"
      ? "rgba(0,220,245,.28)"
      : feature.color === "green"
        ? "rgba(0,220,150,.28)"
        : "rgba(145,65,255,.32)";

  const icon =
    feature.color === "cyan"
      ? "✦"
      : feature.color === "green"
        ? "⌕"
        : "↶";

  return (
    <div
      className="absolute z-20 box-border w-[240px] rounded-[19px] border bg-[#031011]/95 p-4 shadow-[0_18px_45px_rgba(0,0,0,.42)] backdrop-blur-md"
      style={{
        borderColor: border,
        top: `${feature.row * 177 + 80}px`,
        [feature.side === "left" ? "left" : "right"]: "1%",
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-lg"
          style={{
            color: accent,
            borderColor: border,
            background: "rgba(0,30,31,.65)",
          }}
        >
          {icon}
        </div>

        <div className="min-w-0">
          <div className="text-[17px] font-bold leading-5 text-white">
            {feature.title}
          </div>

          <div
            className="mt-1 text-[11px] font-bold leading-4"
            style={{ color: accent }}
          >
            {feature.subtitle}
          </div>

          <div className="mt-1 text-[11px] leading-4 text-white/50">
            {feature.description}
          </div>
        </div>
      </div>

      <div className="relative mt-3 h-[47px] rounded-xl border border-white/[.05] bg-black/55 px-3 py-2">
        <div className="text-[8px] font-bold tracking-[1.5px] text-white/30">
          LIVE DATA
        </div>

        <div
          className="mt-1 text-[14px] font-bold leading-4"
          style={{ color: accent }}
        >
          {feature.value}
        </div>

        <svg
          className="absolute bottom-2 right-3 h-[19px] w-[58px]"
          viewBox="0 0 58 19"
          fill="none"
        >
          <path
            d="M2 15 L10 10 L18 13 L27 6 L35 9 L44 4 L56 1"
            stroke={accent}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export default function Hero3D() {
  return (
    <div className="relative h-[650px] w-full overflow-visible">
      <div className="absolute inset-0">
        <div
          className="absolute z-10"
          style={{
            width: 540,
            height: 540,
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <Canvas
            camera={{
              position: [0, 0, 3.75],
              fov: 38,
            }}
            dpr={[1, 2]}
            gl={{
              antialias: true,
              alpha: true,
            }}
          >
            <Scene />
          </Canvas>

          <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-[76px] w-[76px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md border border-cyan-400/20 bg-black/65 shadow-[0_0_35px_rgba(30,230,255,.18)] backdrop-blur-sm">
            <span className="text-[28px] font-black text-white drop-shadow-[0_0_12px_rgba(50,235,255,.9)]">
              AI
            </span>
          </div>
        </div>

        {FEATURES.map((feature) => (
          <FeatureCard
            key={`${feature.side}-${feature.row}-${feature.title}`}
            feature={feature}
          />
        ))}
      </div>

      <style jsx>{`
        @media (max-width: 1250px) {
          .hero-scale {
            transform: scale(0.92);
          }
        }

        @media (max-width: 1050px) {
          .hero-scale {
            transform: scale(0.78);
          }
        }

        @media (max-width: 850px) {
          .hero-inner {
            transform: scale(0.64);
            transform-origin: 50% 45%;
            width: 110%;
            left: -5%;
          }
        }
      `}</style>
    </div>
  );
}