import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Box, OrbitControls, Line, Text, Environment } from '@react-three/drei';
import * as THREE from 'three';

const RayPath: React.FC<{ 
  angle: number; 
  n: number; 
  setSimData: (s: string) => void;
}> = ({ angle, n, setSimData }) => {
  // Box geometry assumptions
  const boxWidth = 2; // -1 to 1 on X axis
  const boxHeight = 2; // Z axis
  
  // Calculate ray points
  // Source (Air n=1)
  // Incoming angle is relative to Normal (X-axis). 
  // Let's say light comes from left (-X). Normal is X-axis.
  // Actually, usually Snell's law angle is from Normal (Z axis for a face in XY plane).
  // Let's orient the block faces along X axis. Normal is X axis.
  
  // Incident Ray
  // Origin far left
  const startX = -5;
  const startZ = Math.tan((angle * Math.PI) / 180) * (startX - (-1)); // y = mx + c logic
  // Hit point 1: x = -1
  const hit1 = new THREE.Vector3(-1, 0, startZ); // Assuming y=0 (flat plane)
  // Actually, if we control angle of incidence:
  // Let hitting point be ( -1, 0, 0 ) for simplicity to pivot around.
  
  const incidentAngleRad = (angle * Math.PI) / 180;
  
  // Point Source
  const sourceLen = 4;
  const sourceX = -1 - Math.cos(incidentAngleRad) * sourceLen;
  const sourceZ = 0 - Math.sin(incidentAngleRad) * sourceLen; // z is "up" in 2D diagram top-down
  const pStart = new THREE.Vector3(sourceX, 0, sourceZ);
  const pHit1 = new THREE.Vector3(-1, 0, 0);
  
  // Refraction 1 (Air -> Glass)
  // n1 sin(th1) = n2 sin(th2) => 1 * sin(th1) = n * sin(th2)
  const th2 = Math.asin(Math.sin(incidentAngleRad) / n);
  
  // Path inside glass
  // Starts at (-1, 0, 0). Moves to x = 1. dx = 2.
  // tan(th2) = dz / dx
  const dz = 2 * Math.tan(th2);
  const pHit2 = new THREE.Vector3(1, 0, dz);
  
  // Refraction 2 (Glass -> Air)
  // n sin(th2) = 1 * sin(th3) => th3 should equal th1 if faces parallel
  const th3 = Math.asin(n * Math.sin(th2)); // Should be incidentAngleRad
  
  // Exiting Ray
  const exitLen = 4;
  const exitX = 1 + Math.cos(th3) * exitLen;
  const exitZ = dz + Math.sin(th3) * exitLen;
  const pEnd = new THREE.Vector3(exitX, 0, exitZ);

  const points = [pStart, pHit1, pHit2, pEnd];

  React.useEffect(() => {
     setSimData(`Incident Angle: ${angle}°, Index of Refraction (n): ${n}. Refracted Angle: ${(th2 * 180 / Math.PI).toFixed(2)}°. Light slows down and bends inside the medium.`);
  }, [angle, n, th2]);

  return (
    <group>
        <Line points={points} color="#ef4444" lineWidth={3} opacity={0.8} transparent />
        
        {/* Normal Lines */}
        <Line points={[new THREE.Vector3(-2, 0, 0), new THREE.Vector3(0, 0, 0)]} color="#ffffff" lineWidth={1} dashed dashSize={0.1} gapSize={0.1} />
        
        {/* Markers */}
        <Text position={[sourceX, 0.5, sourceZ]} fontSize={0.3} color="white">Source</Text>
    </group>
  );
};

export const OpticsScene: React.FC<{ angle: number; n: number; setSimData: (s: string) => void }> = ({ angle, n, setSimData }) => {
  return (
    <Canvas shadows camera={{ position: [0, 10, 0], fov: 45 }}>
       <color attach="background" args={['#0f172a']} />
       <ambientLight intensity={0.5} />
       <Environment preset="city" />

       {/* Glass Block */}
       <Box args={[2, 1, 3]} position={[0, 0, 0]}>
         <meshPhysicalMaterial 
            color="#a5f3fc" 
            transmission={0.9} 
            roughness={0.1} 
            thickness={2}
            transparent
            opacity={0.3}
         />
       </Box>

       <RayPath angle={angle} n={n} setSimData={setSimData} />

       <gridHelper args={[20, 20, 0x334155, 0x1e293b]} position={[0, -0.5, 0]} />
       <OrbitControls makeDefault />
    </Canvas>
  );
};
