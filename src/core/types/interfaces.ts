import type { Vector3D } from "./Vector3D";

export interface IPhysicalBody {
  id: string;
  mass: number;
  position: Vector3D;
  velocity: Vector3D;
  update(dt: number): void;
}
