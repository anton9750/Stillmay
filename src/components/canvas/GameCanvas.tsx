'use client';
import { Canvas, useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import * as THREE from 'three';
import { Player } from './entities/Player';
import { InputListener } from './InputListener';

// This component uses direct Three.js objects instead of JSX tags
const SceneSetup = () => {
  const { scene } = useThree();

  useEffect(() => {
    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    const directional = new THREE.DirectionalLight(0xffffff, 1);
    directional.position.set(10, 10, 5);

    scene.add(ambient);
    scene.add(directional);

    return () => {
      scene.remove(ambient);
      scene.remove(directional);
    };
  }, [scene]);

  return null;
};

export const GameCanvas = () => {
  return (
    <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
      <SceneSetup />
      <InputListener />
      <Player />
    </Canvas>
  );
};