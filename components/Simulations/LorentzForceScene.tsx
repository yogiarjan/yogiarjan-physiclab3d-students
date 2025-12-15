import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Trail, OrbitControls, Grid } from '@react-three/drei';
import * as THREE from 'three';

const Particle: React.FC<{ bField: number; velocity: number; charge: number; setSimData: (s: string) => void }> = ({ bField, velocity, charge, setSimData }) => {
    const meshRef = useRef<THREE.Mesh>(null);
    const [pos, setPos] = useState(new THREE.Vector3(0,0,0));
    const vel = useRef(new THREE.Vector3(velocity, 0, 0.5)); // Initial slight z component for spiral

    useEffect(() => {
        setPos(new THREE.Vector3(0,0,0));
        vel.current.set(velocity, 0, 0.5);
    }, [bField, velocity, charge]);

    useFrame((_, delta) => {
        // F = q(v x B)
        // B is Up (Y axis)
        const B = new THREE.Vector3(0, bField, 0);
        const F = new THREE.Vector3().crossVectors(vel.current, B).multiplyScalar(charge);
        
        // a = F/m (m=1)
        const a = F;
        
        vel.current.add(a.multiplyScalar(delta));
        // Normalize speed somewhat to prevent explosion if timestep large, purely physics sim step
        
        setPos(p => p.clone().add(vel.current.clone().multiplyScalar(delta)));
        
        if (meshRef.current) meshRef.current.position.copy(pos);

        if (Math.random() < 0.05) {
            setSimData(`B-Field: ${bField}T (Up). Velocity: ${velocity}. Charge: ${charge}. Force is perpendicular to velocity and B-field, causing circular/spiral motion.`);
        }
    });

    return (
        <group>
            <Trail width={1} length={50} color="#facc15" attenuation={(t) => t}>
                <Sphere ref={meshRef} args={[0.2]}><meshStandardMaterial color="#facc15" emissive="#facc15" /></Sphere>
            </Trail>
        </group>
    );
}

export const LorentzForceScene: React.FC<{ bField: number; velocity: number; charge: number; setSimData: (s: string) => void }> = (props) => {
    return (
        <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
            <color attach="background" args={['#0f172a']} />
            <ambientLight intensity={1} />
            <Grid infiniteGrid />
            {/* B-Field Arrows */}
            {[...Array(5)].map((_, i) => (
                <group key={i} position={[(i-2)*2, 0, (i-2)*2]}>
                    <arrowHelper args={[new THREE.Vector3(0,1,0), new THREE.Vector3(0,0,0), 2, 0x3b82f6]} />
                </group>
            ))}
            <Particle {...props} />
            <OrbitControls makeDefault />
        </Canvas>
    );
};