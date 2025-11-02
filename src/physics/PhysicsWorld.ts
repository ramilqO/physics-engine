import { ForceRegistry } from "../core/forces/ForceRegistry";
import type { IPhysicalBody } from "../core/types/interfaces";

export class PhysicsWorld {
  bodies: IPhysicalBody[] = [];
  /**
   * Adds a body to the physics world.
   * @param body The body to add.
   */
  addBody(body: IPhysicalBody) {
    this.bodies.push(body);
  }
  /**
   * Advances the physics simulation by a given time step.
   * @param delta Time step in seconds.
   */
  step(delta: number) {
    const accels = ForceRegistry.applyGravity(this.bodies);
    for (const body of this.bodies) {
      const a = accels[body.id];
      
      body.velocity.x += a.x * delta;
      body.velocity.y += a.y * delta;
      body.velocity.z += a.z * delta;
      body.update(delta);
    }
  }
}
