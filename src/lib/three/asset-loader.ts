// src/lib/three/asset-loader.ts
import { useGLTF } from '@react-three/drei';

export const preloadAssets = (urls: string[]) => {
  urls.forEach((url) => useGLTF.preload(url));
};