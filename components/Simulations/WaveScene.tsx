import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';

const WaveGrid: React.FC<{ 
  freq1: number; 
  freq2: number; 
  sep: number; 
  setSimData: (s: string) => void;
}> = ({ freq1, freq2, sep, setSimData }) => {
  const count = 30; // 30x30 grid
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Source positions
  const s1 = useMemo(() => new THREE.Vector3(-sep, 0, 0), [sep]);
  const s2 = useMemo(() => new THREE.Vector3(sep, 0, 0), [sep]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;

    const time = clock.getElapsedTime();
    let idx = 0;
    const spacing = 0.5;
    const offset = (count * spacing) / 2;

    for (let i = 0; i < count; i++) {
      for (let j = 0; j < count; j++) {
        const x = i * spacing - offset;
        const z = j * spacing - offset;
        const p = new THREE.Vector3(x, 0, z);

        // Calculate distance to sources
        const d1 = p.distanceTo(s1);
        const d2 = p.distanceTo(s2);

        // Wave function: y = A * sin(k*d - w*t)
        // Using k=2, A=0.5
        const y1 = 0.5 * Math.sin(2 * d1 - freq1 * time);
        const y2 = 0.5 * Math.sin(2 * d2 - freq2 * time);
        
        const yTotal = y1 + y2;

        dummy.position.set(x, yTotal, z);
        
        // Color based on height
        const scale = 0.15;
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        
        meshRef.current.setMatrixAt(idx, dummy.matrix);
        
        // Dynamic coloring could be done via instanceColor, simple here for perf
        const color = new THREE.Color();
        color.setHSL(0.6 + yTotal * 0.1, 1, 0.5); // Blue-ish
        meshRef.current.setColorAt(idx, color);

        idx++;
      }
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;

    if (Math.floor(time) % 5 === 0) {
      setSimData(`Source 1 Freq: ${freq1}, Source 2 Freq: ${freq2}, Separation: ${sep}. Interference pattern active.`);
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count * count]}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshStandardMaterial />
    </instancedMesh>
  );
};

export const WaveScene: React.FC<{ freq1: number; freq2: number; sep: number; setSimData: (s: string) => void }> = (props) => {
  return (
    <Canvas shadows camera={{ position: [0, 15, 15], fov: 45 }}>
      <color attach="background" args={['#0f172a']} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 20, 10]} intensity={1} />
      
      <WaveGrid {...props} />
      
      {/* Sources visual markers */}
      <Sphere position={[-props.sep, 0, 0]} args={[0.3, 16, 16]}>
        <meshBasicMaterial color="#ef4444" />
      </Sphere>
      <Sphere position={[props.sep, 0, 0]} args={[0.3, 16, 16]}>
        <meshBasicMaterial color="#ef4444" />
      </Sphere>

      <OrbitControls makeDefault />
    </Canvas>
  );
};
