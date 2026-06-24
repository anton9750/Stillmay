'use client';
import { Canvas } from '@react-three/fiber';
import { Player } from './entities/Player';
import { InputListener } from './InputListener';

export const GameCanvas = () => {
  return (
    <Canvas camera={{ position: [0, 5, 10], fov: 45 }}>
      {/* Lights */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} />
      
      {/* Game Logic & Entities */}
      <InputListener />
      <Player />
    </Canvas>
  );
};