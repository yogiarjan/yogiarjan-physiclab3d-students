import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Box, Text, OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';

interface BallProps {
  position: number;
  color: string;
  radius: number;
}

const CollisionSceneContent: React.FC<{ 
  m1: number; v1: number; 
  m2: number; v2: number; 
  restitution: number;
  trigger: number;
  setSimData: (s: string) => void;
}> = ({ m1, v1, m2, v2, restitution, trigger, setSimData }) => {
  // State for physics
  const [p1, setP1] = useState(-5);
  const [p2, setP2] = useState(5);
  const vel1 = useRef(0);
  const vel2 = useRef(0);
  const pos1 = useRef(-5);
  const pos2 = useRef(5);
  const isSimulating = useRef(false);

  // Reset or Start
  useEffect(() => {
    pos1.current = -5;
    pos2.current = 5;
    setP1(-5);
    setP2(5);
    vel1.current = v1;
    vel2.current = v2; // v2 is typically negative for head-on
    isSimulating.current = true;
  }, [trigger, v1, v2]);

  useFrame((_, delta) => {
    if (!isSimulating.current) return;

    // Move
    const dt = Math.min(delta, 0.05); // Cap delta for stability
    pos1.current += vel1.current * dt;
    pos2.current += vel2.current * dt;

    // Collision Detection (1D)
    // Distance between centers
    const dist = pos2.current - pos1.current;
    const radius = 0.5; // Fixed radius for visual simplicity, though mass implies size usually
    
    if (dist <= (radius * 2)) {
      // Resolve Overlap
      const overlap = (radius * 2) - dist;
      pos1.current -= overlap / 2;
      pos2.current += overlap / 2;

      // Elastic/Inelastic Collision Math
      const u1 = vel1.current;
      const u2 = vel2.current;

      const v1Final = ((m1 - restitution * m2) * u1 + (1 + restitution) * m2 * u2) / (m1 + m2);
      const v2Final = ((m2 - restitution * m1) * u2 + (1 + restitution) * m1 * u1) / (m1 + m2);

      vel1.current = v1Final;
      vel2.current = v2Final;

      setSimData(`Collision! Mass1: ${m1}kg, Mass2: ${m2}kg. Velocities after: V1=${v1Final.toFixed(2)}, V2=${v2Final.toFixed(2)}. Momentum preserved.`);
    }

    setP1(pos1.current);
    setP2(pos2.current);

    // Stop if out of bounds
    if (Math.abs(pos1.current) > 12 || Math.abs(pos2.current) > 12) {
      isSimulating.current = false;
    }
  });

  return (
    <group>
      {/* Track */}
      <Box args={[24, 0.2, 2]} position={[0, -0.6, 0]} receiveShadow>
        <meshStandardMaterial color="#334155" />
      </Box>
      <gridHelper args={[24, 24, 0xffffff, 0x444444]} position={[0, -0.49, 0]} scale={[1, 0, 0.2]} />

      {/* Ball 1 */}
      <Sphere args={[0.5, 32, 32]} position={[p1, 0, 0]} castShadow>
        <meshStandardMaterial color="#3b82f6" />
      </Sphere>
      <Text position={[p1, 1, 0]} fontSize={0.5} color="white">
        {m1}kg
      </Text>

      {/* Ball 2 */}
      <Sphere args={[0.5, 32, 32]} position={[p2, 0, 0]} castShadow>
        <meshStandardMaterial color="#ef4444" />
      </Sphere>
      <Text position={[p2, 1, 0]} fontSize={0.5} color="white">
        {m2}kg
      </Text>
    </group>
  );
};

export const CollisionScene: React.FC<{ 
  m1: number; m2: number; 
  v1: number; v2: number; 
  restitution: number;
  trigger: number;
  setSimData: (s: string) => void;
}> = (props) => {
  return (
    <Canvas shadows camera={{ position: [0, 5, 12], fov: 40 }}>
      <color attach="background" args={['#0f172a']} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
      <Environment preset="studio" />
      
      <CollisionSceneContent {...props} />

      <OrbitControls makeDefault />
    </Canvas>
  );
};
