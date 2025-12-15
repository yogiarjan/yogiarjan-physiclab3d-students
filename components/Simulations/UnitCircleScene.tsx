import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, Sphere, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const MovingParts: React.FC<{ speed: number; setSimData: (s: string) => void }> = ({ speed, setSimData }) => {
    const ref = useRef<THREE.Group>(null);
    const lineRef = useRef<any>(null);
    
    // Use a ref for wave points to avoid re-renders
    const wavePointsRef = useRef<number[]>(new Array(100).fill(0));

    useFrame(({ clock }) => {
        const t = clock.getElapsedTime() * speed;
        const x = Math.cos(t);
        const y = Math.sin(t);
        
        if (ref.current) {
            ref.current.position.set(x, y, 0);
        }
        
        // Update wave data
        const pts = wavePointsRef.current;
        pts.pop();
        pts.unshift(y);
        
        if (lineRef.current) {
            // Map wavePoints to 3D positions starting at x=2
            const vecPts = pts.map((val, i) => new THREE.Vector3(2 + i * 0.1, val, 0));
            lineRef.current.setPoints(vecPts);
        }
        
        if (Math.random() < 0.05) {
            setSimData(`Angle: ${(t % (2*Math.PI)).toFixed(2)} rad. Sin: ${y.toFixed(2)}, Cos: ${x.toFixed(2)}. The Y height of the circle point maps to the Sine wave.`);
        }
    });

    return (
        <group>
            {/* Dot on circle */}
            <group ref={ref}>
                <Sphere args={[0.1]}><meshBasicMaterial color="#3b82f6"/></Sphere>
            </group>
            
            {/* Connecting Line */}
            <ConnectionLine circleRef={ref} />
            
            {/* Wave */}
            <Line ref={lineRef} points={[]} color="#ef4444" lineWidth={2} />
        </group>
    );
}

const ConnectionLine: React.FC<{ circleRef: React.MutableRefObject<THREE.Group | null> }> = ({ circleRef }) => {
    const line = useRef<any>(null);
    useFrame(() => {
        if (circleRef.current && line.current) {
            const p = circleRef.current.position;
            line.current.setPoints([p, new THREE.Vector3(2, p.y, 0)]);
        }
    });
    return <Line ref={line} points={[]} color="#ffffff" dashed dashSize={0.1} gapSize={0.1} opacity={0.5} transparent />;
}

const UnitSystem: React.FC<{ speed: number; setSimData: (s: string) => void }> = ({ speed, setSimData }) => {
  // Static circle geometry
  const circlePoints = useMemo(() => {
     return new THREE.EllipseCurve(0,0,1,1,0,2*Math.PI,false,0).getPoints(50).map(v => new THREE.Vector3(v.x, v.y, 0));
  }, []);

  return (
    <group>
        {/* Unit Circle */}
        <Line points={circlePoints} color="white" />
        {/* Axes */}
        <Line points={[new THREE.Vector3(-1.5,0,0), new THREE.Vector3(1.5,0,0)]} color="gray" />
        <Line points={[new THREE.Vector3(0,-1.5,0), new THREE.Vector3(0,1.5,0)]} color="gray" />
        
        <MovingParts speed={speed} setSimData={setSimData} />
    </group>
  );
};

export const UnitCircleScene: React.FC<{ speed: number; setSimData: (s: string) => void }> = ({ speed, setSimData }) => {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
      <color attach="background" args={['#0f172a']} />
      <UnitSystem speed={speed} setSimData={setSimData} />
      <OrbitControls makeDefault enableRotate={false} />
    </Canvas>
  );
};
