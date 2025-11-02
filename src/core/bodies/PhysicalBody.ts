import type { IPhysicalBody } from "../types/interfaces";
import type { Vector3D } from "../types/Vector3D";

export class PhysicalBody implements IPhysicalBody {
  id: string;
  mass: number;
  position: Vector3D;
  velocity: Vector3D;

  constructor(
    id: string,
    mass: number,
    position: Vector3D,
    velocity: Vector3D
  ) {
    this.id = id;
    this.mass = mass;
    this.position = { ...position };
    this.velocity = { ...velocity };
  }

  update(dt: number) {
    this.position.x += this.velocity.x * dt;
    this.position.y += this.velocity.y * dt;
    this.position.z += this.velocity.z * dt;
  }
}
