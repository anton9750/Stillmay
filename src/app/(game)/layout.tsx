// src/app/(game)/layout.tsx
'use client';
import { GameCanvas } from '@/components/canvas/GameCanvas'; // ✅ This will work perfectly
import { useGameLoop } from '@/hooks/useGameLoop';

export default function GameLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full h-screen">
      <GameLoopContainer />
      {children}
    </div>
  );
}

function GameLoopContainer() {
  useGameLoop();
  return null;
}