import { PerspectiveCamera } from "three";
import { HERO_JAR_REGION } from "./hero-region";

/**
 * The hero scenery is a pre-rendered image and the jar is live 3D. Both use
 * this camera, so the jar always lands in the clearing left for it.
 */
export const HERO_STAGE = { width: 2880, height: 1800 } as const;

export { HERO_JAR_REGION };

export function createHeroCamera() {
  const camera = new PerspectiveCamera(26, HERO_STAGE.width / HERO_STAGE.height, 0.1, 60);
  camera.position.set(0, 1.5, 10.03);
  camera.lookAt(0, 0.95, 0);
  return camera;
}

export function cropToJarRegion(camera: PerspectiveCamera) {
  const { width, height } = HERO_STAGE;
  const r = HERO_JAR_REGION;
  camera.setViewOffset(width, height, r.left * width, r.top * height, r.width * width, r.height * height);
}
