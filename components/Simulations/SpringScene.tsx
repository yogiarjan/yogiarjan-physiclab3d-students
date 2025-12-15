import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Sphere, OrbitControls, Environment, Text } from '@react-three/drei';
import * as THREE from 'three';

const SpringMass: React.FC<{ 
  mass: number; 
  k: number; 
  damping: number; 
  setSimData: (s: string) => void; 
}> = ({ mass, k, damping, setSimData }) => {
  const [position, setPosition] = useState(0);
  const velocity = useRef(0);
  const posRef = useRef(-2); // Initial displacement
  
  // Spring geometry helper
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 50; i++) {
      pts.push(new THREE.Vector3(Math.sin(i * 0.5), -i * 0.1, Math.cos(i * 0.5)));
    }
    return pts;
  }, []);

  useFrame((_, delta) => {
    // F = -kx - cv
    const force = -k * posRef.current - damping * velocity.current;
    const acceleration = force / mass;
    
    velocity.current += acceleration * delta;
    posRef.current += velocity.current * delta;

    setPosition(posRef.current);

    if (Math.random() < 0.05) {
      setSimData(`Mass: ${mass}kg, Spring Constant (k): ${k}N/m. Current Displacement: ${posRef.current.toFixed(2)}m, Velocity: ${velocity.current.toFixed(2)}m/s. Physics: F = -kx`);
    }
  });

  // Create a dynamic tube for the spring scaling based on position
  const springHeight = 4 + position; // Base length + stretch
  const coils = 8;
  const radius = 0.3;
  const curve = useMemo(() => {
    const curvePoints = [];
    for (let i = 0; i <= 50; i++) {
      const t = i / 50;
      const angle = t * Math.PI * 2 * coils;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = -t * springHeight; // Stretch downwards
      curvePoints.push(new THREE.Vector3(x, y + 4, z)); // +4 to start from top support
    }
    return new THREE.CatmullRomCurve3(curvePoints);
  }, [springHeight]);

  return (
    <group>
      {/* Support */}
      <Box position={[0, 4.2, 0]} args={[2, 0.4, 2]}>
        <meshStandardMaterial color="#475569" />
      </Box>

      {/* Spring */}
      <mesh>
        <tubeGeometry args={[curve, 64, 0.05, 8, false]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.8} />
      </mesh>

      {/* Mass */}
      <Box position={[0, 4 - springHeight, 0]} args={[1, 1, 1]}>
        <meshStandardMaterial color="#ef4444" />
      </Box>
    </group>
  );
};

export const SpringScene: React.FC<{ mass: number; k: number; damping: number; setSimData: (s: string) => void }> = ({ mass, k, damping, setSimData }) => {
  return (
    <Canvas shadows camera={{ position: [0, 2, 12], fov: 50 }}>
      <color attach="background" args={['#0f172a']} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} castShadow />
      <Environment preset="city" />
      
      <SpringMass mass={mass} k={k} damping={damping} setSimData={setSimData} />

      <OrbitControls makeDefault />
    </Canvas>
  );
};
