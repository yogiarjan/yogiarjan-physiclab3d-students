import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, OrbitControls, Environment, Text } from '@react-three/drei';
import * as THREE from 'three';

const WaterTank: React.FC = () => {
  return (
    <group>
        {/* Glass Container */}
        <Box args={[6.2, 6, 6.2]} position={[0, 0, 0]}>
            <meshPhysicalMaterial 
                transmission={0.5} 
                roughness={0} 
                thickness={0.1} 
                color="#a5f3fc" 
                transparent 
                opacity={0.3} 
                side={THREE.DoubleSide} 
            />
        </Box>
        {/* Water Surface */}
        <Box args={[6, 4, 6]} position={[0, -1, 0]}>
             <meshPhysicalMaterial 
                color="#0ea5e9" 
                transmission={0.8}
                opacity={0.6}
                transparent
                roughness={0.1}
             />
        </Box>
    </group>
  );
};

const FloatingObject: React.FC<{ 
  densityObj: number; 
  densityFluid: number; 
  volume: number; 
  setSimData: (s: string) => void;
}> = ({ densityObj, densityFluid, volume, setSimData }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const position = useRef(2); // Start above water
  const velocity = useRef(0);
  
  // Box size from volume (cube root)
  const size = Math.pow(volume, 1/3);
  
  useFrame((_, delta) => {
    // Physics
    const mass = densityObj * volume;
    const g = 9.8;
    
    // Forces
    const Fg = mass * g; // Downwards
    let Fb = 0;
    let drag = 0;

    // Check submersion
    // Water level is at y = 1 (top of water box is -1 + 2 = 1)
    const waterLevel = 1;
    const bottomY = position.current - size / 2;
    
    if (bottomY < waterLevel) {
      // Calculate submerged volume
      const topSubmerged = Math.min(waterLevel, position.current + size / 2);
      const submergedHeight = topSubmerged - bottomY;
      const submergedVolume = size * size * submergedHeight;
      
      Fb = densityFluid * submergedVolume * g; // Upwards
      
      // Simple Drag
      drag = velocity.current * 2.0; 
    }

    const netForce = Fb - Fg - drag;
    const acceleration = netForce / mass;

    velocity.current += acceleration * delta;
    position.current += velocity.current * delta;

    // Floor collision
    if (position.current < -2.5) { // Tank floor
        position.current = -2.5;
        velocity.current = 0;
    }

    if (meshRef.current) {
        meshRef.current.position.y = position.current;
        // Simple tilt effect for realism if moving
        meshRef.current.rotation.x = velocity.current * 0.1;
        meshRef.current.rotation.z = velocity.current * 0.05;
    }

    if (Math.random() < 0.05) {
        const state = velocity.current > 0.1 ? "Rising" : velocity.current < -0.1 ? "Sinking" : "Floating";
        setSimData(`Object Density: ${densityObj}kg/m³, Fluid Density: ${densityFluid}kg/m³. Net Force: ${netForce.toFixed(2)}N. State: ${state}. Archimedes Principle Active.`);
    }
  });

  return (
    <Box ref={meshRef} args={[size, size, size]} position={[0, 2, 0]} castShadow>
      <meshStandardMaterial color={densityObj > densityFluid ? "#475569" : "#fcd34d"} />
    </Box>
  );
};

export const BuoyancyScene: React.FC<{ densityObj: number; densityFluid: number; setSimData: (s: string) => void }> = ({ densityObj, densityFluid, setSimData }) => {
  return (
    <Canvas shadows camera={{ position: [8, 5, 8], fov: 45 }}>
      <color attach="background" args={['#0f172a']} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
      <Environment preset="city" />

      <WaterTank />
      <FloatingObject 
        densityObj={densityObj} 
        densityFluid={densityFluid} 
        volume={1} // Fixed volume 1m³ for simplicity in demo
        setSimData={setSimData}
      />
      
      <OrbitControls makeDefault />
    </Canvas>
  );
};
