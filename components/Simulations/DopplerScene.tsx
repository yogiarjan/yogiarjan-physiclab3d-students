
import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, OrbitControls, Grid } from '@react-three/drei';
import * as THREE from 'three';

const WaveRings: React.FC<{ sourceX: number; freq: number }> = ({ sourceX, freq }) => {
    // We maintain a list of emitted waves {x: originX, timeCreated: t}
    const wavesRef = useRef<{x: number, t: number}[]>([]);
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const dummy = useMemo(() => new THREE.Object3D(), []);

    useFrame(({ clock }) => {
        const t = clock.getElapsedTime();
        
        // Emit new wave based on frequency
        // Just checking integer modulo isn't precise enough for variable frequency, 
        // but for visual simplicity:
        if (Math.floor(t * freq) > Math.floor((t - 0.016) * freq)) {
            wavesRef.current.push({ x: sourceX, t: t });
        }

        // Clean up old waves
        wavesRef.current = wavesRef.current.filter(w => t - w.t < 10);

        if (meshRef.current) {
            wavesRef.current.forEach((w, i) => {
                const age = t - w.t;
                const radius = age * 2; // Speed of sound constant visuals
                dummy.position.set(w.x, 0, 0);
                dummy.scale.set(radius, 1, radius); // Torus or Ring scaling
                dummy.rotation.x = Math.PI / 2;
                dummy.updateMatrix();
                meshRef.current.setMatrixAt(i, dummy.matrix);
                
                // Fade out
                const opacity = Math.max(0, 1 - age/10);
                // Note: InstancedMesh usually needs custom shader for per-instance opacity or just use scale to 0
            });
            meshRef.current.count = wavesRef.current.length;
            meshRef.current.instanceMatrix.needsUpdate = true;
        }
    });

    return (
        <instancedMesh ref={meshRef} args={[undefined, undefined, 200]}>
            <torusGeometry args={[1, 0.05, 16, 50]} />
            <meshStandardMaterial color="#60a5fa" transparent opacity={0.5} />
        </instancedMesh>
    );
};

const Source: React.FC<{ velocity: number; freq: number; setSimData: (s: string) => void }> = ({ velocity, freq, setSimData }) => {
    const ref = useRef<THREE.Mesh>(null);
    const pos = useRef(0);
    
    useFrame((_, delta) => {
        pos.current += velocity * delta;
        if (pos.current > 10) pos.current = -10;
        if (pos.current < -10) pos.current = 10;
        
        if (ref.current) ref.current.position.set(pos.current, 0, 0);

        if (Math.random() < 0.05) {
            // f_obs = f_s * (v_sound / (v_sound - v_source))
            const v_sound = 5; // Sim scale
            const f_front = freq * (v_sound / (v_sound - velocity));
            const f_behind = freq * (v_sound / (v_sound + velocity));
            setSimData(`Source Speed: ${velocity.toFixed(1)}. Freq: ${freq}Hz. Observer in front hears HIGHER freq (${f_front.toFixed(1)}Hz). Observer behind hears LOWER freq (${f_behind.toFixed(1)}Hz).`);
        }
    });

    return (
        <group>
            <Sphere ref={ref} args={[0.5]} position={[0,0,0]}>
                <meshStandardMaterial color="#ef4444" />
            </Sphere>
            <WaveRings sourceX={pos.current} freq={freq} />
        </group>
    );
};

export const DopplerScene: React.FC<{ velocity: number; freq: number; setSimData: (s: string) => void }> = ({ velocity, freq, setSimData }) => {
    return (
        <Canvas camera={{ position: [0, 15, 0], fov: 45 }}>
            <color attach="background" args={['#0f172a']} />
            <ambientLight intensity={1} />
            <Source velocity={velocity} freq={freq} setSimData={setSimData} />
            <Grid infiniteGrid fadeDistance={20} />
            <OrbitControls makeDefault />
        </Canvas>
    );
};
