import * as T from "three";
import { doors } from "../content/site";

function arch(r: number, base: number) {
  const shape = new T.Shape();
  shape.moveTo(-r, base);
  shape.lineTo(-r, 1.52);
  shape.absarc(0, 1.52, r, Math.PI, 0, true);
  shape.lineTo(r, base);
  shape.closePath();
  return shape;
}
function archSolid(
  radius: number,
  base: number,
  depth: number,
  material: T.Material,
) {
  return new T.Mesh(
    new T.ExtrudeGeometry(arch(radius, base), {
      depth,
      bevelSegments: 3,
      bevelSize: 0.009,
      bevelThickness: 0.009,
      curveSegments: 36,
    }),
    material,
  );
}
function makeDoor(color: string, index: number) {
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(26, 1, 0.1, 30);
  camera.position.set(0, 1.07, 5.25);
  camera.lookAt(0, 1.07, 0);
  const paint = (color: string, shade = 1) =>
    new T.MeshStandardMaterial({
      color: new T.Color(color).multiplyScalar(shade),
      roughness: 0.48,
    });
  const gold = new T.MeshStandardMaterial({
    color: 0xffce81,
    roughness: 0.26,
    metalness: 0.37,
  });
  const wood = paint(color, 0.82),
    trim = paint(color, 1.18),
    shadow = paint(color, 0.22);
  // Use local object positions to give the panels continuous grain and a soft edge shadow.
  wood.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "varying vec3 vPanel;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvPanel = position;",
      );
    shader.fragmentShader =
      "varying vec3 vPanel;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
 #include <color_fragment>
 float x=vPanel.x + .006*sin(4.*vPanel.y+3.*vPanel.x);
 float grain=sin(x*295.)*.017+sin(x*701.+sin(vPanel.y*5.))*.019;
 float edge=1.-.24*smoothstep(.22,.47,abs(vPanel.x));
 diffuseColor.rgb*=edge*(.75+grain+.17*vPanel.y);
 `,
      );
  };
  const frame = archSolid(0.61, 0, 0.14, shadow);
  frame.position.z = -0.16;
  scene.add(frame);
  const lining = archSolid(0.582, 0.005, 0.14, trim);
  lining.position.z = -0.12;
  scene.add(lining);
  const sky = new T.MeshBasicMaterial({ color });
  const threshold = new T.PointLight(0xffedcc, 0, 3.8);
  threshold.position.set(0.47, 0.95, 0.46);
  scene.add(threshold);
  const opening = archSolid(0.527, 0.013, 0.04, sky);
  opening.position.z = 0.002;
  scene.add(opening);
  const hinge = new T.Group();
  hinge.position.set(-0.505, 0, 0.095);
  const door = new T.Group();
  door.position.x = 0.505;
  hinge.add(door);
  scene.add(hinge);
  const slab = archSolid(0.505, 0.02, 0.055, wood);
  door.add(slab);
  const inset = archSolid(0.432, 0.108, 0.015, shadow);
  inset.position.z = 0.055;
  door.add(inset);
  const panel = archSolid(0.414, 0.125, 0.02, wood);
  panel.position.z = 0.07;
  door.add(panel);
  function box(
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    mat: T.Material,
    parent: T.Object3D = door,
  ) {
    const obj = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  }
  box(0.75, 0.49, 0.025, 0, 0.423, 0.103, trim);
  box(0.717, 0.457, 0.03, 0, 0.423, 0.109, wood);
  box(0.76, 0.035, 0.038, 0, 0.714, 0.109, shadow);
  box(0.76, 0.024, 0.038, 0, 0.734, 0.11, trim);
  for (const y of [0.23, 1.25]) box(0.04, 0.14, 0.065, -0.504, y, 0.05, gold);
  box(0.49, 0.19, 0.032, 0, 1.48, 0.117, gold);
  const plate = document.createElement("canvas");
  plate.width = 512;
  plate.height = 180;
  const ctx = plate.getContext("2d")!;
  ctx.fillStyle = "#ffdc96";
  ctx.fillRect(0, 0, 512, 180);
  ctx.strokeStyle = "#754518";
  ctx.lineWidth = 5;
  ctx.strokeRect(12, 12, 488, 156);
  ctx.font = "bold 80px Georgia";
  ctx.textAlign = "center";
  ctx.fillStyle = "#48270e";
  ctx.fillText("0" + (index + 1), 256, 118);
  const texture = new T.CanvasTexture(plate);
  texture.colorSpace = T.SRGBColorSpace;
  const label = new T.Mesh(
    new T.PlaneGeometry(0.475, 0.17),
    new T.MeshBasicMaterial({ map: texture }),
  );
  label.position.set(0, 1.48, 0.135);
  door.add(label);
  const lever = new T.Group();
  lever.position.set(0.335, 0.924, 0.155);
  door.add(lever);
  box(0.079, 0.207, 0.04, 0.335, 0.878, 0.124, gold);
  box(0.024, 0.05, 0.01, 0.335, 0.826, 0.151, shadow);
  box(0.226, 0.038, 0.057, -0.091, 0, 0.041, gold, lever);
  const pivot = new T.Mesh(new T.SphereGeometry(0.044, 24, 16), gold);
  lever.add(pivot);
  const key = new T.DirectionalLight(0xfff0d7, 1.45);
  key.position.set(-3, 5, 4);
  const rim = new T.DirectionalLight(0xc9e6ff, 0.7);
  rim.position.set(4, 2, 1);
  scene.add(key, rim, new T.HemisphereLight(0xe4efff, 0x927c86, 0.76));
  const spot = new T.PointLight(0xfff2d4, 3.8, 5);
  spot.position.set(-0.58, 2.27, 1.35);
  scene.add(spot);
  return { scene, camera, hinge, lever, sky, texture, threshold };
}

// Reuse one WebGL context. Only redraw a door while its hinge is in motion.
export function initDoors(nodes: HTMLCanvasElement[]) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(480, 600, false);
  const models = doors.map((d, i) => makeDoor(d.color, i));
  const background = new T.Color();
  const warm = new T.Color("#fff7e2");
  const frames = nodes.map(() => 0);
  const progress = nodes.map(() => 0);
  function draw(i: number, value: number) {
    const { scene, camera, hinge, lever, sky, threshold } = models[i];
    threshold.intensity = 0.44 * Math.sin(value * Math.PI);
    hinge.rotation.y = -value * 1.52;
    lever.rotation.z = Math.min(value * 6, 1) * 0.43;
    camera.position.z = 5.25 - Math.max(0, value - 0.35) * 4.85;
    camera.aspect = 0.8;
    camera.updateProjectionMatrix();
    sky.color
      .set(doors[i].color)
      .lerp(warm, Math.min(1, value * 1.6))
      .lerp(background, Math.pow(value, 3));
    renderer.render(scene, camera);
    const ctx = nodes[i].getContext("2d")!;
    ctx.clearRect(0, 0, 480, 600);
    ctx.drawImage(renderer.domElement, 0, 0);
    progress[i] = value;
  }
  models.forEach((_, i) => draw(i, 0));
  return {
    jump: draw,
    move(i: number, end: number, duration = 420) {
      background.set(
        getComputedStyle(document.documentElement)
          .getPropertyValue("--bg")
          .trim(),
      );
      cancelAnimationFrame(frames[i]);
      const start = performance.now(),
        from = progress[i];
      const tick = (now: number) => {
        const t = Math.max(0, Math.min(1, (now - start) / duration));
        draw(i, from + (end - from) * (t * t * (3 - 2 * t)));
        if (t < 1) frames[i] = requestAnimationFrame(tick);
      };
      frames[i] = requestAnimationFrame(tick);
    },
    dispose() {
      frames.forEach(cancelAnimationFrame);
      models.forEach(({ scene, texture }) => {
        texture.dispose();
        scene.traverse((obj) => {
          if (obj instanceof T.Mesh) {
            obj.geometry.dispose();
            obj.material.dispose();
          }
        });
      });
      renderer.dispose();
    },
  };
}
