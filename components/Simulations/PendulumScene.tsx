import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Cylinder, Box, OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';

const Pendulum: React.FC<{ length: number; gravity: number; setSimData: (s: string) => void }> = ({ length, gravity, setSimData }) => {
  const groupRef = useRef<THREE.Group>(null);
  const lineRef = useRef<THREE.Mesh>(null);
  const startAngle = Math.PI / 4; // Start at 45 degrees

  useFrame(({ clock }) => {
    if (groupRef.current) {
      // Simple Harmonic Motion approximation for small angles (theta = theta0 * cos(sqrt(g/L)*t))
      // For larger angles, this is an approximation but visually sufficient for a school demo
      const omega = Math.sqrt(gravity / length);
      const t = clock.getElapsedTime();
      const angle = startAngle * Math.cos(omega * t);
      
      groupRef.current.rotation.z = angle;

      if (Math.floor(t) % 3 === 0) {
         setSimData(`String Length: ${length}m, Gravity: ${gravity}m/s². Period T ≈ ${(2 * Math.PI * Math.sqrt(length/gravity)).toFixed(2)}s.`);
      }
    }
  });

  return (
    <group position={[0, 5, 0]}>
      {/* Pivot Point */}
      <Box args={[2, 0.2, 0.5]} position={[0, 0, 0]}>
         <meshStandardMaterial color="#64748b" />
      </Box>

      {/* Swinging Arm Group */}
      <group ref={groupRef}>
        {/* String (Visualized as a thin cylinder) */}
        <mesh position={[0, -length / 2, 0]}>
            <cylinderGeometry args={[0.05, 0.05, length]} />
            <meshStandardMaterial color="#94a3b8" />
        </mesh>
        {/* Bob */}
        <Sphere args={[0.5, 32, 32]} position={[0, -length, 0]}>
            <meshStandardMaterial color="#ef4444" metalness={0.5} roughness={0.2} />
        </Sphere>
      </group>
    </group>
  );
};

export const PendulumScene: React.FC<{ length: number; gravity: number; setSimData: (s: string) => void }> = ({ length, gravity, setSimData }) => {
  return (
    <Canvas shadows camera={{ position: [0, 5, 15], fov: 50 }}>
      <color attach="background" args={['#0f172a']} />
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} castShadow intensity={1} />
      <Environment preset="warehouse" />

      <Pendulum length={length} gravity={gravity} setSimData={setSimData} />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -5, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      
      <OrbitControls makeDefault />
    </Canvas>
  );
};
