import {
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  Float32BufferAttribute,
  FogExp2,
  Group,
  Line,
  LineBasicMaterial,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from "three";

export function mountFlight(chapter, reduced) {
  if (reduced.matches) return;
  const stage = chapter.querySelector(".flight-world");
  let renderer;
  try {
    renderer = new WebGLRenderer({
      canvas: stage.querySelector("canvas"),
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
  } catch {
    return;
  }

  const mobile = matchMedia("(pointer: coarse)").matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.05 : 1.4));
  const scene = new Scene();
  scene.fog = new FogExp2(0xdbe7ef, 0.022);
  const camera = new PerspectiveCamera(51, 1, 0.12, 105);
  const world = new Group();
  scene.add(world);

  const clay = new Color(0x2857ab),
    hot = new Color(0x4597ef);
  const fibers = mobile ? 48 : 88;
  const segments = mobile ? 88 : 126;
  const positions = [],
    colors = [];
  const palette = [0x3051a5, 0x416beb, 0x479ee5, 0x263975, 0x91c4ff].map(
    (c) => new Color(c),
  );
  function center(z) {
    return Math.sin(z * 0.072) * 2.6 + Math.cos(z * 0.031) * 1.25;
  }
  for (let i = 0; i < fibers; i++) {
    const tape = [],
      vertices = [];
    const spoke = i * 2.399963;
    const layer = 2.5 + (i % 18) * 0.34;
    const color = palette[i % palette.length];
    for (let j = 0; j <= segments; j++) {
      const t = j / segments;
      const z = 8 - t * 92;
      const angle = spoke + t * 4.9 + Math.sin(t * 11 + spoke) * 0.19;
      const taper = 0.74 + 0.24 * Math.cos(t * 10) + 0.31 * t;
      const radius = layer * taper;
      const point = new Vector3(
        center(z) + Math.cos(angle) * radius,
        Math.sin(angle) * radius * 0.72,
        z,
      );
      tape.push(point);
      const gain =
        0.65 + 0.34 * Math.pow(0.5 + 0.5 * Math.sin(j * 0.18 + spoke), 3);
      vertices.push(color.r * gain, color.g * gain, color.b * gain);
      if ((j + i) % 17 === 0) {
        positions.push(point.x, point.y, point.z);
        colors.push(color.r, color.g, color.b);
      }
    }
    const geometry = new BufferGeometry().setFromPoints(tape);
    geometry.setAttribute("color", new Float32BufferAttribute(vertices, 3));
    world.add(
      new Line(
        geometry,
        new LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: i % 7 === 0 ? 1 : 0.48,
        }),
      ),
    );
    if (i % 6 === 0) {
      const ribbon = new TubeGeometry(
        new CatmullRomCurve3(tape),
        segments,
        i % 4 === 0 ? 0.053 : 0.028,
        5,
        false,
      );
      world.add(
        new Mesh(
          ribbon,
          new MeshBasicMaterial({
            color: palette[1 + (i % 3)],
            transparent: true,
            opacity: 0.68,
          }),
        ),
      );
    }
  }

  const grain = new BufferGeometry();
  grain.setAttribute("position", new Float32BufferAttribute(positions, 3));
  grain.setAttribute("color", new Float32BufferAttribute(colors, 3));
  world.add(
    new Points(
      grain,
      new PointsMaterial({
        vertexColors: true,
        size: 0.07,
        opacity: 0.75,
        transparent: true,
      }),
    ),
  );

  for (let index = 0; index < 12; index++) {
    const z = -1 - index * 6;
    const ring = [];
    for (let step = 0; step <= 72; step++) {
      const angle = (step / 72) * Math.PI * 2;
      const radius = 3.15 + 0.07 * Math.cos(12 * angle);
      ring.push(
        new Vector3(
          center(z) + Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.7,
          z,
        ),
      );
    }
    world.add(
      new Line(
        new BufferGeometry().setFromPoints(ring),
        new LineBasicMaterial({
          color: index % 3 === 0 ? hot : clay,
          transparent: true,
          opacity: index % 3 === 0 ? 0.48 : 0.26,
        }),
      ),
    );
  }

  let frame = 0,
    visible = true,
    pointerX = 0,
    pointerY = 0;
  const aim = new Vector3();
  function draw() {
    frame = 0;
    if (!visible) return;
    const bounds = chapter.getBoundingClientRect();
    const travel = Math.max(1, chapter.offsetHeight - stage.offsetHeight);
    const progress = reduced.matches
      ? 0
      : MathUtils.clamp(-bounds.top / travel, 0, 1);
    const z = 15 - progress * 55;
    const orbit = (1 - Math.min(1, progress * 1.6)) * (mobile ? 3.6 : 5.8);
    camera.position.set(
      center(z) - orbit + pointerX * 0.5,
      1.2 - progress * 1.8 + pointerY * 0.35,
      z,
    );
    aim.set(
      center(z - 17) + (mobile ? 0.45 : -1.3) * (1 - progress),
      -0.65 + progress * 0.58,
      z - 17,
    );
    camera.lookAt(aim);
    camera.rotateZ(progress * -0.39);
    renderer.render(scene, camera);
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function resize() {
    if (!stage.clientWidth || !stage.clientHeight) return;
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    camera.aspect = stage.clientWidth / stage.clientHeight;
    camera.updateProjectionMatrix();
    request();
  }
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) request();
  }).observe(stage);
  window.addEventListener("scroll", request, { passive: true });
  reduced.addEventListener("change", request);
  stage.parentElement.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse" || reduced.matches) return;
      pointerX = (event.clientX / innerWidth - 0.5) * 2;
      pointerY = (0.5 - event.clientY / innerHeight) * 2;
      request();
    },
    { passive: true },
  );
  stage.querySelector("canvas").addEventListener("webglcontextlost", () => {
    visible = false;
    chapter.classList.remove("flight-active");
  });
  chapter.classList.add("flight-active");
  resize();
}
