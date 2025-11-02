export interface Vector3D {
  x: number;
  y: number;
  z: number;
}
export function zeroVector(): Vector3D {
  return { x: 0, y: 0, z: 0 };
}
