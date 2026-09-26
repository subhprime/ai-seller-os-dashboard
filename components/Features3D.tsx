"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Html } from "@react-three/drei";
import {
  BarChart3,
  FileSpreadsheet,
  PackageSearch,
  RotateCcw,
  Search,
  Sparkles as SparklesIcon,
} from "lucide-react";
import { useRef } from "react";
import * as THREE from "three";

const features = [
  {
    title: "AI Listing",
    subtitle: "Listing Creator",
    description: "Create marketplace-ready product listings with AI.",
    icon: SparklesIcon,
    color: "#22d3ee",
    stat: "$18.9K",
  },
  {
    title: "SEO Optimizer",
    subtitle: "Search Growth",
    description: "Improve titles, keywords and catalog visibility.",
    icon: Search,
    color: "#34d399",
    stat: "$23.5K",
  },
  {
    title: "Inventory AI",
    subtitle: "Stock Intelligence",
    description: "Predict stock requirements before you run out.",
    icon: PackageSearch,
    color: "#8b5cf6",
    stat: "$7.32K",
  },
  {
    title: "Analytics",
    subtitle: "Seller Intelligence",
    description: "Understand revenue, orders and seller performance.",
    icon: BarChart3,
    color: "#22d3ee",
    stat: "$50.93K",
  },
  {
    title: "Excel Generator",
    subtitle: "Data Automation",
    description: "Turn seller data into ready-to-use seller files.",
    icon: FileSpreadsheet,
    color: "#34d399",
    stat: "1227.33K",
  },
  {
    title: "Return Analysis",
    subtitle: "Loss Intelligence",
    description: "Find why products are returned and reduce losses.",
    icon: RotateCcw,
    color: "#8b5cf6",
    stat: "$127.33K",
  },
];

function AICore() {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (group.current) {
      group.current.rotation.y = t * 0.18;
      group.current.rotation.x = Math.sin(t * 0.5) * 0.03;
    }

    if (core.current) {
      const scale = 1 + Math.sin(t * 2) * 0.04;
      core.current.scale.setScalar(scale);
    }

    if (ring1.current) {
      ring1.current.rotation.z = t * 0.45;
      ring1.current.rotation.x = Math.sin(t * 0.3) * 0.2;
    }

    if (ring2.current) {
      ring2.current.rotation.y = -t * 0.35;
      ring2.current.rotation.z = t * 0.2;
    }

    if (ring3.current) {
      ring3.current.rotation.x = t * 0.25;
      ring3.current.rotation.y = -t * 0.18;
    }
  });

  return (
    <group ref={group}>

      {/* BIG GLOW */}

      <mesh>
        <sphereGeometry args={[2.2, 32, 32]} />

        <meshBasicMaterial
          color="#00e5c8"
          transparent
          opacity={0.025}
          depthWrite={false}
        />
      </mesh>

      {/* SECOND GLOW */}

      <mesh>
        <sphereGeometry args={[1.65, 32, 32]} />

        <meshBasicMaterial
          color="#10b981"
          transparent
          opacity={0.055}
          depthWrite={false}
        />
      </mesh>

      {/* MAIN CORE */}

      <mesh ref={core}>
        <icosahedronGeometry args={[0.72, 4]} />

        <meshStandardMaterial
          color="#031615"
          emissive="#00d9b8"
          emissiveIntensity={4}
          metalness={0.95}
          roughness={0.1}
        />
      </mesh>

      {/* INNER ENERGY */}

      <mesh scale={0.42}>
        <sphereGeometry args={[1, 32, 32]} />

        <meshStandardMaterial
          color="#10b981"
          emissive="#00ffd5"
          emissiveIntensity={6}
          transparent
          opacity={0.5}
          depthWrite={false}
        />
      </mesh>

      {/* CYAN RING */}

      <mesh
        ref={ring1}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry
          args={[0.95, 0.012, 12, 100]}
        />

        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* GREEN RING */}

      <mesh
        ref={ring2}
        rotation={[0.8, 0.25, 0]}
      >
        <torusGeometry
          args={[1.18, 0.01, 10, 100]}
        />

        <meshBasicMaterial
          color="#34d399"
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* PURPLE RING */}

      <mesh
        ref={ring3}
        rotation={[0.25, 0.8, 0]}
      >
        <torusGeometry
          args={[1.4, 0.008, 10, 100]}
        />

        <meshBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* LABEL */}

      <Html
        position={[0, -1.7, 0]}
        center
        distanceFactor={6}
      >
        <div className="pointer-events-none whitespace-nowrap text-[9px] font-medium tracking-[0.35em] text-emerald-200/70">
          AI SELLER OS
        </div>
      </Html>

    </group>
  );
}

