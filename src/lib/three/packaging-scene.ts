import { ACESFilmicToneMapping, DirectionalLight, Mesh, PerspectiveCamera, Scene, WebGLRenderer, type Material } from "three";
import { cropToJarRegion, createHeroCamera } from "./hero-stage";
import { createPackaging, createStudioEnvironment, type PackagingOptions } from "./product-models";

export interface PackagingScene {
  /** Turns the pack towards an angle, easing into place. */
  turnTo(radians: number): void;
  dispose(): void;
}

function createProductCamera(kind: PackagingOptions["kind"]) {
  const wide = kind === "jar" || kind === "low-jar";
  const camera = new PerspectiveCamera(20, 0.8, 0.1, 50);
  camera.position.set(0, 2.1, wide ? 9.2 : 9.4);
  camera.lookAt(0, wide ? 0.74 : 1.36, 0);
  return camera;
}

/** Draws only while the pack is turning or its box changes size, so it is idle at rest. */
export function mountPackagingScene(canvas: HTMLCanvasElement, options: PackagingOptions, view: "hero" | "product"): PackagingScene {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new Scene();
  const environment = createStudioEnvironment(renderer);
  scene.environment = environment;
  scene.environmentIntensity = 0.9;
  const key = new DirectionalLight("#eaf5dc", 1.6);
  key.position.set(-3, 6, 5);
  const rim = new DirectionalLight("#bcd8c2", 1.2);
  rim.position.set(4, 4, -5);
  const pack = createPackaging(options);
  scene.add(key, rim, pack);

  const camera = view === "hero" ? createHeroCamera() : createProductCamera(options.kind);
  if (view === "hero") cropToJarRegion(camera);

  let target = 0;
  let frame = 0;
  const draw = () => {
    frame = 0;
    const gap = target - pack.rotation.y;
    pack.rotation.y = Math.abs(gap) < 0.0008 ? target : pack.rotation.y + gap * 0.075;
    renderer.render(scene, camera);
    if (pack.rotation.y !== target) frame = requestAnimationFrame(draw);
  };
  const requestDraw = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };

  const resize = () => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.render(scene, camera);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  return {
    turnTo(radians) {
      target = radians;
      requestDraw();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      environment.dispose();
      scene.traverse((object) => {
        if (!(object instanceof Mesh)) return;
        object.geometry.dispose();
        const material = object.material as Material & { map?: { dispose(): void } | null };
        material.map?.dispose();
        material.dispose();
      });
      renderer.dispose();
    },
  };
}
