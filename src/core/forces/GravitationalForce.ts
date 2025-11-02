import type { IPhysicalBody } from "../types/interfaces";
import type { Vector3D } from "../types/Vector3D";

export class GravitationalForce {
  static G = 6.6743e-11;
  static compute(a: IPhysicalBody, b: IPhysicalBody): Vector3D {
    const dx = b.position.x - a.position.x;
    const dy = b.position.y - a.position.y;
    const dz = b.position.z - a.position.z;
    const distSq = dx * dx + dy * dy + dz * dz;
    const dist = Math.sqrt(distSq) || 1e-8;
    const forceMag = (this.G * a.mass * b.mass) / distSq;
    return {
      x: (forceMag * dx) / dist,
      y: (forceMag * dy) / dist,
      z: (forceMag * dz) / dist,
    };
  }
}
