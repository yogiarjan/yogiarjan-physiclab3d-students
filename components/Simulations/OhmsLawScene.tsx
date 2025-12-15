
import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Cylinder, Box, Sphere, OrbitControls, Text, Line } from '@react-three/drei';
import * as THREE from 'three';

const Circuit: React.FC<{ voltage: number; resistance: number; setSimData: (s: string) => void }> = ({ voltage, resistance, setSimData }) => {
    const current = voltage / resistance;
    const power = voltage * current;
    
    // Bulb brightness roughly log scale or linear clamping
    const intensity = Math.min(power / 10, 2); 
    const colorVal = Math.min(power / 50, 1);
    const bulbColor = new THREE.Color().lerpColors(new THREE.Color('#333'), new THREE.Color('#fbbf24'), colorVal);

    useEffect(() => {
        setSimData(`Voltage: ${voltage}V. Resistance: ${resistance}Ω. Current (I=V/R): ${current.toFixed(2)}A. Power (P=VI): ${power.toFixed(2)}W.`);
    }, [voltage, resistance]);

    return (
        <group>
            {/* Battery */}
            <group position={[-3, 0, 0]}>
                <Box args={[1, 2, 1]}><meshStandardMaterial color="#000" /></Box>
                <Cylinder args={[0.2, 0.2, 0.5]} position={[0, 1.25, 0]}><meshStandardMaterial color="#ccc" /></Cylinder>
                <Text position={[-0.8, 0, 0]} rotation={[0,0,Math.PI/2]} fontSize={0.5}>{voltage}V</Text>
            </group>

            {/* Wires */}
            <Line points={[[ -3, 1.5, 0 ], [ -3, 3, 0 ], [ 3, 3, 0 ], [ 3, 1.5, 0 ]]} color="#fbbf24" lineWidth={4} />
            <Line points={[[ -3, -1, 0 ], [ -3, -3, 0 ], [ 0, -3, 0 ]]} color="#fbbf24" lineWidth={4} />
            <Line points={[[ 3, -1, 0 ], [ 3, -3, 0 ], [ 0, -3, 0 ]]} color="#fbbf24" lineWidth={4} />

            {/* Resistor (Generic block at bottom) */}
            <Box position={[0, -3, 0]} args={[2, 0.5, 0.5]}>
                 <meshStandardMaterial color="#ef4444" />
            </Box>
            <Text position={[0, -3.5, 0]} fontSize={0.4}>{resistance}Ω</Text>

            {/* Lightbulb */}
            <group position={[3, 0, 0]}>
                <Sphere args={[1, 32, 32]}>
                    <meshStandardMaterial color={bulbColor} emissive={bulbColor} emissiveIntensity={intensity} />
                </Sphere>
                <pointLight intensity={intensity} distance={10} color="#fbbf24" />
                <Cylinder args={[0.5, 0.5, 1]} position={[0, -1, 0]}><meshStandardMaterial color="#666" /></Cylinder>
            </group>
            
            {/* Electrons visualization (dots moving) */}
            <ElectronFlow current={current} path={1} />
        </group>
    );
};

const ElectronFlow: React.FC<{ current: number, path: number }> = ({ current }) => {
    // Visual candy: dots moving along the wire path
    // Simplified: Just rotating ring or moving particles
    const ref = useRef<THREE.Group>(null);
    useFrame((_, delta) => {
        if(ref.current) {
            // Speed prop to current
            ref.current.rotation.z -= delta * current * 0.5;
        }
    });
    
    // Just a loop of particles for now
    const particles = Array(10).fill(0).map((_, i) => {
        const angle = (i / 10) * Math.PI * 2;
        // Elliptical path approx mimicking wire rect
        const x = Math.cos(angle) * 3;
        const y = Math.sin(angle) * 3;
        return <Sphere key={i} args={[0.1]} position={[x, y, 0]}><meshBasicMaterial color="#3b82f6" /></Sphere>
    });

    return <group ref={ref}>{particles}</group>
}

export const OhmsLawScene: React.FC<{ voltage: number; resistance: number; setSimData: (s: string) => void }> = (props) => {
    return (
        <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
            <color attach="background" args={['#0f172a']} />
            <ambientLight intensity={0.2} />
            <Circuit {...props} />
            <OrbitControls makeDefault />
        </Canvas>
    );
};
