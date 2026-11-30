import { useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars, OrbitControls, Line } from '@react-three/drei'

type DataFlowProps = {
  start: [number, number, number]
  end: [number, number, number]
  offset: number
}

function DataFlow({ start, end, offset }: DataFlowProps) {
  const particleRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!particleRef.current) return

    const progress = (state.clock.elapsedTime * 0.25 + offset) % 1

    particleRef.current.position.set(
      start[0] + (end[0] - start[0]) * progress,
      start[1] + (end[1] - start[1]) * progress,
      start[2] + (end[2] - start[2]) * progress,
    )
  })

  return (
    <>
      {/* Ligne de connexion */}
      <Line
        points={[start, end]}
        color="#22d3ee"
        transparent
        opacity={0.35}
        lineWidth={1}
      />

      {/* Particule représentant les données */}
      <mesh ref={particleRef}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial
          color="#67e8f9"
          toneMapped={false}
        />
      </mesh>
    </>
  )
}
function DigitalCore() {
  const coreRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.15
      coreRef.current.rotation.x += delta * 0.04
    }
  })

  return (
    <group ref={coreRef}>

      {/* Sphère centrale */}
      <mesh>
        <icosahedronGeometry args={[1.25, 4]} />
        <meshStandardMaterial
          color="#087fba"
          emissive="#0066aa"
          emissiveIntensity={0.8}
          metalness={0.8}
          roughness={0.25}
          wireframe
        />
      </mesh>
      {/* Réseau de connexions et flux de données */}
<DataFlow
  start={[1.8, 0.3, 0]}
  end={[-1.5, 0.9, 0.4]}
  offset={0}
/>

<DataFlow
  start={[-1.5, 0.9, 0.4]}
  end={[0.5, -1.8, 0.3]}
  offset={0.3}
/>

<DataFlow
  start={[0.5, -1.8, 0.3]}
  end={[-0.8, -0.5, 1.6]}
  offset={0.6}
/>

<DataFlow
  start={[-0.8, -0.5, 1.6]}
  end={[0.8, 1.5, -0.8]}
  offset={0.2}
/>

<DataFlow
  start={[0.8, 1.5, -0.8]}
  end={[1.8, 0.3, 0]}
  offset={0.8}
/>
      {/* Noyau lumineux */}
      <mesh>
        <icosahedronGeometry args={[0.85, 2]} />
        <meshStandardMaterial
          color="#071b38"
          emissive="#087bca"
          emissiveIntensity={1.5}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Anneau orbital horizontal */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.8, 0.008, 16, 120]} />
        <meshBasicMaterial color="#22d3ee" />
      </mesh>

      {/* Anneau orbital incliné */}
      <mesh rotation={[0.8, 0.5, 0.3]}>
        <torusGeometry args={[2.1, 0.006, 16, 120]} />
        <meshBasicMaterial color="#3b82f6" />
      </mesh>

      {/* Troisième anneau */}
      <mesh rotation={[1.1, 0.2, 0.8]}>
        <torusGeometry args={[1.55, 0.005, 16, 120]} />
        <meshBasicMaterial color="#a78bfa" />
      </mesh>

      {/* Nœuds lumineux */}
      {[
        [1.8, 0.3, 0],
        [-1.5, 0.9, 0.4],
        [0.5, -1.8, 0.3],
        [-0.8, -0.5, 1.6],
        [0.8, 1.5, -0.8],
      ].map((position, index) => (
        <mesh key={index} position={position as [number, number, number]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial
            color={index % 2 === 0 ? '#22d3ee' : '#818cf8'}
          />
        </mesh>
      ))}

    </group>
  )
}

function DigitalScene() {
  return (
    <>
      <ambientLight intensity={0.6} />

      <pointLight
        position={[3, 3, 3]}
        intensity={30}
        color="#22d3ee"
      />

      <pointLight
        position={[-3, -2, -3]}
        intensity={20}
        color="#6366f1"
      />

      <Stars
        radius={60}
        depth={40}
        count={1200}
        factor={3}
        saturation={0}
        fade
        speed={0.5}
      />

      <Float
        speed={1.5}
        rotationIntensity={0.3}
        floatIntensity={0.5}
      >
        <DigitalCore />
      </Float>
    </>
  )
}

export default function DigitalUniverse() {
  return (
    <div className="h-[350px] w-full cursor-grab active:cursor-grabbing sm:h-[450px] lg:h-[520px]">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <DigitalScene />

        {/* Interactive camera controls */}
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          enablePan={false}
          enableZoom={false}
          rotateSpeed={0.7}
          autoRotate
          autoRotateSpeed={0.5}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={(Math.PI * 2) / 3}
        />
      </Canvas>
    </div>
  )
}