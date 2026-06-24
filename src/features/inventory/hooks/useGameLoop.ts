import { useFrame } from '@react-three/fiber';
export const useGameLoop = (callback: (delta: number) => void) => {
  useFrame((state, delta) => {
    callback(delta);
  });
};