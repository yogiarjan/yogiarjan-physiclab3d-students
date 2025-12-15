import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Trail, Stars, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const Planet: React.FC<{ 
  radius: number; 
  distance: number; 
  speed: number; 
  color: string; 
  setSimData: (s: string) => void;
}> = ({ radius, distance, speed, color, setSimData }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime() * speed;
      const x = Math.cos(t) * distance;
      const z = Math.sin(t) * distance;
      meshRef.current.position.set(x, 0, z);
      meshRef.current.rotation.y += 0.01;
      
      if (Math.floor(clock.getElapsedTime()) % 5 === 0) {
        setSimData(`Orbit Radius: ${distance} units, Orbital Speed Factor: ${speed}. The planet follows an elliptical path around the star.`);
      }
    }
  });

  return (
    <group>
        <Trail width={2} color={color} length={20} decay={1}>
            <Sphere ref={meshRef} args={[radius, 32, 32]}>
                <meshStandardMaterial color={color} roughness={0.7} />
            </Sphere>
        </Trail>
    </group>
  );
};

export const OrbitScene: React.FC<{ speedMultiplier: number, setSimData: (s: string) => void }> = ({ speedMultiplier, setSimData }) => {
  return (
    <Canvas camera={{ position: [0, 20, 25], fov: 45 }}>
      <color attach="background" args={['#000000']} />
      <ambientLight intensity={0.1} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#fbbf24" distance={50} decay={2} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      {/* Sun */}
      <Sphere args={[2, 32, 32]} position={[0, 0, 0]}>
        <meshBasicMaterial color="#fbbf24" />
      </Sphere>
      <pointLight position={[0, 0, 0]} intensity={1.5} />

      {/* Planets */}
      <Planet radius={0.4} distance={6} speed={0.8 * speedMultiplier} color="#38bdf8" setSimData={setSimData} />
      <Planet radius={0.6} distance={10} speed={0.5 * speedMultiplier} color="#f472b6" setSimData={setSimData} />
      <Planet radius={0.8} distance={15} speed={0.3 * speedMultiplier} color="#4ade80" setSimData={setSimData} />

      <OrbitControls enablePan={false} />
    </Canvas>
  );
};
