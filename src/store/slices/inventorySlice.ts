// src/store/slices/inventorySlice.ts
export const createInventorySlice = (set: any) => ({
  items: [],
  addItem: (item: any) => set((state: any) => ({ 
    items: [...state.items, item] 
  })),
  removeItem: (id: string) => set((state: any) => ({
    items: state.items.filter((i: any) => i.id !== id)
  })),
});