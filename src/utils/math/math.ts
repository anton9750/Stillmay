export const getDistance = (a: [number, number], b: [number, number]) => 
  Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2);