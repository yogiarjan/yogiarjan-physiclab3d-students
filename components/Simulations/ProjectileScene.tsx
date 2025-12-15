import React, { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Cylinder, Text, Grid, OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';

interface ProjectileProps {
  velocity: number;
  angle: number;
  gravity: number;
  isFiring: boolean;
  onLand: () => void;
}

const Projectile: React.FC<ProjectileProps> = ({ velocity, angle, gravity, isFiring, onLand }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [position, setPosition] = useState<[number, number, number]>([0, 0.5, 0]);
  const [time, setTime] = useState(0);
  const landedRef = useRef(false);

  useEffect(() => {
    if (isFiring) {
      setTime(0);
      setPosition([0, 0.5, 0]);
      landedRef.current = false;
    }
  }, [isFiring]);

  useFrame((_, delta) => {
    if (!isFiring || landedRef.current) return;

    const newTime = time + delta * 2; // Speed up sim slightly
    setTime(newTime);

    const rad = (angle * Math.PI) / 180;
    const vx = velocity * Math.cos(rad);
    const vy = velocity * Math.sin(rad);

    const x = vx * newTime;
    const y = 0.5 + (vy * newTime) - (0.5 * gravity * newTime * newTime);

    if (y <= 0.5 && newTime > 0.1) {
      landedRef.current = true;
      setPosition([x, 0.5, 0]); // Stick to ground
      onLand();
    } else {
      setPosition([x, y, 0]);
    }
  });

  return (
    <Sphere ref={meshRef} args={[0.3, 32, 32]} position={position} castShadow>
      <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={0.5} />
    </Sphere>
  );
};

const Cannon: React.FC<{ angle: number }> = ({ angle }) => {
  return (
    <group position={[0, 0.5, 0]}>
      {/* Base */}
      <mesh position={[0, -0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[1, 0.5, 1]} />
        <meshStandardMaterial color="#475569" />
      </mesh>
      {/* Barrel */}
      <group rotation={[0, 0, (angle * Math.PI) / 180]}>
        <mesh position={[1, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.2, 0.25, 2.5]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
};

export const ProjectileScene: React.FC<{ 
  velocity: number; 
  angle: number; 
  gravity: number;
  trigger: number; // Increment to fire
  setSimData: (s: string) => void;
}> = ({ velocity, angle, gravity, trigger, setSimData }) => {
  const [isFiring, setIsFiring] = useState(false);
  const prevTrigger = useRef(trigger);

  useEffect(() => {
    if (trigger !== prevTrigger.current) {
      setIsFiring(true);
      prevTrigger.current = trigger;
    }
  }, [trigger]);

  const handleLand = () => {
    setIsFiring(false);
    // Calculate theoretical range for data context
    const rad = (angle * Math.PI) / 180;
    const range = (Math.pow(velocity, 2) * Math.sin(2 * rad)) / gravity;
    const height = (Math.pow(velocity * Math.sin(rad), 2)) / (2 * gravity);
    setSimData(`Angle: ${angle}°, Velocity: ${velocity}m/s, Gravity: ${gravity}m/s². Calculated Range: ${range.toFixed(2)}m, Max Height: ${height.toFixed(2)}m`);
  };

  return (
    <Canvas shadows camera={{ position: [5, 5, 15], fov: 50 }}>
      <color attach="background" args={['#0f172a']} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <Environment preset="city" />
      
      <Grid position={[0, 0, 0]} args={[50, 50]} cellSize={1} cellThickness={0.5} cellColor="#1e293b" sectionSize={5} sectionThickness={1} sectionColor="#3b82f6" fadeDistance={30} />
      
      <Cannon angle={angle} />
      <Projectile 
        velocity={velocity} 
        angle={angle} 
        gravity={gravity} 
        isFiring={isFiring} 
        onLand={handleLand} 
      />

      {/* Ground plane for shadows */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <shadowMaterial opacity={0.3} />
      </mesh>

      <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2} />
    </Canvas>
  );
};
