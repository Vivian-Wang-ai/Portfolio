import { useRef, useState, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'
import * as THREE from 'three'

function Building({ position, height, color, name, onHover, hovered }: { position: [number, number, number]; height: number; color: string; name: string; onHover: (name: string | null) => void; hovered: string | null }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const isHovered = hovered === name

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const scale = 1 + (isHovered ? 0.05 : 0) + Math.sin(clock.getElapsedTime() * 1.5 + position[0]) * 0.01
      meshRef.current.scale.setScalar(scale)
    }
  })

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerOver={() => onHover(name)}
      onPointerOut={() => onHover(null)}
    >
      <boxGeometry args={[1.2, height, 1.2]} />
      <meshStandardMaterial color={color} emissive={isHovered ? color : '#000000'} emissiveIntensity={isHovered ? 0.4 : 0.1} transparent opacity={0.9} />
      {isHovered && (
        <Html distanceFactor={10}>
          <div className="glass-panel pointer-events-none -translate-x-1/2 -translate-y-full rounded-md px-3 py-2 text-xs text-white">
            <div className="font-bold text-[var(--accent-cyan)]">{name}</div>
            <div className="text-[var(--text-secondary)]">建筑高度: {height * 10}m</div>
          </div>
        </Html>
      )}
    </mesh>
  )
}

function Road({ start, end }: { start: [number, number, number]; end: [number, number, number] }) {
  const points = useMemo(() => [new THREE.Vector3(...start), new THREE.Vector3(...end)], [start, end])
  return (
    <line>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={points.length} array={new Float32Array(points.flatMap((p) => [p.x, p.y, p.z]))} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial color="#2b7bff" transparent opacity={0.5} linewidth={2} />
    </line>
  )
}

function Marker({ position, label }: { position: [number, number, number]; label: string }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 2) * 0.15
    }
  })

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.18, 16, 16]} />
      <meshBasicMaterial color="#ff9f2e" />
      <Html distanceFactor={12}>
        <div className="float-marker pointer-events-none -translate-x-1/2 rounded-full bg-[var(--accent-orange)] px-2 py-0.5 text-[10px] font-bold text-[#030816]">
          {label}
        </div>
      </Html>
    </mesh>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
      <planeGeometry args={[18, 14]} />
      <meshStandardMaterial color="#061228" transparent opacity={0.8} />
    </mesh>
  )
}

function Scene() {
  const [hovered, setHovered] = useState<string | null>(null)

  const buildings = [
    { position: [-3, 1.2, -2] as [number, number, number], height: 2.4, color: '#00f2ff', name: '研发楼 A' },
    { position: [-1, 1.5, -2.5] as [number, number, number], height: 3.0, color: '#2b7bff', name: '研发楼 B' },
    { position: [1.5, 1.0, -2] as [number, number, number], height: 2.0, color: '#00e396', name: '中试车间' },
    { position: [3.5, 0.9, -1] as [number, number, number], height: 1.8, color: '#ff9f2e', name: '办公中心' },
    { position: [-2.5, 0.7, 1.5] as [number, number, number], height: 1.4, color: '#775dd0', name: '仓储物流' },
    { position: [0.5, 0.8, 2] as [number, number, number], height: 1.6, color: '#ff4560', name: '人才公寓' },
    { position: [2.8, 0.6, 2.2] as [number, number, number], height: 1.2, color: '#00f2ff', name: '会议中心' },
  ]

  const roads = [
    { start: [-5, 0.01, -3] as [number, number, number], end: [5, 0.01, -3] as [number, number, number] },
    { start: [-5, 0.01, 0] as [number, number, number], end: [5, 0.01, 0] as [number, number, number] },
    { start: [-5, 0.01, 3] as [number, number, number], end: [5, 0.01, 3] as [number, number, number] },
    { start: [-2, 0.01, -5] as [number, number, number], end: [-2, 0.01, 5] as [number, number, number] },
    { start: [2, 0.01, -5] as [number, number, number], end: [2, 0.01, 5] as [number, number, number] },
  ]

  const markers = [
    { position: [-3, 2.6, -2] as [number, number, number], label: '主入口' },
    { position: [3.5, 2.0, -1] as [number, number, number], label: '安防' },
    { position: [0.5, 2.0, 2] as [number, number, number], label: '消防' },
  ]

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} />
      <pointLight position={[0, 8, 0]} intensity={0.5} color="#00f2ff" />
      <Ground />
      {roads.map((road, idx) => (
        <Road key={idx} start={road.start} end={road.end} />
      ))}
      {buildings.map((b) => (
        <Building key={b.name} {...b} onHover={setHovered} hovered={hovered} />
      ))}
      {markers.map((m, idx) => (
        <Marker key={idx} position={m.position} label={m.label} />
      ))}
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 2.2} />
    </>
  )
}

export default function ParkScene() {
  return (
    <div className="h-full w-full overflow-hidden rounded-lg">
      <Canvas camera={{ position: [8, 8, 10], fov: 45 }} style={{ background: 'transparent' }}>
        <Scene />
      </Canvas>
    </div>
  )
}
