import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Cylinder, OrbitControls, Line } from '@react-three/drei';
import * as THREE from 'three';

const WhirlingBall: React.FC<{ radius: number; speed: number; setSimData: (s: string) => void }> = ({ radius, speed, setSimData }) => {
    const groupRef = useRef<THREE.Group>(null);
    
    useFrame(({ clock }) => {
        const t = clock.getElapsedTime() * speed;
        if (groupRef.current) {
            groupRef.current.rotation.y = t;
        }
        
        if (Math.floor(t * 10) % 20 === 0) {
            const v = speed * radius;
            const f = (1 * v * v) / radius; // m=1
            setSimData(`Radius: ${radius}m. Angular Speed: ${speed} rad/s. Centripetal Force needed: ${f.toFixed(2)}N. Tension provides this force.`);
        }
    });

    return (
        <group>
             {/* Center Post */}
             <Cylinder args={[0.1, 0.1, 2]} position={[0, -1, 0]}><meshStandardMaterial color="gray"/></Cylinder>
             
             {/* Rotating Group */}
             <group ref={groupRef}>
                 <mesh position={[radius, 0, 0]}>
                     <sphereGeometry args={[0.5]} />
                     <meshStandardMaterial color="#ef4444" />
                 </mesh>
                 {/* String */}
                 <Line points={[new THREE.Vector3(0,0,0), new THREE.Vector3(radius, 0, 0)]} color="white" lineWidth={2} />
             </group>
        </group>
    );
}

export const CentripetalScene: React.FC<{ radius: number; speed: number; setSimData: (s: string) => void }> = (props) => {
    return (
        <Canvas camera={{ position: [0, 5, 10], fov: 50 }}>
            <color attach="background" args={['#0f172a']} />
            <ambientLight intensity={1} />
            <WhirlingBall {...props} />
            <gridHelper />
            <OrbitControls makeDefault />
        </Canvas>
    );
};
