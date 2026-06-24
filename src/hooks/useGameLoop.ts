import { useFrame } from '@react-three/fiber';
import { GameManager } from '@/core/gameManager';

export const useGameLoop = () => {
  useFrame((state, delta) => {
    GameManager.tick(delta);
  });
};