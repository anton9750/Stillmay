'use client';
import { useEffect } from 'react';
import { useKeyboard } from '@/store/useKeyboard';

export const InputListener = () => {
  const setKeys = useKeyboard((state) => state.setKeys);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'w') setKeys('forward', true);
      if (e.key === 's') setKeys('backward', true);
      if (e.key === 'a') setKeys('left', true);
      if (e.key === 'd') setKeys('right', true);
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'w') setKeys('forward', false);
      if (e.key === 's') setKeys('backward', false);
      if (e.key === 'a') setKeys('left', false);
      if (e.key === 'd') setKeys('right', false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [setKeys]);

  return null; // This component doesn't render anything
};