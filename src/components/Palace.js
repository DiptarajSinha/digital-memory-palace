"use client"
import { Canvas } from '@react-three/fiber'
import { Float, MeshDistortMaterial, PerspectiveCamera, ContactShadows, OrbitControls } from '@react-three/drei'
import { useState } from 'react'

function MemoryNode({ position, color, title, onSelect }) {
  const [hovered, setHover] = useState(false)
  
  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh 
        position={position}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
        onClick={() => onSelect(title)}
        castShadow
      >
        <boxGeometry args={[1, 1, 1]} />
        <MeshDistortMaterial 
          color={hovered ? "#ff0000" : color} 
          speed={3} 
          distort={0.3} 
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </Float>
  )
}

export default function Palace({ setSelectedMemory }) {
  return (
    <div className="h-[50vh] md:h-[70vh] w-full rounded-3xl overflow-hidden bg-gradient-to-b from-black to-[#141414] shadow-2xl border border-white/5">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={50} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
        
        <MemoryNode position={[-3, 0, 0]} color="#E50914" title="2024 Travel Photos" onSelect={setSelectedMemory} />
        <MemoryNode position={[0, 1, -2]} color="#ffffff" title="Secret Project X" onSelect={setSelectedMemory} />
        <MemoryNode position={[3, 0, 0]} color="#E50914" title="Business Ideas" onSelect={setSelectedMemory} />

        <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={20} blur={2.4} far={4.5} />
        <OrbitControls enableZoom={false} makeDefault />
      </Canvas>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/40 text-xs tracking-widest uppercase pointer-events-none">
        Drag to Explore • Click to Open
      </div>
    </div>
  )
}