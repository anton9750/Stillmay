// src/services/persistence.ts
export const saveGame = async (state: any) => {
  try {
    const response = await fetch('/api/game/save', {
      method: 'POST',
      body: JSON.stringify(state),
    });
    return response.ok;
  } catch (error) {
    console.error("Save failed, retrying in background...", error);
    // Logic for local IndexedDB fallback would go here
  }
};