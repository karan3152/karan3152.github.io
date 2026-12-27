"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Outlines, useTexture } from "@react-three/drei";
import * as THREE from "three";

function Face3DAvatar() {
  const groupRef = useRef<THREE.Group>(null);
  const faceTexture = useTexture("/karan-profile.jpg");

  useFrame((state) => {
    if (!groupRef.current) return;
    const targetX = (state.pointer.x * Math.PI) / 6;
    const targetY = (state.pointer.y * Math.PI) / 8;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetX,
      0.08
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -targetY,
      0.08
    );
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.6}>
        {/* 3D Head Base */}
        <mesh position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[1.45, 1.55, 1.35]} />
          <meshToonMaterial color="#F3C6A5" />
          <Outlines thickness={0.055} color="#1E1E24" />
        </mesh>

        {/* Real Face Texture Mapped onto Front of 3D Head */}
        <mesh position={[0, 0.45, 0.685]}>
          <planeGeometry args={[1.28, 1.38]} />
          <meshBasicMaterial map={faceTexture} />
        </mesh>

        {/* 3D Cartoon Hair (Top & Back) */}
        <mesh position={[0, 1.25, -0.05]}>
          <boxGeometry args={[1.55, 0.38, 1.45]} />
          <meshToonMaterial color="#1E1E24" />
          <Outlines thickness={0.04} color="#1E1E24" />
        </mesh>
        <mesh position={[0, 0.55, -0.68]}>
          <boxGeometry args={[1.48, 1.35, 0.2]} />
          <meshToonMaterial color="#1E1E24" />
        </mesh>

        {/* 3D Ears */}
        <mesh position={[-0.78, 0.45, 0]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshToonMaterial color="#F3C6A5" />
          <Outlines thickness={0.04} color="#1E1E24" />
        </mesh>
        <mesh position={[0.78, 0.45, 0]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshToonMaterial color="#F3C6A5" />
          <Outlines thickness={0.04} color="#1E1E24" />
        </mesh>

        {/* 3D Neck */}
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.26, 0.3, 0.35, 16]} />
          <meshToonMaterial color="#E5B28E" />
          <Outlines thickness={0.04} color="#1E1E24" />
        </mesh>

        {/* 3D Stylized Hoodie / Shoulders */}
        <mesh position={[0, -1.05, 0]}>
          <cylinderGeometry args={[0.72, 1.05, 0.95, 24]} />
          <meshToonMaterial color="#3B82F6" />
          <Outlines thickness={0.055} color="#1E1E24" />
        </mesh>

        {/* Hoodie Collar / Accent */}
        <mesh position={[0, -0.62, 0.12]} rotation={[0.2, 0, 0]}>
          <torusGeometry args={[0.42, 0.12, 12, 24]} />
          <meshToonMaterial color="#FF6B4A" />
          <Outlines thickness={0.04} color="#1E1E24" />
        </mesh>
      </Float>

      {/* Floating 3D Sketch Doodles */}
      <Float speed={3} rotationIntensity={1.2} floatIntensity={1.0}>
        <mesh position={[-1.85, 1.15, -0.4]}>
          <torusGeometry args={[0.26, 0.09, 12, 24]} />
          <meshToonMaterial color="#FACC15" />
          <Outlines thickness={0.04} color="#1E1E24" />
        </mesh>
      </Float>

      <Float speed={2.5} rotationIntensity={1.3} floatIntensity={0.9}>
        <mesh position={[1.9, -0.55, -0.3]}>
          <icosahedronGeometry args={[0.3, 0]} />
          <meshToonMaterial color="#4ADE80" />
          <Outlines thickness={0.04} color="#1E1E24" />
        </mesh>
      </Float>

      <Float speed={2.2} rotationIntensity={0.9} floatIntensity={1.1}>
        <mesh position={[1.65, 1.35, -0.5]}>
          <coneGeometry args={[0.24, 0.48, 16]} />
          <meshToonMaterial color="#FF6B4A" />
          <Outlines thickness={0.04} color="#1E1E24" />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroToonScene() {
  return (
    <div className="w-full h-[360px] sm:h-[430px] lg:h-[480px] relative cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0.05, 4.9], fov: 42 }}>
        <ambientLight intensity={1.0} />
        <directionalLight position={[4, 6, 5]} intensity={1.2} />
        <directionalLight position={[-4, -2, -3]} intensity={0.4} />
        <Face3DAvatar />
      </Canvas>
      <div className="absolute bottom-2 right-4 font-hand text-sm text-[#1E1E24]/70 pointer-events-none select-none">
        * move cursor to interact *
      </div>
    </div>
  );
}
