"use client"

import { useRef, useState } from "react"
import { useLoader } from "@react-three/fiber"
import { TextureLoader } from "three"
import { Canvas, useFrame } from "@react-three/fiber"
import {
  OrbitControls,
  Environment,
  Float,
  Sparkles
} from "@react-three/drei"
import type * as THREE from "three"

function AnimatedSticker() {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  // For Next.js, public assets are referenced from the root. If 101.png is in public/uploads, this is correct.
  // If not visible, try '/uploads/101.png' and '/101.png'.
  const logoTexture = useLoader(TextureLoader, "/uploads/101.png")
  // Debug: log when texture loads
  if (logoTexture && logoTexture.image && logoTexture.image.src) {
    // eslint-disable-next-line no-console
    console.log('Logo texture loaded:', logoTexture.image.src)
  }

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.1
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.2 : 1}
        rotation={[-Math.PI / 2, 0, 0]} // Make top face visible to camera
      >
        <cylinderGeometry args={[2, 2, 0.1, 32]} />
        {/* Side material (index 0) */}
        <meshStandardMaterial
          attach="material-0"
          color={hovered ? "#8b5cf6" : "#a855f7"}
          metalness={0.8}
          roughness={0.2}
          emissive={hovered ? "#4c1d95" : "#000000"}
        />
        {/* Top material with logo (index 1) */}
        <meshStandardMaterial
          attach="material-1"
          map={logoTexture}
          color={!logoTexture ? 'red' : 'white'}
          metalness={0.8}
          roughness={0.2}
        />
        {/* Bottom material (index 2) */}
        <meshStandardMaterial
          attach="material-2"
          color={hovered ? "#8b5cf6" : "#a855f7"}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Sparkles around the sticker */}
      <Sparkles count={50} scale={6} size={3} speed={0.5} color="#8b5cf6" />
    </Float>
  )
}

export default function StickerModel() {
  return (
    <div className="w-full h-96 rounded-2xl overflow-hidden">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        {/* Debug: Add a grid helper to help orientation */}
        <gridHelper args={[20, 20, 'hotpink', 'gray']} />
        <Environment preset="studio" />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#8b5cf6" />
        <pointLight
          position={[-10, -10, -10]}
          intensity={0.5}
          color="#ec4899"
        />

        <AnimatedSticker />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  )
}
