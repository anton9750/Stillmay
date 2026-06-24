// src/app/page.tsx
import { GameCanvas } from '@/components/canvas/GameCanvas';

export default function Page() {
  return (
    <main style={{ width: '100vw', height: '100vh' }}>
      <GameCanvas />
    </main>
  );
}