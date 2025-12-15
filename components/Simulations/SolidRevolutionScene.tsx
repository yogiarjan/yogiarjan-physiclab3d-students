import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Line } from '@react-three/drei';
import * as THREE from 'three';

const Solid: React.FC<{ funcType: 'parabola' | 'line'; setSimData: (s: string) => void }> = ({ funcType, setSimData }) => {
    const points = useMemo(() => {
        const pts = [];
        for (let x = 0; x <= 2; x += 0.1) {
            const y = funcType === 'parabola' ? x * x * 0.5 : x * 0.8;
            pts.push(new THREE.Vector2(x, y)); // 2D profile
        }
        return pts;
    }, [funcType]);

    React.useEffect(() => {
        setSimData(`Revolving ${funcType === 'parabola' ? 'y = 0.5x²' : 'y = 0.8x'} around X-axis. Volume V = π ∫ f(x)² dx.`);
    }, [funcType]);

    return (
        <group position={[-1, 0, 0]} rotation={[0,0,-Math.PI/2]}> {/* Rotate to revolve around "local" axis easily */}
            <mesh>
                <latheGeometry args={[points, 32]} />
                <meshStandardMaterial color="#ec4899" side={THREE.DoubleSide} transparent opacity={0.8} wireframe={false} />
            </mesh>
            <mesh>
                 <latheGeometry args={[points, 8]} />
                 <meshBasicMaterial color="#be185d" wireframe />
            </mesh>
        </group>
    );
}

export const SolidRevolutionScene: React.FC<{ funcType: 'parabola' | 'line'; setSimData: (s: string) => void }> = ({ funcType, setSimData }) => {
    return (
        <Canvas camera={{ position: [3, 3, 5], fov: 50 }}>
            <color attach="background" args={['#0f172a']} />
            <ambientLight intensity={1} />
            <pointLight position={[5,5,5]} />
            <Solid funcType={funcType} setSimData={setSimData} />
            <gridHelper rotation={[0,0,Math.PI/2]} />
            <OrbitControls makeDefault />
        </Canvas>
    );
};
