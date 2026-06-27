import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Points for the camera to follow through space
export const cameraPathPoints = [
  new THREE.Vector3(0, 0, 5),      // Hero
  new THREE.Vector3(10, 2, -15),   // About
  new THREE.Vector3(-15, -4, -35), // Projects
  new THREE.Vector3(20, 5, -55),   // Skills
  new THREE.Vector3(-10, -2, -75), // Experience
  new THREE.Vector3(0, 0, -95),    // Contact
  new THREE.Vector3(0, 0, -100)    // End buffer
];

export default function CameraRig() {
  const { camera } = useThree();
  const progressRef = useRef(0);
  const lookAtRef = useRef(new THREE.Vector3());

  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3(cameraPathPoints, false, 'centripetal', 0.5);
  }, []);

  useEffect(() => {
    // Setup ScrollTrigger to update progressRef
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '#root',
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          progressRef.current = self.progress;
        }
      });
    });

    return () => ctx.revert();
  }, []);

  useFrame(() => {
    // Current point on curve based on scroll (max 0.99 to allow lookAt point ahead)
    const t = Math.min(progressRef.current, 0.99);
    
    // Get position on curve
    const position = curve.getPointAt(t);
    
    // Lerp camera position for smoothness
    camera.position.lerp(position, 0.1);

    // Look a little bit ahead on the curve
    const lookAtT = Math.min(t + 0.05, 1.0);
    const lookAtTarget = curve.getPointAt(lookAtT);
    lookAtRef.current.lerp(lookAtTarget, 0.1);
    
    camera.lookAt(lookAtRef.current);
  });

  return null;
}
