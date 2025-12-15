import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';

const Charge: React.FC<{ position: [number, number, number]; charge: number }> = ({ position, charge }) => {
  return (
    <group position={position}>
      <Sphere args={[0.3, 32, 32]}>
        <meshStandardMaterial color={charge > 0 ? "#ef4444" : "#3b82f6"} emissive={charge > 0 ? "#7f1d1d" : "#1e3a8a"} emissiveIntensity={0.5} />
      </Sphere>
      <Text position={[0, 0.5, 0]} fontSize={0.3} color="white" anchorX="center" anchorY="middle">
        {charge > 0 ? "+" : charge < 0 ? "-" : "0"}
      </Text>
      <pointLight distance={3} intensity={Math.abs(charge) * 0.5} color={charge > 0 ? "#ef4444" : "#3b82f6"} />
    </group>
  );
};

const Arrow: React.FC<{ position: THREE.Vector3; q1: number; q2: number; dist: number }> = ({ position, q1, q2, dist }) => {
  const groupRef = useRef<THREE.Group>(null);
  
  // Memoize E-field calculation for color and scale to avoid re-calculating on every render if props haven't changed
  const { color, scale, orientation } = useMemo(() => {
     const p1 = new THREE.Vector3(-dist/2, 0, 0);
     const p2 = new THREE.Vector3(dist/2, 0, 0);
     
     // Field from Q1
     const r1Vec = new THREE.Vector3().subVectors(position, p1);
     const len1Sq = r1Vec.lengthSq();
     // Prevent singularity
     const dist1 = Math.max(len1Sq, 0.1);
     const E1 = r1Vec.normalize().multiplyScalar(q1 / dist1);
     
     // Field from Q2
     const r2Vec = new THREE.Vector3().subVectors(position, p2);
     const len2Sq = r2Vec.lengthSq();
     const dist2 = Math.max(len2Sq, 0.1);
     const E2 = r2Vec.normalize().multiplyScalar(q2 / dist2);
     
     // Total Field
     const ETotal = new THREE.Vector3().addVectors(E1, E2);
     const mag = ETotal.length();
     
     // Orientation (Target)
     // If mag is essentially 0, default to Up to avoid lookAt errors
     const target = mag > 0.001 ? position.clone().add(ETotal) : position.clone().add(new THREE.Vector3(0,1,0));
     
     // Visuals
     const intensity = Math.min(mag * 0.5, 1);
     const c = new THREE.Color().setHSL(0.6, 0.8, 0.2 + intensity * 0.6); 
     const s = Math.min(Math.max(mag * 0.3, 0.2), 0.8);
     
     return { color: c, scale: s, orientation: target };
  }, [q1, q2, dist, position]);

  // Update orientation immediately when props change
  useEffect(() => {
      if (groupRef.current) {
          groupRef.current.lookAt(orientation);
      }
  }, [orientation]);

  return (
    <group ref={groupRef} position={position}>
      <group scale={[scale, scale, scale]}> 
        {/* Shaft */}
        <mesh position={[0, 0, 0.25]} rotation={[Math.PI/2, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.5, 8]} />
            <meshStandardMaterial color={color} />
        </mesh>
        {/* Head */}
        <mesh position={[0, 0, 0.5]} rotation={[Math.PI/2, 0, 0]}>
             <coneGeometry args={[0.08, 0.2, 16]} />
             <meshStandardMaterial color={color} />
        </mesh>
      </group>
    </group>
  );
};

const FieldSystem: React.FC<{ q1: number; q2: number; dist: number }> = ({ q1, q2, dist }) => {
  const points = useMemo(() => {
    const pts = [];
    const count = 10;
    const spread = 8;
    for (let x = -spread/2; x <= spread/2; x += spread/count) {
      for (let y = -spread/2; y <= spread/2; y += spread/count) {
         // Filter out points too close to charges
         if (Math.abs(y) < 0.4 && (Math.abs(x - (-dist/2)) < 0.4 || Math.abs(x - (dist/2)) < 0.4)) continue;
         pts.push(new THREE.Vector3(x, y, 0));
      }
    }
    return pts;
  }, [dist]);

  return (
    <group>
      {points.map((p, i) => (
        <Arrow key={i} position={p} q1={q1} q2={q2} dist={dist} />
      ))}
    </group>
  );
}

export const ElectricFieldScene: React.FC<{ q1: number; q2: number; dist: number; setSimData: (s: string) => void }> = ({ q1, q2, dist, setSimData }) => {
  
  useEffect(() => {
     setSimData(`Charge 1: ${q1}C, Charge 2: ${q2}C, Distance: ${dist}m. Field vectors show the net force direction on a positive test charge.`);
  }, [q1, q2, dist, setSimData]);

  return (
    <Canvas shadows camera={{ position: [0, 0, 14], fov: 45 }}>
      <color attach="background" args={['#0f172a']} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      
      <Charge position={[-dist/2, 0, 0]} charge={q1} />
      <Charge position={[dist/2, 0, 0]} charge={q2} />
      
      <FieldSystem q1={q1} q2={q2} dist={dist} />

      <OrbitControls makeDefault enableRotate={false} />
    </Canvas>
  );
};
