import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text, Grid } from '@react-three/drei';
import * as THREE from 'three';

const VectorArrow: React.FC<{ start: [number, number, number]; end: [number, number, number]; color: string; label: string }> = ({ start, end, color, label }) => {
    const s = new THREE.Vector3(...start);
    const e = new THREE.Vector3(...end);
    const dir = new THREE.Vector3().subVectors(e, s);
    const len = dir.length();
    
    // Safety check for zero length to prevent NaN errors
    if (len < 0.0001) return null;

    // ArrowHelper expects hex number for color in constructor
    const colorHex = new THREE.Color(color).getHex();
    
    return (
        <group position={s}>
            <primitive object={new THREE.ArrowHelper(dir.normalize(), new THREE.Vector3(0,0,0), len, colorHex, 0.4, 0.2)} />
            <Text position={[dir.x/2, dir.y/2 + 0.5, dir.z/2]} color={color} fontSize={0.4} outlineWidth={0.02} outlineColor="#000000">
                {label}
            </Text>
        </group>
    )
}

export const VectorScene: React.FC<{ ax: number, ay: number, bx: number, by: number, setSimData: (s: string) => void }> = ({ ax, ay, bx, by, setSimData }) => {
    const rx = ax + bx;
    const ry = ay + by;
    
    React.useEffect(() => {
        setSimData(`Vector A: (${ax}, ${ay}), Vector B: (${bx}, ${by}). Resultant R: (${rx}, ${ry}). Magnitude: ${Math.sqrt(rx*rx + ry*ry).toFixed(2)}.`);
    }, [ax, ay, bx, by]);

    return (
        <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
            <color attach="background" args={['#0f172a']} />
            <ambientLight intensity={1} />
            <Grid infiniteGrid sectionColor="#334155" cellColor="#1e293b" fadeDistance={30} />
            
            {/* Vector A */}
            <VectorArrow start={[0,0,0]} end={[ax, ay, 0]} color="#3b82f6" label="A" />
            
            {/* Vector B (Head to Tail) */}
            <VectorArrow start={[ax, ay, 0]} end={[rx, ry, 0]} color="#ef4444" label="B" />
            
            {/* Resultant */}
            <VectorArrow start={[0,0,0]} end={[rx, ry, 0]} color="#22c55e" label="R" />

            <OrbitControls makeDefault />
        </Canvas>
    );
};
