import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import StarField from './StarField';
import Planets from './Planets';
import CameraRig from './CameraRig';
import Nebula from './Nebula';
import PostProcessing from './PostProcessing';
import { usePerformanceTier } from '../hooks/usePerformanceTier';

export default function GalaxyCanvas() {
  const perfTier = usePerformanceTier();

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1 }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={perfTier === 'high' ? [1, 2] : 1}
        gl={{ antialias: perfTier === 'high', powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#0a0a0f']} />
        
        <Suspense fallback={null}>
          <StarField count={perfTier === 'high' ? 8000 : (perfTier === 'medium' ? 4000 : 2000)} />
          <Planets />
          {perfTier !== 'low' && <Nebula />}
          <CameraRig />
          {perfTier !== 'low' && <PostProcessing />}
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
