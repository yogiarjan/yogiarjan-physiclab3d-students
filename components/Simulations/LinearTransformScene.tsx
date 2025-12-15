
import React, { useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Text } from '@react-three/drei';
import * as THREE from 'three';

const TransformedSpace: React.FC<{ 
    matrixVals: { a: number, b: number, c: number, d: number }; 
    setSimData: (s: string) => void 
}> = ({ matrixVals, setSimData }) => {
    const { a, b, c, d } = matrixVals;
    const meshRef = useRef<THREE.Group>(null);

    useEffect(() => {
        // Matrix 2D applied to 3D (x, y)
        // | a c | | x |
        // | b d | | y |
        // In ThreeJS set(n11, n12...)
        // Top row, bottom row...
        
        const m = new THREE.Matrix4();
        m.set(
            a, c, 0, 0,
            b, d, 0, 0,
            0, 0, 1, 0,
            0, 0, 0, 1
        );
        
        if (meshRef.current) {
            // Reset transforms first is hard with matrixAutoUpdate=false usually, 
            // but here we just apply to group inner contents or apply local matrix
            // easiest is to animate the basis vectors themselves.
        }

        const det = a*d - b*c;
        setSimData(`Matrix: [[${a}, ${c}], [${b}, ${d}]]. Determinant: ${det.toFixed(2)}. ${det === 0 ? "Space collapsed (Singular)." : det < 0 ? "Space flipped." : "Space scaled."}`);

    }, [a, b, c, d]);

    // Visualize Basis Vectors i (1,0) and j (0,1) transformed
    // i' = (a, b)
    // j' = (c, d)
    
    return (
        <group>
            {/* Original Grid (Ghost) */}
            <Grid infiniteGrid fadeDistance={20} sectionColor="#334155" cellColor="#1e293b" />
            
            {/* Transformed Basis Vectors */}
            <group>
                 <primitive object={new THREE.ArrowHelper(new THREE.Vector3(a, b, 0).normalize(), new THREE.Vector3(0,0,0), Math.sqrt(a*a + b*b), 0x22d3ee)} />
                 <Text position={[a, b, 0]} color="#22d3ee" fontSize={0.3}>i' ({a},{b})</Text>
                 
                 <primitive object={new THREE.ArrowHelper(new THREE.Vector3(c, d, 0).normalize(), new THREE.Vector3(0,0,0), Math.sqrt(c*c + d*d), 0xf472b6)} />
                 <Text position={[c, d, 0]} color="#f472b6" fontSize={0.3}>j' ({c},{d})</Text>
            </group>

            {/* A "Unit Cube" transformed */}
            <group>
                <line>
                    <bufferGeometry>
                        <float32BufferAttribute attach="attributes-position" count={5} array={new Float32Array([
                            0,0,0,
                            a,b,0,
                            a+c,b+d,0,
                            c,d,0,
                            0,0,0
                        ])} itemSize={3} />
                    </bufferGeometry>
                    <lineBasicMaterial color="#facc15" linewidth={2} />
                </line>
                <mesh position={[(a+c)/2, (b+d)/2, 0]}>
                     <planeGeometry args={[1, 1]} />
                     {/* We need to apply the matrix transform to the geometry vertices actually to fill it properly, or just use shape */}
                </mesh>
            </group>
        </group>
    );
};

export const LinearTransformScene: React.FC<{ 
    matrixVals: { a: number, b: number, c: number, d: number }; 
    setSimData: (s: string) => void 
}> = (props) => {
    return (
        <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
            <color attach="background" args={['#0f172a']} />
            <ambientLight intensity={1} />
            <TransformedSpace {...props} />
            <OrbitControls makeDefault />
        </Canvas>
    );
};
