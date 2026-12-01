import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line, OrbitControls, Stars } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import { useLanguage } from '../context/language'

type Point = [number, number, number]

const CONNECTIONS: Array<{ from: Point; to: Point; offset: number }> = [
  { from: [1.8, 0.3, 0], to: [-1.5, 0.9, 0.4], offset: 0 },
  { from: [-1.5, 0.9, 0.4], to: [0.5, -1.8, 0.3], offset: 0.3 },
  { from: [0.5, -1.8, 0.3], to: [-0.8, -0.5, 1.6], offset: 0.6 },
  { from: [-0.8, -0.5, 1.6], to: [0.8, 1.5, -0.8], offset: 0.2 },
  { from: [0.8, 1.5, -0.8], to: [1.8, 0.3, 0], offset: 0.8 },
]

const NODES: Point[] = [
  [1.8, 0.3, 0],
  [-1.5, 0.9, 0.4],
  [0.5, -1.8, 0.3],
  [-0.8, -0.5, 1.6],
  [0.8, 1.5, -0.8],
]

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      canvas.getContext('webgl2') ?? canvas.getContext('webgl'),
    )
  } catch {
    return false
  }
}

function useIsVisible(): boolean {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const update = () => setVisible(document.visibilityState !== 'hidden')
    update()
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])

  return visible
}

function DataFlow({
  from,
  to,
  offset,
  reducedMotion,
}: {
  from: Point
  to: Point
  offset: number
  reducedMotion: boolean
}) {
  const particle = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!particle.current || reducedMotion) return
    const progress = (state.clock.elapsedTime * 0.25 + offset) % 1
    particle.current.position.set(
      from[0] + (to[0] - from[0]) * progress,
      from[1] + (to[1] - from[1]) * progress,
      from[2] + (to[2] - from[2]) * progress,
    )
  })

  return (
    <>
      <Line
        points={[from, to]}
        color="#22d3ee"
        transparent
        opacity={0.3}
        lineWidth={1}
      />
      <mesh ref={particle} position={from}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshBasicMaterial color="#67e8f9" toneMapped={false} />
      </mesh>
    </>
  )
}

function DigitalCore({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!group.current || reducedMotion) return
    group.current.rotation.y += delta * 0.12
    group.current.rotation.x += delta * 0.03
  })

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.25, 2]} />
        <meshStandardMaterial
          color="#0e7490"
          emissive="#0369a1"
          emissiveIntensity={0.55}
          metalness={0.75}
          roughness={0.3}
          wireframe
        />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshStandardMaterial
          color="#071b38"
          emissive="#0e7490"
          emissiveIntensity={1}
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {CONNECTIONS.map((connection, index) => (
        <DataFlow
          key={index}
          from={connection.from}
          to={connection.to}
          offset={connection.offset}
          reducedMotion={reducedMotion}
        />
      ))}

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.8, 0.008, 8, 64]} />
        <meshBasicMaterial color="#22d3ee" />
      </mesh>
      <mesh rotation={[0.8, 0.5, 0.3]}>
        <torusGeometry args={[2.1, 0.006, 8, 64]} />
        <meshBasicMaterial color="#3b82f6" />
      </mesh>
      <mesh rotation={[1.1, 0.2, 0.8]}>
        <torusGeometry args={[1.55, 0.005, 8, 64]} />
        <meshBasicMaterial color="#a78bfa" />
      </mesh>

      {NODES.map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[0.055, 10, 10]} />
          <meshBasicMaterial
            color={index % 2 === 0 ? '#22d3ee' : '#818cf8'}
          />
        </mesh>
      ))}
    </group>
  )
}

function SceneFallback() {
  const { language } = useLanguage()

  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 400 400"
        className="h-full max-h-[420px] w-full max-w-[420px]"
        role="img"
        aria-label={
          language === 'FR'
            ? 'Visualisation statique d’un réseau numérique : un noyau central relié à cinq nœuds par des flux de données.'
            : 'Static visualization of a digital network: a central core connected to five nodes by data streams.'
        }
      >
        <defs>
          <radialGradient id="halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="170" fill="url(#halo)" />
        <g fill="none" stroke="#22d3ee" strokeOpacity="0.16">
          <ellipse cx="200" cy="200" rx="150" ry="62" />
          <ellipse
            cx="200"
            cy="200"
            rx="150"
            ry="62"
            transform="rotate(60 200 200)"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="150"
            ry="62"
            transform="rotate(120 200 200)"
          />
        </g>
        <g stroke="#22d3ee" strokeOpacity="0.3" strokeWidth="1">
          <line x1="200" y1="200" x2="92" y2="150" />
          <line x1="200" y1="200" x2="290" y2="112" />
          <line x1="200" y1="200" x2="118" y2="308" />
          <line x1="200" y1="200" x2="312" y2="268" />
          <line x1="200" y1="200" x2="200" y2="72" />
        </g>
        <circle cx="200" cy="200" r="48" fill="#08122a" stroke="#22d3ee" strokeOpacity="0.6" />
        <circle cx="200" cy="200" r="22" fill="#0e7490" fillOpacity="0.5" />
        {[
          [92, 150],
          [290, 112],
          [118, 308],
          [312, 268],
          [200, 72],
        ].map(([cx, cy], index) => (
          <circle
            key={index}
            cx={cx}
            cy={cy}
            r="4"
            fill={index % 2 === 0 ? '#22d3ee' : '#818cf8'}
          />
        ))}
      </svg>
    </div>
  )
}

export default function DigitalUniverse() {
  const reducedMotion = useReducedMotion() ?? false
  const isVisible = useIsVisible()
  const [webGLAvailable] = useState(supportsWebGL)
  const [ready, setReady] = useState(false)
  const [starCount] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 350 : 750,
  )

  return (
    <div className="relative h-[320px] w-full sm:h-[420px] lg:h-[520px]">
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          ready ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden={ready}
      >
        <SceneFallback />
      </div>

      {webGLAvailable && (
        <Canvas
          camera={{ position: [0, 0, 7], fov: 45 }}
          dpr={[1, 1.5]}
          frameloop={isVisible ? 'always' : 'never'}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={() => setReady(true)}
          className="cursor-grab active:cursor-grabbing"
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[3, 3, 3]} intensity={22} color="#22d3ee" />
          <pointLight position={[-3, -2, -3]} intensity={14} color="#6366f1" />
          <Stars
            radius={60}
            depth={40}
            count={starCount}
            factor={3}
            saturation={0}
            fade
            speed={reducedMotion ? 0 : 0.4}
          />
          {reducedMotion ? (
            <DigitalCore reducedMotion />
          ) : (
            <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
              <DigitalCore reducedMotion={false} />
            </Float>
          )}
          <OrbitControls
            enableDamping={!reducedMotion}
            dampingFactor={0.05}
            enablePan={false}
            enableZoom={false}
            rotateSpeed={0.6}
            autoRotate={!reducedMotion}
            autoRotateSpeed={0.4}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={(Math.PI * 2) / 3}
          />
        </Canvas>
      )}
    </div>
  )
}
