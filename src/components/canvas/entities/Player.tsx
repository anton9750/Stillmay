'use client';
import { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { useKeyboard } from '@/store/useKeyboard';
import * as THREE from 'three';

export const Player = () => {
  const { scene } = useThree();
  const meshRef = useRef<THREE.Mesh | null>(null);
  const velocity = new THREE.Vector3(0, 0, 0);

  useEffect(() => {
    // Manually create the Three.js objects
    const geometry = new THREE.CapsuleGeometry(0.5, 1, 4, 8);
    const material = new THREE.MeshStandardMaterial({ color: "royalblue" });
    const mesh = new THREE.Mesh(geometry, material);
    
    meshRef.current = mesh;
    scene.add(mesh);

    // Cleanup when component unmounts
    return () => {
      scene.remove(mesh);
      geometry.dispose();
      material.dispose();
    };
  }, [scene]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    const { forward, backward, left, right } = useKeyboard.getState();

    velocity.z = forward ? -5 : backward ? 5 : 0;
    velocity.x = left ? -5 : right ? 5 : 0;

    meshRef.current.position.addScaledVector(velocity, delta);
  });

  return null;
};