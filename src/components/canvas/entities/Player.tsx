'use client';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useKeyboard } from '@/store/useKeyboard';
import { Vector3, Mesh } from 'three';

export const Player = () => {
  // Fixed: useRef now accepts 'null' as the initial value
  const mesh = useRef<Mesh>(null);
  const velocity = new Vector3(0, 0, 0);
  
  useFrame((state, delta) => {
    const { forward, backward, left, right } = useKeyboard.getState();
    
    // Safety check: ensure mesh.current exists before accessing position
    if (!mesh.current) return;

    // Movement logic
    if (forward) velocity.z = -2;
    else if (backward) velocity.z = 2;
    else velocity.z = 0;

    if (left) velocity.x = -2;
    else if (right) velocity.x = 2;
    else velocity.x = 0;

    mesh.current.position.addScaledVector(velocity, delta);
  });

  return (
    <mesh ref={mesh}>
      <capsuleGeometry args={[0.5, 1, 4, 8]} />
      <meshStandardMaterial color="royalblue" />
    </mesh>
  );
};