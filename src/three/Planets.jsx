import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { cameraPathPoints } from './CameraRig';

export default function Planets() {
  return (
    <group>
      {/* Hero: Glowing Sun/Star */}
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2} position={[0, 0, -2]}>
        <Sphere args={[1.5, 64, 64]}>
          <MeshDistortMaterial 
            color="#ffda8b" 
            emissive="#ff6b9d" 
            emissiveIntensity={2} 
            distort={0.4} 
            speed={2} 
            toneMapped={false}
          />
        </Sphere>
      </Float>

      {/* About: Earth-like */}
      <Float speed={1} rotationIntensity={1.5} floatIntensity={1.5} position={[10, 2, -18]}>
        <Sphere args={[2, 32, 32]}>
          <meshStandardMaterial color="#00d4ff" roughness={0.7} metalness={0.1} wireframe />
        </Sphere>
      </Float>

      {/* Projects: Ringed Planet */}
      <group position={[-15, -4, -38]}>
        <Float speed={2} rotationIntensity={2} floatIntensity={1}>
          <Sphere args={[1.8, 32, 32]}>
            <meshStandardMaterial color="#7c5bf5" roughness={0.4} />
          </Sphere>
          {/* Ring */}
          <mesh rotation={[-Math.PI / 2.5, 0, 0]}>
            <torusGeometry args={[3, 0.4, 16, 100]} />
            <meshStandardMaterial color="#00d4ff" transparent opacity={0.6} wireframe />
          </mesh>
        </Float>
      </group>

      {/* Skills: Crystal Cluster */}
      <Float speed={2.5} rotationIntensity={3} floatIntensity={2} position={[20, 5, -58]}>
        <mesh>
          <icosahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial color="#ff6b9d" flatShading roughness={0.1} metalness={0.8} />
        </mesh>
      </Float>

      {/* Experience: Spiral Galaxy Center */}
      <Float speed={1} rotationIntensity={0.5} floatIntensity={1} position={[-10, -2, -78]}>
        <Sphere args={[2.5, 32, 32]}>
          <MeshDistortMaterial color="#ffffff" emissive="#7c5bf5" emissiveIntensity={1} distort={0.2} speed={1} wireframe />
        </Sphere>
      </Float>

      {/* Contact: Space Station Geometric */}
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1} position={[0, 0, -98]}>
        <mesh>
          <octahedronGeometry args={[2, 1]} />
          <meshStandardMaterial color="#0a0a0f" emissive="#00d4ff" emissiveIntensity={0.5} wireframe />
        </mesh>
      </Float>

      {/* Lights */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
      <directionalLight position={[-10, -10, -10]} intensity={0.5} color="#7c5bf5" />
    </group>
  );
}
