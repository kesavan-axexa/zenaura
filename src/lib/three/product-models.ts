import {
  CanvasTexture,
  Color,
  CylinderGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PMREMGenerator,
  PlaneGeometry,
  Scene,
  SRGBColorSpace,
  Vector2,
  type Texture,
  type WebGLRenderer,
} from "three";
import type { Packaging } from "@/types/product";

export interface PackagingOptions extends Packaging {
  brand: string;
  fontFamily: string;
}

const SEGMENTS = 128;

/** Outline of a solid of revolution with rounded bottom and top edges. */
function roundedProfile(radius: number, y0: number, y1: number, bottom: number, top: number) {
  const points: Vector2[] = [new Vector2(0.0001, y0)];
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * (Math.PI / 2);
    points.push(new Vector2(radius - bottom + Math.sin(a) * bottom, y0 + bottom - Math.cos(a) * bottom));
  }
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * (Math.PI / 2);
    points.push(new Vector2(radius - top + Math.cos(a) * top, y1 - top + Math.sin(a) * top));
  }
  points.push(new Vector2(0.0001, y1));
  return points;
}

function solid(points: Vector2[], material: MeshPhysicalMaterial) {
  return new Mesh(new LatheGeometry(points, SEGMENTS), material);
}

function plastic(color: string, roughness = 0.42) {
  return new MeshPhysicalMaterial({
    color: new Color(color),
    roughness,
    metalness: 0,
    clearcoat: 0.25,
    clearcoatRoughness: 0.45,
  });
}

function labelTexture({ brand, label, fontFamily, labelColor }: PackagingOptions, aspect: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = Math.round(1024 / aspect);
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = labelColor ?? "#e4eedc";
    ctx.letterSpacing = "18px";
    ctx.font = `400 128px ${fontFamily}`;
    // Letter spacing adds a trailing gap, so nudge right to stay centred.
    ctx.fillText(brand.toUpperCase(), 521, canvas.height * 0.48, 980);
    ctx.letterSpacing = "2px";
    ctx.font = `400 62px ${fontFamily}`;
    ctx.fillText(label, 513, canvas.height * 0.48 + 104, 940);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function addLabel(group: Group, o: PackagingOptions, radius: number, y: number, width: number) {
  const aspect = 2.4;
  const material = new MeshPhysicalMaterial({
    map: labelTexture(o, aspect),
    transparent: true,
    roughness: 0.6,
    depthWrite: false,
  });
  const arc = width / radius;
  const geometry = new CylinderGeometry(radius + 0.004, radius + 0.004, width / aspect, 64, 1, true, -arc / 2, arc);
  const mesh = new Mesh(geometry, material);
  mesh.position.y = y;
  mesh.renderOrder = 2;
  group.add(mesh);
}

/** Builds packaging that stands on y = 0, centred on the y axis. */
export function createPackaging(o: PackagingOptions): Group {
  const group = new Group();
  const body = plastic(o.bodyColor);
  const lid = plastic(o.lidColor, 0.36);

  switch (o.kind) {
    case "jar":
      group.add(solid(roundedProfile(1, 0, 1.0, 0.17, 0.02), body));
      group.add(solid(roundedProfile(0.95, 0.98, 1.05, 0.01, 0.01), lid));
      group.add(solid(roundedProfile(1.004, 1.025, 1.64, 0.015, 0.03), lid));
      addLabel(group, o, 1, 0.52, 0.92);
      break;
    case "low-jar":
      group.add(solid(roundedProfile(1.2, 0, 0.72, 0.16, 0.02), body));
      group.add(solid(roundedProfile(1.14, 0.7, 0.77, 0.01, 0.01), lid));
      group.add(solid(roundedProfile(1.204, 0.745, 1.12, 0.015, 0.035), lid));
      addLabel(group, o, 1.2, 0.37, 0.95);
      break;
    case "bottle":
      group.add(solid(roundedProfile(0.62, 0, 2.0, 0.1, 0.16), body));
      group.add(solid(roundedProfile(0.3, 1.98, 2.08, 0.01, 0.01), lid));
      group.add(solid(roundedProfile(0.36, 2.06, 2.62, 0.015, 0.03), lid));
      addLabel(group, o, 0.62, 1.0, 0.86);
      break;
    case "dropper": {
      group.add(solid(roundedProfile(0.6, 0, 1.55, 0.09, 0.2), body));
      group.add(solid(roundedProfile(0.27, 1.53, 1.64, 0.01, 0.01), lid));
      group.add(solid(roundedProfile(0.31, 1.62, 1.98, 0.012, 0.03), lid));
      const bulb = plastic("#1b2a22", 0.6);
      group.add(solid(roundedProfile(0.17, 1.96, 2.52, 0.02, 0.16), bulb));
      addLabel(group, o, 0.6, 0.78, 0.84);
      break;
    }
    case "pump": {
      group.add(solid(roundedProfile(0.68, 0, 2.05, 0.1, 0.2), body));
      group.add(solid(roundedProfile(0.3, 2.03, 2.3, 0.012, 0.03), lid));
      group.add(solid(roundedProfile(0.09, 2.28, 2.56, 0.01, 0.01), lid));
      group.add(solid(roundedProfile(0.24, 2.54, 2.7, 0.03, 0.05), lid));
      const spout = new Mesh(new CylinderGeometry(0.055, 0.07, 0.62, 32), lid);
      spout.rotation.z = Math.PI / 2 + 0.12;
      spout.position.set(-0.42, 2.6, 0);
      group.add(spout);
      addLabel(group, o, 0.68, 1.02, 0.94);
      break;
    }
  }
  return group;
}

/** Soft-box studio reflections, generated once so no HDR file is downloaded. */
export function createStudioEnvironment(renderer: WebGLRenderer): Texture {
  const scene = new Scene();
  scene.background = new Color("#0a130d");
  const panel = (color: string, power: number, w: number, h: number, x: number, y: number, z: number) => {
    const material = new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power) });
    const mesh = new Mesh(new PlaneGeometry(w, h), material);
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    scene.add(mesh);
  };
  panel("#eef6e6", 7, 5, 3, 0, 7, 2);
  panel("#e6f2dc", 5, 1.6, 7, -7, 1.5, 2.5);
  panel("#cfe3c4", 3, 1.2, 7, 7, 1.5, 1.5);
  panel("#8fae7c", 0.8, 9, 3, 0, 0.5, 9);
  const generator = new PMREMGenerator(renderer);
  const { texture } = generator.fromScene(scene, 0.03);
  generator.dispose();
  scene.traverse((object) => {
    if (object instanceof Mesh) {
      object.geometry.dispose();
      object.material.dispose();
    }
  });
  return texture;
}
