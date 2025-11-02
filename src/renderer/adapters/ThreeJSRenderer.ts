import type { IPhysicalBody } from "../../core/types/interfaces";
import type { IPhysicsRenderer } from "../interfaces/IPhysicalRenderer";

export class ThreeJsRenderer implements IPhysicsRenderer {
  /**
   * Renders the given bodies using Three.js.
   * @param bodies Array of bodies to render.
   */
  render(bodies: IPhysicalBody[]) {
    // Здесь будет интеграция с three.js
    console.log("[ThreeJsRenderer] Bodies:", bodies);
  }
}
