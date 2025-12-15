import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Simplified Galton: Balls do random walk logic rather than full physics engine
const Balls: React.FC<{ count: number; setSimData: (s: string) => void }> = ({ count, setSimData }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  // Use ref for mutable physics state, not useState
  const ballsRef = useRef<any[]>([]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const rows = 10;
  
  useEffect(() => {
    // Reset balls when count changes
    ballsRef.current = [];
  }, [count]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    
    // Spawn new balls if needed
    if (ballsRef.current.length < count && Math.random() < 0.2) {
        ballsRef.current.push({ x: 0, y: 5, targetX: 0, row: 0, progress: 0 });
    }

    // Update balls
    ballsRef.current.forEach((b, i) => {
        if (b.row < rows) {
             // Moving down
             b.progress += delta * 2;
             if (b.progress >= 1) {
                 // Hit peg, choose L or R
                 b.row++;
                 b.progress = 0;
                 b.x = b.targetX;
                 b.targetX += (Math.random() > 0.5 ? 0.5 : -0.5);
                 b.y -= 1;
             } else {
                 // Lerp
                 const tx = THREE.MathUtils.lerp(b.x, b.targetX, b.progress);
                 const ty = THREE.MathUtils.lerp(5 - b.row, 4 - b.row, b.progress); 
                 dummy.position.set(tx, ty, 0);
             }
        } else {
             // At bottom
             dummy.position.set(b.targetX, -rows/2 - 0.5, 0);
        }
        
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.count = ballsRef.current.length;
    meshRef.current.instanceMatrix.needsUpdate = true;
    
    if (Math.random() < 0.05 && ballsRef.current.length > 10) {
        setSimData(`Balls: ${ballsRef.current.length}. The random left/right bounces accumulate to form a Normal Distribution (Bell Curve) at the bottom.`);
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.2]} />
      <meshStandardMaterial color="#4ade80" />
    </instancedMesh>
  );
};

const Pegs: React.FC = () => {
   const pegs = useMemo(() => {
       const p = [];
       const rows = 10;
       for(let r=0; r<rows; r++) {
           for(let c=0; c<=r; c++) {
               p.push(new THREE.Vector3((c - r/2) * 1, 4 - r, 0));
           }
       }
       return p;
   }, []);

   return (
       <group>
           {pegs.map((pos, i) => (
               <mesh key={i} position={pos} rotation={[Math.PI/2,0,0]}>
                   <cylinderGeometry args={[0.05, 0.05, 0.5]} />
                   <meshStandardMaterial color="white" />
               </mesh>
           ))}
       </group>
   );
}

export const GaltonBoardScene: React.FC<{ count: number; setSimData: (s: string) => void }> = ({ count, setSimData }) => {
  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
      <color attach="background" args={['#0f172a']} />
      <ambientLight intensity={1} />
      <Pegs />
      <Balls count={count} setSimData={setSimData} />
      <OrbitControls makeDefault enableRotate={false} />
    </Canvas>
  );
};
