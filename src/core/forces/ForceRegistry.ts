import type { IPhysicalBody } from "../types/interfaces";
import { zeroVector, type Vector3D } from "../types/Vector3D";
import { GravitationalForce } from "./GravitationalForce";

export class ForceRegistry {
  static applyGravity(bodies: IPhysicalBody[]) {
    const forces: Record<string, Vector3D> = {};
    for (const a of bodies) {
      let total: Vector3D = zeroVector();
      for (const b of bodies) {
        if (a !== b) {
          const f = GravitationalForce.compute(a, b);
          total.x += f.x / a.mass;
          total.y += f.y / a.mass;
          total.z += f.z / a.mass;
        }
      }
      forces[a.id] = total;
    }
    
    return forces;
  }
}
