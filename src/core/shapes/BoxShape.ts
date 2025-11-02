import type { Shape } from "./Shape";

export class BoxShape implements Shape {
  type = "box";
  width: number;
  height: number;
  depth: number;
  constructor(width: number, height: number, depth: number) {
    this.width = width;
    this.height = height;
    this.depth = depth;
  }
}
