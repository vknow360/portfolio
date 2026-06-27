import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cloud, Clouds } from '@react-three/drei';
import * as THREE from 'three';

export default function Nebula() {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <Clouds material={THREE.MeshBasicMaterial}>
        <Cloud segments={40} bounds={[20, 2, 20]} volume={10} color="#7c5bf5" opacity={0.1} position={[15, 0, -25]} />
        <Cloud segments={40} bounds={[20, 2, 20]} volume={10} color="#ff6b9d" opacity={0.1} position={[-20, 5, -45]} />
        <Cloud segments={40} bounds={[20, 2, 20]} volume={10} color="#00d4ff" opacity={0.1} position={[5, -10, -65]} />
      </Clouds>
    </group>
  );
}
