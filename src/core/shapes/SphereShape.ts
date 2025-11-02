import type { Shape } from "./Shape";

export class SphereShape implements Shape {
  type = "sphere";
  radius: number;
  constructor(radius: number) {
    this.radius = radius;
  }
}
