import React, { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const Block: React.FC<{ angle: number; friction: number; setSimData: (s: string) => void }> = ({ angle, friction, setSimData }) => {
    const blockRef = useRef<THREE.Mesh>(null);
    const [pos, setPos] = useState(0);
    const velocity = useRef(0);
    const rad = (angle * Math.PI) / 180;

    useEffect(() => {
        setPos(0);
        velocity.current = 0;
    }, [angle, friction]);

    useFrame((_, delta) => {
        // Physics
        const g = 9.8;
        const mass = 1;
        const F_gravity_parallel = mass * g * Math.sin(rad);
        const F_normal = mass * g * Math.cos(rad);
        const F_friction = friction * F_normal;
        
        let F_net = F_gravity_parallel - F_friction;
        if (F_net < 0) F_net = 0; // Friction doesn't push back up
        
        const acc = F_net / mass;
        
        velocity.current += acc * delta;
        setPos(p => {
             const np = p + velocity.current * delta;
             return np > 10 ? 0 : np; // Loop
        });

        if (blockRef.current) {
            blockRef.current.position.x = pos;
        }

        if (Math.random() < 0.05) {
            setSimData(`Angle: ${angle}°. Friction Coeff: ${friction}. Net Force: ${F_net.toFixed(2)}N. ${F_net > 0 ? "Sliding down." : "Stuck due to friction."}`);
        }
    });

    return (
        <group rotation={[0, 0, -rad]} position={[-4, 2, 0]}>
             {/* Plane */}
             <Box args={[15, 0.2, 2]} position={[5, -0.1, 0]}>
                 <meshStandardMaterial color="#64748b" />
             </Box>
             {/* Block */}
             <Box ref={blockRef} args={[1, 1, 1]} position={[0, 0.5, 0]}>
                 <meshStandardMaterial color="#ef4444" />
             </Box>
        </group>
    );
}

export const InclinedPlaneScene: React.FC<{ angle: number; friction: number; setSimData: (s: string) => void }> = (props) => {
    return (
        <Canvas shadows camera={{ position: [0, 0, 15], fov: 50 }}>
            <color attach="background" args={['#0f172a']} />
            <ambientLight intensity={1} />
            <pointLight position={[10, 10, 10]} />
            <Block {...props} />
            <OrbitControls makeDefault />
        </Canvas>
    );
};
