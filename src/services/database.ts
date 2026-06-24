export const saveGameData = async (data: any) => {
  const response = await fetch('/api/save', { 
    method: 'POST', 
    body: JSON.stringify(data) 
  });
  return response.ok;
};