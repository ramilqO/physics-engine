import type { Vector3D } from "../types/Vector3D";
import { PhysicalBody } from "./PhysicalBody";

export class BodyFactory {
  /**
   * Creates a new spherical body.
   * @param id Unique identifier for the body.
   * @param mass Mass of the sphere.
   * @param position Initial position of the sphere.
   * @param velocity Initial velocity of the sphere.
   * @returns The created sphere body.
   */
  static createSphere(
    id: string,
    mass: number,
    position: Vector3D,
    velocity: Vector3D
  ): PhysicalBody {
    return new PhysicalBody(id, mass, position, velocity);
  }
}
