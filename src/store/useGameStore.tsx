import { create } from 'zustand';

import { createInventorySlice } from './slices/inventorySlice';

export const useGameStore = create<any>((set) => ({

  ...createInventorySlice(set),
  // Add other slices (world, auth, etc.) here as you expand
}));