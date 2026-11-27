import {
  WebGLRenderer,
  PerspectiveCamera,
  Scene,
  Group,
  PointLight,
  AmbientLight,
  TorusGeometry,
  Mesh,
  MeshStandardMaterial,
  Points,
  PointsMaterial,
  BufferGeometry,
  Float32BufferAttribute,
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
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.35));
  const scene = new Scene(),
    group = new Group();
  const camera = new PerspectiveCamera(33, 1, 0.1, 60);
  camera.position.z = 11;
  scene.add(group, new AmbientLight(0xff887e, 1.25));
  const key = new PointLight(0xff624b, 110, 20);
  key.position.set(-3, 3, 5);
  scene.add(key);
  const rim = new PointLight(0xfff1eb, 75, 18);
  rim.position.set(3, -2, 4);
  scene.add(rim);
  for (let i = 0; i < 12; i++) {
    const ring = new Mesh(
      new TorusGeometry(1.5 + i * 0.046, i % 4 === 0 ? 0.039 : 0.014, 6, 128),
      new MeshStandardMaterial({
        color: i % 4 === 0 ? 0xff3b2d : 0x97403b,
        metalness: 0.35,
        roughness: 0.36,
      }),
    );
    ring.position.z = (i - 5.5) * 0.16;
    ring.rotation.y = (i - 5.5) * 0.026;
    group.add(ring);
  }
  const coordinates = [];
  for (let i = 0; i < 2200; i++) {
    const a = i * 2.399963,
      b = i * 0.133,
      r = 1.64 + 0.37 * Math.cos(b);
    coordinates.push(
      r * Math.cos(a),
      r * Math.sin(a),
      0.52 * Math.sin(b) + 0.26 * Math.sin(a * 3),
    );
  }
  const points = new BufferGeometry();
  points.setAttribute("position", new Float32BufferAttribute(coordinates, 3));
  group.add(
    new Points(
      points,
      new PointsMaterial({
        color: 0xff5642,
        size: 0.024,
        transparent: true,
        opacity: 0.78,
      }),
    ),
  );
  let visible = true,
    pending = 0,
    targetX = 0.56,
    targetY = -0.61;
  group.rotation.set(targetX, targetY, -0.32);
  function draw() {
    pending = 0;
    group.rotation.x += (targetX - group.rotation.x) * 0.14;
    group.rotation.y += (targetY - group.rotation.y) * 0.14;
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
    camera.updateProjectionMatrix();
    request();
  }).observe(root);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) request();
  }).observe(root);
  root.closest(".hero").addEventListener("pointermove", (e) => {
    if (!visible || reduced.matches || e.pointerType !== "mouse") return;
    targetX = 0.56 + (e.clientY / innerHeight - 0.5) * 0.49;
    targetY = -0.61 + (e.clientX / innerWidth - 0.5) * 0.8;
    request();
  });
  canvas.addEventListener("webglcontextlost", () =>
    root.classList.remove("ready"),
  );
  root.classList.add("ready");
}
