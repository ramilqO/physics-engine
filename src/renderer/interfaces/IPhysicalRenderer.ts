import type { IPhysicalBody } from "../../core/types/interfaces";

export interface IPhysicsRenderer {
  render(bodies: IPhysicalBody[]): void;
}
