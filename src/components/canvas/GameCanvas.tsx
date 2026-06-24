'use client'; // Required for R3F in App Router
import { Canvas } from '@react-three/fiber';
import { ReactNode } from 'react';

interface CanvasProps {
  children?: ReactNode;
}

export const GameCanvas = ({ children }: CanvasProps) => {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      {/* 1. Need light to see */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      
      {/* 2. Need objects to see */}
      <mesh>
        <boxGeometry />
        <meshStandardMaterial color="hotpink" />
      </mesh>
      
      {children}
    </Canvas>
  );
};