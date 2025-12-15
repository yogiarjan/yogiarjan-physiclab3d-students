
import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Cylinder, Sphere, OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';

const Racer: React.FC<{ 
    type: 'sphere' | 'cylinder' | 'ring'; 
    zPos: number; 
    angle: number; 
    trigger: number; 
    setSimData: (s: string) => void; 
}> = ({ type, zPos, angle, trigger, setSimData }) => {
    const meshRef = useRef<THREE.Group>(null);
    const [pos, setPos] = useState(0);
    const [vel, setVel] = useState(0);
    const [finished, setFinished] = useState(false);

    // Inertia coefficients (k)
    // Sphere: 2/5 = 0.4
    // Cylinder: 1/2 = 0.5
    // Ring: 1 = 1.0
    // a = g*sin(theta) / (1 + k)
    const k = type === 'sphere' ? 0.4 : type === 'cylinder' ? 0.5 : 1.0;
    const name = type === 'sphere' ? 'Solid Sphere' : type === 'cylinder' ? 'Solid Cylinder' : 'Hollow Ring';

    useEffect(() => {
        setPos(0);
        setVel(0);
        setFinished(false);
    }, [trigger, angle]);

    useFrame((_, delta) => {
        if (finished) return;

        const rad = (angle * Math.PI) / 180;
        const g = 9.8;
        const accel = (g * Math.sin(rad)) / (1 + k);

        const newVel = vel + accel * delta;
        const newPos = pos + newVel * delta;

        if (newPos > 10) {
            setFinished(true);
            setSimData(`${name} finished! It has inertia factor k=${k}. Lower k means faster acceleration.`);
        } else {
            setVel(newVel);
            setPos(newPos);
        }

        if (meshRef.current) {
            // Position along slope
            const x = newPos * Math.cos(rad);
            const y = -newPos * Math.sin(rad) + 5; // Start high
            meshRef.current.position.set(x - 5, y, zPos);
            // Rotation
            meshRef.current.rotation.z -= newVel * delta; // Roll
        }
    });

    const color = type === 'sphere' ? '#ef4444' : type === 'cylinder' ? '#3b82f6' : '#22c55e';

    return (
        <group ref={meshRef}>
            {type === 'sphere' && <Sphere args={[0.5]}><meshStandardMaterial color={color} /></Sphere>}
            {type === 'cylinder' && <Cylinder args={[0.5, 0.5, 1]} rotation={[Math.PI/2, 0, 0]}><meshStandardMaterial color={color} /></Cylinder>}
            {type === 'ring' && <mesh rotation={[Math.PI/2, 0, 0]}><torusGeometry args={[0.4, 0.1, 16, 32]} /><meshStandardMaterial color={color} /></mesh>}
            <Text position={[0, 0.8, 0]} fontSize={0.3} color="white">{name}</Text>
        </group>
    );
};

export const RollingRaceScene: React.FC<{ angle: number; trigger: number; setSimData: (s: string) => void }> = ({ angle, trigger, setSimData }) => {
    const rad = (angle * Math.PI) / 180;
    return (
        <Canvas shadows camera={{ position: [0, 5, 15], fov: 45 }}>
            <color attach="background" args={['#0f172a']} />
            <ambientLight intensity={1} />
            <pointLight position={[10, 10, 10]} />
            
            {/* Ramp */}
            <group rotation={[0, 0, -rad]} position={[-5, 5, 0]}>
                 <Box args={[20, 0.2, 8]} position={[5, -0.6, 0]}>
                     <meshStandardMaterial color="#475569" />
                 </Box>
            </group>

            <Racer type="sphere" zPos={-2} angle={angle} trigger={trigger} setSimData={setSimData} />
            <Racer type="cylinder" zPos={0} angle={angle} trigger={trigger} setSimData={setSimData} />
            <Racer type="ring" zPos={2} angle={angle} trigger={trigger} setSimData={setSimData} />

            <OrbitControls makeDefault />
        </Canvas>
    );
};
