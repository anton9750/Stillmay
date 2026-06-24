import { Object3DNode, MaterialNode, GeometryNode } from '@react-three/fiber';
import * as THREE from 'three';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      mesh: Object3DNode<THREE.Mesh, typeof THREE.Mesh>;
      capsuleGeometry: GeometryNode<THREE.CapsuleGeometry, typeof THREE.CapsuleGeometry>;
      meshStandardMaterial: MaterialNode<THREE.MeshStandardMaterial, typeof THREE.MeshStandardMaterial>;
    }
  }
}