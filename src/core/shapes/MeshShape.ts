import type { Shape } from "./Shape";

export class MeshShape implements Shape {
  type = "mesh";
  vertices: number[][];
  constructor(vertices: number[][]) {
    this.vertices = vertices;
  }
}
