import type { IPhysicalBody } from "../types/interfaces";
import type { Vector3D } from "../types/Vector3D";

export interface Force {
  apply(body: IPhysicalBody): Vector3D;
}