function CoreScene() {
  return (
    <>
      <ambientLight intensity={0.3} />

      <pointLight
        position={[0, 0, 3]}
        intensity={20}
        distance={8}
        color="#00e5c8"
      />

      <pointLight
        position={[-4, 2, 2]}
        intensity={8}
        distance={7}
        color="#22d3ee"
      />

      <pointLight
        position={[4, -2, 2]}
        intensity={8}
        distance={7}
        color="#34d399"
      />

      <Sparkles
        count={100}
        scale={[8, 6, 4]}
        size={1}
        speed={0.15}
        opacity={0.35}
        color="#8fffee"
      />

      <Float
        speed={0.8}
        rotationIntensity={0.03}
        floatIntensity={0.2}
      >
        <AICore />
      </Float>
    </>
  );
}

function Core3D() {
  return (
    <div className="relative mx-auto h-[320px] w-full max-w-[520px] sm:h-[360px]">
      <Canvas
        camera={{
          position: [0, 0, 7],
          fov: 40,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <CoreScene />
      </Canvas>
    </div>
  );
}

function MiniChart({
  color,
}: {
  color: string;
}) {
  return (
    <svg
      width="82"
      height="32"
      viewBox="0 0 82 32"
      fill="none"
    >
      <path
        d="M2 25L12 22L22 24L32 18L42 20L52 14L62 16L80 5"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle
        cx="80"
        cy="5"
        r="2.5"
        fill={color}
      />
    </svg>
  );
}

function FeatureCard({
  feature,
}: {
  feature: (typeof features)[number];
}) {
  const Icon = feature.icon;

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border bg-[#07100f]/80 p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 sm:p-5"
      style={{
        borderColor: `${feature.color}30`,
        boxShadow: `0 0 35px ${feature.color}08`,
      }}
    >
      {/* TOP LINE */}

      <div
        className="absolute left-0 right-0 top-0 h-px opacity-50"
        style={{
          background: `linear-gradient(90deg, transparent, ${feature.color}, transparent)`,
        }}
      />

      <div className="flex items-start gap-4">

        {/* ICON */}

        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border"
          style={{
            borderColor: `${feature.color}55`,
            background: `${feature.color}0d`,
          }}
        >
          <Icon
            className="h-5 w-5"
            style={{
              color: feature.color,
            }}
          />
        </div>

        {/* CONTENT */}

        <div className="min-w-0 flex-1">

          <h3 className="text-base font-semibold text-white sm:text-lg">
            {feature.title}
          </h3>

          <div
            className="mt-0.5 text-[10px] font-medium sm:text-xs"
            style={{
              color: feature.color,
            }}
          >
            {feature.subtitle}
          </div>

          <p className="mt-2 text-xs leading-5 text-white/40 sm:text-sm">
            {feature.description}
          </p>

        </div>
      </div>

      {/* DATA */}

      <div className="mt-4 flex items-center justify-between rounded-xl border border-white/[0.05] bg-black/20 px-3 py-2.5">

        <div>
          <div className="text-[9px] text-white/25">
            Live data
          </div>

          <div
            className="mt-0.5 text-base font-semibold"
            style={{
              color: feature.color,
            }}
          >
            {feature.stat}
          </div>
        </div>

        <MiniChart color={feature.color} />

      </div>
    </div>
  );
}

export default function Features3D() {
  return (
    <section
      id="ai-intelligence"
      className="relative overflow-hidden bg-black py-24 sm:py-32"
    >

      {/* GRID */}

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "70px 70px",
        }}
      />

      {/* AMBIENT GLOW */}

      <div className="pointer-events-none absolute left-1/2 top-[35%] h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-emerald-500/[0.035] blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">

        {/* HEADING */}

        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-emerald-300">
            AI Seller Intelligence
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            One AI Core.
            <br />
            <span className="text-white/40">
              Every seller workflow.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-white/35 sm:text-base">
            Connect every important part of your ecommerce
            business to one intelligent seller operating system.
          </p>

        </div>

        {/* 3D CORE */}

        <div className="relative mt-8 sm:mt-10">
          <Core3D />
        </div>

        {/* FEATURE CARDS */}

        <div className="mx-auto -mt-2 grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
            />
          ))}

        </div>

      </div>
    </section>
  );
}