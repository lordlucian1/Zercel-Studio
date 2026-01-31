'use client'
import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshWobbleMaterial, OrbitControls } from '@react-three/drei'

function LowPolySphere(){
  const ref = useRef<any>()
  useFrame((state, delta) => {
    if(ref.current) ref.current.rotation.y += delta * 0.2
  })
  return (
    <mesh ref={ref} scale={[1.2,1.2,1.2]}>
      <icosahedronGeometry args={[1.0, 1]} />
      <MeshWobbleMaterial envMapIntensity={0.2} factor={3} color="#4dd0e1" />
    </mesh>
  )
}

export default function HeroScene(){
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.6} />
      <LowPolySphere />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} />
    </Canvas>
  )
}
