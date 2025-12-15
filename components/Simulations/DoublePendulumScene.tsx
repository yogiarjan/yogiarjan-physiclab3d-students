import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Trail, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const PendulumSystem: React.FC<{ setSimData: (s: string) => void }> = ({ setSimData }) => {
  const r1 = 2, r2 = 2;
  const m1 = 1, m2 = 1;
  const a1 = useRef(Math.PI / 2);
  const a2 = useRef(Math.PI / 2);
  const a1_v = useRef(0);
  const a2_v = useRef(0);
  const p1Ref = useRef(new THREE.Vector3());
  const p2Ref = useRef(new THREE.Vector3());
  const sphere1 = useRef<THREE.Mesh>(null);
  const sphere2 = useRef<THREE.Mesh>(null);
  
  // Use native BufferGeometry for lines for max performance/stability
  const lineGeoRef = useRef<THREE.BufferGeometry>(null);

  useFrame((_, delta) => {
    // Physics (Simplified Verlet or Euler for performance)
    const g = 9.8;
    const dt = Math.min(delta, 0.05) * 1.5; 

    const num1 = -g * (2 * m1 + m2) * Math.sin(a1.current);
    const num2 = -m2 * g * Math.sin(a1.current - 2 * a2.current);
    const num3 = -2 * Math.sin(a1.current - a2.current) * m2;
    const num4 = a2_v.current * a2_v.current * r2 + a1_v.current * a1_v.current * r1 * Math.cos(a1.current - a2.current);
    const den = r1 * (2 * m1 + m2 - m2 * Math.cos(2 * a1.current - 2 * a2.current));
    
    const a1_a = (num1 + num2 + num3 * num4) / den;

    const num5 = 2 * Math.sin(a1.current - a2.current);
    const num6 = (a1_v.current * a1_v.current * r1 * (m1 + m2));
    const num7 = g * (m1 + m2) * Math.cos(a1.current);
    const num8 = a2_v.current * a2_v.current * r2 * m2 * Math.cos(a1.current - a2.current);
    const den2 = r2 * (2 * m1 + m2 - m2 * Math.cos(2 * a1.current - 2 * a2.current));
    
    const a2_a = (num5 * (num6 + num7 + num8)) / den2;

    a1_v.current += a1_a * dt;
    a2_v.current += a2_a * dt;
    a1.current += a1_v.current * dt;
    a2.current += a2_v.current * dt;

    // Dampening
    a1_v.current *= 0.999;
    a2_v.current *= 0.999;

    // Positions
    const x1 = r1 * Math.sin(a1.current);
    const y1 = -r1 * Math.cos(a1.current);
    const x2 = x1 + r2 * Math.sin(a2.current);
    const y2 = y1 - r2 * Math.cos(a2.current);

    p1Ref.current.set(x1, y1, 0);
    p2Ref.current.set(x2, y2, 0);

    if (sphere1.current) sphere1.current.position.copy(p1Ref.current);
    if (sphere2.current) sphere2.current.position.copy(p2Ref.current);

    // Update line geometry
    if (lineGeoRef.current) {
        const positions = new Float32Array([
            0, 0, 0,
            x1, y1, 0,
            x2, y2, 0
        ]);
        lineGeoRef.current.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    }

    if (Math.random() < 0.02) {
      setSimData(`Angle 1: ${a1.current.toFixed(2)}, Angle 2: ${a2.current.toFixed(2)}. Chaos: The path never repeats.`);
    }
  });

  return (
    <group position={[0, 4, 0]}>
      <Sphere args={[0.2]} position={[0,0,0]}><meshBasicMaterial color="white" /></Sphere>
      
      {/* Arms using native line */}
      <line>
          <bufferGeometry ref={lineGeoRef} />
          <lineBasicMaterial color="white" linewidth={3} />
      </line>

      <Sphere ref={sphere1} args={[0.4]}><meshStandardMaterial color="#3b82f6" /></Sphere>
      <Trail width={1} length={20} color="#ef4444" attenuation={(t) => t * t}>
         <Sphere ref={sphere2} args={[0.4]}><meshStandardMaterial color="#ef4444" /></Sphere>
      </Trail>
    </group>
  );
};

export const DoublePendulumScene: React.FC<{ setSimData: (s: string) => void }> = ({ setSimData }) => {
  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
      <color attach="background" args={['#0f172a']} />
      <ambientLight intensity={1} />
      <PendulumSystem setSimData={setSimData} />
      <OrbitControls makeDefault />
    </Canvas>
  );
};
