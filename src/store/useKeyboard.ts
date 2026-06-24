import { create } from 'zustand';

interface KeyboardState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  setKeys: (key: string, value: boolean) => void;
}

export const useKeyboard = create<KeyboardState>((set) => ({
  forward: false,
  backward: false,
  left: false,
  right: false,
  setKeys: (key: string, value: boolean) => 
    set((state) => ({ ...state, [key]: value })),
}));