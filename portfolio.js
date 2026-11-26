const profile = "https://github.com/Adharsh-Arvinth/";
const personalLinks = { movies: "", photos: "" };
for (const [id, url] of Object.entries(personalLinks)) {
  if (!url) continue;
  const link = document.createElement("a");
  link.href = url;
  link.textContent =
    id === "movies" ? "My Letterboxd diary ↗" : "View photography ↗";
  document.getElementById(id).replaceChildren(link);
}
const projects = [
  {
    id: "quantum",
    name: "Self-healing quantum ML",
    type: "Machine learning",
    mark: "ψ",
    repo: "Adaptive-Self-Healing-Framework-for-Quantum-Machine-Learning",
    demo: "https://adaptive-self-healing-framework-for.vercel.app/",
    copy: "Training a quantum classifier can go wrong before its final score reveals the problem. This framework monitors training, diagnoses faults and rehearses a repair in a digital twin. The live lab lets you inject a fault and follow the recovery.",
  },
  {
    id: "acoustic",
    name: "Acoustic Session Guard",
    type: "Signal processing",
    mark: "∿",
    repo: "Acoustic-session-guard-using-doppler-effect",
    copy: "Can a computer tell when someone has walked away? This project uses Doppler shifts and FFT spectral analysis to sense motion and presence, then automatically locks the session.",
  },
  {
    id: "retrieval",
    name: "Agentic Code Intelligence",
    type: "Information retrieval",
    mark: "{ }",
    repo: "agentic-code-intelligence",
    copy: "A natural-language query rarely matches the exact words in a codebase. This system combines semantic and lexical retrieval to find Python solutions, reranks the candidates and keeps a version-aware index.",
  },
];
const list = document.querySelector("#projects");
for (const p of projects) {
  const row = document.createElement("a");
  row.className = "project";
  row.href = "#project-" + p.id;
  row.innerHTML =
    '<span class="thumb" aria-hidden="true">' +
    p.mark +
    "</span><span><strong>" +
    p.name +
    "</strong><small>" +
    p.type +
    '</small></span><span class="arrow" aria-hidden="true">↗</span>';
  list.append(row);
}
const dialog = document.querySelector("dialog");
let opener = null;
function closeDetail() {
  if (history.state?.portfolioDetail) history.back();
  else {
    history.replaceState(null, "", "#work");
    syncDetail();
    document.querySelector("#work").scrollIntoView();
  }
}
list.addEventListener("click", (e) => {
  const link = e.target.closest("a");
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  opener = link;
  history.pushState({ portfolioDetail: true }, "", link.hash);
  syncDetail();
});
function syncDetail() {
  const p = projects.find((item) => location.hash === "#project-" + item.id);
  if (!p) {
    if (dialog.open) {
      dialog.close();
      opener?.focus({ preventScroll: true });
    }
    return;
  }
  document.querySelector("#detail-title").textContent = p.name;
  document.querySelector("#detail-type").textContent = p.type;
  document.querySelector("#detail-copy").textContent = p.copy;
  const links = document.querySelector("#links");
  links.replaceChildren();
  for (const [label, url] of [
    ["Open live lab ↗", p.demo],
    ["View source ↗", profile + p.repo],
  ]) {
    if (!url) continue;
    const a = document.createElement("a");
    a.href = url;
    a.textContent = label;
    links.append(a);
  }
  if (!dialog.open) dialog.showModal();
}
document.querySelector("#close").onclick = closeDetail;
dialog.addEventListener("cancel", (e) => {
  e.preventDefault();
  closeDetail();
});
window.addEventListener("hashchange", syncDetail);
window.addEventListener("popstate", syncDetail);
syncDetail();

// Render deterministic orbital ribbons on demand, including one settled frame for reduced motion.
const canvas = document.querySelector("canvas"),
  ctx = canvas.getContext("2d");
const figure = document.querySelector("#art"),
  reduce = matchMedia("(prefers-reduced-motion: reduce)");
let angle = 0.38,
  target = angle,
  frame = 0;
function draw() {
  const w = figure.clientWidth,
    h = figure.clientHeight,
    dpr = Math.min(devicePixelRatio, 1.5);
  if (
    canvas.width !== Math.round(w * dpr) ||
    canvas.height !== Math.round(h * dpr)
  ) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#08152e";
  ctx.fillRect(0, 0, w, h);
  const scale = Math.min(w * 0.45, h * 0.52);
  ctx.translate(w * 0.5, h * 0.47);
  for (let ring = 0; ring < 100; ring++) {
    const v = (ring * Math.PI * 2) / 100;
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const u = (i * Math.PI * 2) / 140,
        twist = v + u * 2,
        radius = 0.72 + 0.21 * Math.cos(twist);
      const x = radius * Math.cos(u),
        y = radius * Math.sin(u),
        z = 0.32 * Math.sin(twist) + 0.36 * Math.sin(2 * u);
      const rx = x * Math.cos(angle) - z * Math.sin(angle),
        rz = x * Math.sin(angle) + z * Math.cos(angle);
      const sx = (rx + 0.22 * y) * scale,
        sy = (y * 0.54 + rz * 0.76) * scale;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.strokeStyle =
      "hsla(" +
      (218 + 15 * Math.sin(v)) +
      ",100%," +
      (52 + (27 * (1 + Math.cos(v))) / 2) +
      "%,.69)";
    ctx.lineWidth = 0.74;
    ctx.stroke();
  }
}
function animate() {
  angle += reduce.matches ? target - angle : (target - angle) * 0.18;
  draw();
  frame = Math.abs(target - angle) > 0.008 ? requestAnimationFrame(animate) : 0;
}
function rotate(next) {
  target = next;
  if (!frame) frame = requestAnimationFrame(animate);
}
document.querySelector("#rotate").onclick = () => rotate(target + 0.72);
let drag = null;
canvas.addEventListener("pointerdown", (event) => {
  drag = { x: event.clientX, angle: target };
  canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener("pointermove", (event) => {
  if (drag) rotate(drag.angle + (event.clientX - drag.x) * 0.012);
});
canvas.addEventListener("lostpointercapture", () => {
  drag = null;
});
new ResizeObserver(draw).observe(figure);
