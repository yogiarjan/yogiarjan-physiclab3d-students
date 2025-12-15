
import React, { useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const MengerSponge: React.FC<{ iteration: number }> = ({ iteration }) => {
    const boxes = useMemo(() => {
        const _boxes: THREE.Matrix4[] = [];
        
        const generate = (x: number, y: number, z: number, size: number, depth: number) => {
            if (depth === 0) {
                const matrix = new THREE.Matrix4();
                matrix.makeTranslation(x, y, z);
                matrix.scale(new THREE.Vector3(size, size, size));
                _boxes.push(matrix);
                return;
            }

            const newSize = size / 3;
            for (let i = -1; i <= 1; i++) {
                for (let j = -1; j <= 1; j++) {
                    for (let k = -1; k <= 1; k++) {
                        const sum = Math.abs(i) + Math.abs(j) + Math.abs(k);
                        // Menger Sponge condition: remove center of faces and center of cube
                        // Center is (0,0,0) (sum=0). Faces centers are like (1,0,0) (sum=1).
                        // Wait, logic:
                        // |i| > 1 ? no.
                        // Count zeros. If 2 or 3 coords are zero?
                        // Correct logic: Remove if count of zero-indices is > 0? No.
                        // Remove if at least 2 indices are zero.
                        // i,j,k are -1, 0, 1.
                        // Center piece: i=0, j=0, k=0 (3 zeros) -> Remove
                        // Face centers: i=0, j=0, k=1 (2 zeros) -> Remove
                        // Edge centers: i=0, j=1, k=1 (1 zero) -> Keep
                        // Corners: i=1, j=1, k=1 (0 zeros) -> Keep
                        
                        let zeros = 0;
                        if (i === 0) zeros++;
                        if (j === 0) zeros++;
                        if (k === 0) zeros++;
                        
                        if (zeros < 2) {
                            generate(x + i * newSize, y + j * newSize, z + k * newSize, newSize, depth - 1);
                        }
                    }
                }
            }
        };

        generate(0, 0, 0, 3, iteration);
        return _boxes;
    }, [iteration]);

    const meshRef = React.useRef<THREE.InstancedMesh>(null);

    React.useLayoutEffect(() => {
        if (meshRef.current) {
            boxes.forEach((matrix, i) => {
                meshRef.current!.setMatrixAt(i, matrix);
            });
            meshRef.current.instanceMatrix.needsUpdate = true;
        }
    }, [boxes]);

    useFrame((_, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.1;
            meshRef.current.rotation.y += delta * 0.2;
        }
    });

    return (
        <instancedMesh ref={meshRef} args={[undefined, undefined, boxes.length]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#d946ef" />
        </instancedMesh>
    );
};

export const FractalScene: React.FC<{ iteration: number; setSimData: (s: string) => void }> = ({ iteration, setSimData }) => {
    
    React.useEffect(() => {
        // Calculation
        const n = Math.pow(20, iteration);
        const s = Math.pow(1/3, iteration);
        // Dim = log(20)/log(3) approx 2.72
        setSimData(`Iteration: ${iteration}. Number of cubes: ${n}. Scale: ${s.toFixed(4)}. This is a Menger Sponge. It has infinite surface area but zero volume at infinity. Fractal Dimension ≈ 2.727.`);
    }, [iteration]);

    return (
        <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
            <color attach="background" args={['#0f172a']} />
            <ambientLight intensity={1} />
            <pointLight position={[10, 10, 10]} />
            <MengerSponge iteration={iteration} />
            <OrbitControls makeDefault />
        </Canvas>
    );
};
