import { BodyFactory } from "./core/bodies/BodyFactory";
import { PhysicsWorld } from "./physics/PhysicsWorld";
import { ThreeJsRenderer } from "./renderer/adapters/ThreeJSRenderer";

const world = new PhysicsWorld();
const renderer = new ThreeJsRenderer();

const body1 = BodyFactory.createSphere(
  "body1",
  1000,
  { x: 0, y: 0, z: 0 },
  { x: 0, y: 0, z: 0 }
);
const body2 = BodyFactory.createSphere(
  "body2",
  1000,
  { x: 10, y: 0, z: 0 },
  { x: 0, y: 1, z: 0 }
);

world.addBody(body1);
world.addBody(body2);

setInterval(() => {
  world.step(0.016);
  renderer.render(world.bodies);
}, 16);
