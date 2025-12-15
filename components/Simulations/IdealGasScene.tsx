import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const Particles: React.FC<{ count: number; temp: number; boxSize: number; setSimData: (s: string) => void }> = ({ count, temp, boxSize, setSimData }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const particles = useMemo(() => {
    const data = [];
    for (let i = 0; i < 200; i++) { // Max pool 200
      data.push({
        pos: new THREE.Vector3((Math.random()-0.5)*boxSize, (Math.random()-0.5)*boxSize, (Math.random()-0.5)*boxSize),
        vel: new THREE.Vector3(Math.random()-0.5, Math.random()-0.5, Math.random()-0.5).normalize()
      });
    }
    return data;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    
    // Kinetic energy ~ Temperature => Speed ~ sqrt(Temp)
    const speed = Math.sqrt(temp) * 2; 
    const limit = boxSize / 2 - 0.1;

    for (let i = 0; i < count; i++) {
      const p = particles[i];
      
      // Move
      p.pos.addScaledVector(p.vel, speed * delta);

      // Bounce
      if (Math.abs(p.pos.x) > limit) { p.vel.x *= -1; p.pos.x = Math.sign(p.pos.x) * limit; }
      if (Math.abs(p.pos.y) > limit) { p.vel.y *= -1; p.pos.y = Math.sign(p.pos.y) * limit; }
      if (Math.abs(p.pos.z) > limit) { p.vel.z *= -1; p.pos.z = Math.sign(p.pos.z) * limit; }

      dummy.position.copy(p.pos);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    
    if (Math.random() < 0.05) {
        // P ~ (N*T)/V
        const P = (count * temp) / Math.pow(boxSize, 3);
        setSimData(`Particles: ${count}, Temperature: ${temp}K, Volume: ${Math.pow(boxSize, 3).toFixed(1)}m³. Pressure P ∝ ${P.toFixed(2)}. As Temp goes up, particles move faster.`);
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.1, 8, 8]} />
      <meshStandardMaterial color="#fcd34d" />
    </instancedMesh>
  );
};

export const IdealGasScene: React.FC<{ temperature: number; volume: number; setSimData: (s: string) => void }> = ({ temperature, volume, setSimData }) => {
  // Volume maps to box size
  const boxSize = Math.cbrt(volume);

  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
      <color attach="background" args={['#0f172a']} />
      <ambientLight intensity={1} />
      <pointLight position={[10, 10, 10]} />
      
      {/* Container */}
      <Box args={[boxSize, boxSize, boxSize]}>
         <meshPhysicalMaterial color="white" transmission={0.9} opacity={0.2} transparent side={THREE.BackSide} />
      </Box>
      <Box args={[boxSize, boxSize, boxSize]}>
         <meshBasicMaterial color="white" wireframe />
      </Box>

      <Particles count={100} temp={temperature} boxSize={boxSize} setSimData={setSimData} />
      <OrbitControls makeDefault />
    </Canvas>
  );
};
