import {
  WebGLRenderer,
  PerspectiveCamera,
  Scene,
  Group,
  PointLight,
  AmbientLight,
  ExtrudeGeometry,
  Shape,
  Path,
  Mesh,
  MeshStandardMaterial,
} from "three";

export function mountSculpture(root, reduced) {
  const canvas = root.querySelector("canvas");
  let renderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
  } catch {
    return;
  }
  const touch = matchMedia("(pointer: coarse)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, touch ? 1 : 1.35));
  const scene = new Scene(),
    group = new Group();
  const camera = new PerspectiveCamera(33, 1, 0.1, 60);
  camera.position.z = 11;
  scene.add(group, new AmbientLight(0xfff4ea, 1.45));
  const key = new PointLight(0xffefe2, 120, 20);
  key.position.set(-3, 3, 5);
  scene.add(key);
  const rim = new PointLight(0xfff1eb, 75, 18);
  rim.position.set(3, -2, 4);
  scene.add(rim);
  const monogram = new Shape();
  monogram.moveTo(-1.8, -1.42);
  monogram.lineTo(-0.38, 1.65);
  monogram.lineTo(0.38, 1.65);
  monogram.lineTo(1.8, -1.42);
  monogram.lineTo(1.03, -1.42);
  monogram.lineTo(0.73, -0.77);
  monogram.lineTo(-0.73, -0.77);
  monogram.lineTo(-1.03, -1.42);
  monogram.closePath();

  const counter = new Path();
  counter.moveTo(0, 0.82);
  counter.lineTo(-0.47, -0.19);
  counter.lineTo(0.47, -0.19);
  counter.closePath();
  monogram.holes.push(counter);

  const geometry = new ExtrudeGeometry(monogram, {
    depth: 0.48,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.07,
    bevelThickness: 0.07,
  });
  geometry.center();
  const face = new MeshStandardMaterial({
    color: 0xee3c28,
    roughness: 0.28,
    metalness: 0.15,
  });
  const edge = new MeshStandardMaterial({
    color: 0x853027,
    roughness: 0.38,
    metalness: 0.22,
  });
  group.add(new Mesh(geometry, [face, edge]));
  let visible = true,
    pending = 0,
    targetX = 0.16,
    targetY = -0.45;
  group.rotation.set(targetX, targetY, -0.13);
  function draw() {
    pending = 0;
    const ease = reduced.matches ? 1 : 0.14;
    group.rotation.x += (targetX - group.rotation.x) * ease;
    group.rotation.y += (targetY - group.rotation.y) * ease;
    renderer.render(scene, camera);
    if (
      visible &&
      Math.abs(targetX - group.rotation.x) +
        Math.abs(targetY - group.rotation.y) >
        0.003
    )
      request();
  }
  function request() {
    if (!pending) pending = requestAnimationFrame(draw);
  }
  new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = root;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = Math.max(10, 8 / camera.aspect);
    camera.updateProjectionMatrix();
    request();
  }).observe(root);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) request();
  }).observe(root);
  const hero = root.closest(".sculpture-stage");
  let drag;
  let restY = targetY;
  hero.addEventListener("pointerdown", (event) => {
    if (
      event.pointerType === "mouse" ||
      reduced.matches ||
      event.target.closest("a,button")
    )
      return;
    const bounds = root.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      return;
    drag = { id: event.pointerId, x: event.clientX, angle: targetY };
    hero.setPointerCapture(event.pointerId);
  });
  hero.addEventListener("lostpointercapture", (event) => {
    if (drag?.id === event.pointerId) {
      restY = targetY;
      drag = undefined;
    }
  });
  hero.addEventListener("pointermove", (e) => {
    if (!visible || reduced.matches) return;
    if (drag?.id === e.pointerId) {
      targetY = drag.angle + (e.clientX - drag.x) * 0.018;
      request();
      return;
    }
    if (e.pointerType !== "mouse") return;
    targetX = 0.16 + (e.clientY / innerHeight - 0.5) * 0.49;
    targetY = restY + (e.clientX / innerWidth - 0.5) * 1.2;
    request();
  });
  canvas.addEventListener("webglcontextlost", () =>
    root.classList.remove("ready"),
  );
  root.classList.add("ready");
  return (amount = 1.08) => {
    restY = targetY + amount;
    targetY = restY;
    request();
  };
}
