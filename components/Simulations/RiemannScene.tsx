import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Line, Text } from '@react-three/drei';
import * as THREE from 'three';

const FunctionCurve: React.FC = () => {
  const points = useMemo(() => {
    const pts = [];
    for (let x = 0; x <= 4; x += 0.1) {
      pts.push(new THREE.Vector3(x, 0.2 * x * x, 0));
    }
    return pts;
  }, []);
  return <Line points={points} color="white" lineWidth={2} />;
};

const RiemannRects: React.FC<{ n: number }> = ({ n }) => {
  const width = 4 / n;
  const rects = [];
  for (let i = 0; i < n; i++) {
    const x = i * width;
    const height = 0.2 * x * x;
    rects.push(
      <mesh key={i} position={[x + width / 2, height / 2, 0]}>
        <boxGeometry args={[width * 0.9, height, 0.1]} />
        <meshStandardMaterial color="#3b82f6" transparent opacity={0.6} />
      </mesh>
    );
  }
  return <group>{rects}</group>;
};

export const RiemannScene: React.FC<{ n: number; setSimData: (s: string) => void }> = ({ n, setSimData }) => {
  // Calculate actual area vs approx
  const actualArea = (0.2 * Math.pow(4, 3)) / 3; // Integral of 0.2x^2 dx from 0 to 4
  let approxArea = 0;
  const width = 4 / n;
  for (let i = 0; i < n; i++) {
    approxArea += (0.2 * Math.pow(i * width, 2)) * width; // Left sum
  }

  React.useEffect(() => {
    setSimData(`Rectangles: ${n}. Approx Area: ${approxArea.toFixed(3)}. Actual Area: ${actualArea.toFixed(3)}. Error: ${Math.abs(actualArea - approxArea).toFixed(3)}.`);
  }, [n]);

  return (
    <Canvas camera={{ position: [2, 2, 8], fov: 45 }}>
      <color attach="background" args={['#0f172a']} />
      <ambientLight intensity={1} />
      <group position={[-2, -2, 0]}>
        <FunctionCurve />
        <RiemannRects n={n} />
        {/* Axes */}
        <Line points={[new THREE.Vector3(0,0,0), new THREE.Vector3(4.5,0,0)]} color="gray" />
        <Line points={[new THREE.Vector3(0,0,0), new THREE.Vector3(0,3.5,0)]} color="gray" />
      </group>
      <OrbitControls makeDefault enableRotate={false} />
    </Canvas>
  );
};
