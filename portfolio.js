const $ = (selector) => document.querySelector(selector);
const profile = "https://github.com/Adharsh-Arvinth/";
const projects = [
  {
    id: "quantum",
    name: "Self-healing quantum ML",
    category: "Quantum machine learning",
    repo: "Adaptive-Self-Healing-Framework-for-Quantum-Machine-Learning",
    demo: "https://adaptive-self-healing-framework-for.vercel.app/",
    description:
      "When a quantum classifier starts to fail, this framework reads its training signals, diagnoses the fault and rehearses a repair in a digital twin. Open the live lab to inject a fault and follow the recovery.",
    panel: "#28110e",
    line: "#ff7654",
    states: ["Healthy", "Fault", "Recovery"],
    notes: [
      "A falling loss curve illustrates a classifier learning over successive steps.",
      "A sudden spike interrupts the downward trend. The detector looks for a change in the training signals.",
      "After a repair, loss can begin to fall again. Compare the shape on either side of the spike.",
    ],
  },
  {
    id: "acoustic",
    name: "Acoustic Session Guard",
    category: "Signal processing",
    repo: "Acoustic-session-guard-using-doppler-effect",
    description:
      "This project detects presence through changes in reflected sound. FFT spectral analysis measures the Doppler shift as someone moves, allowing the computer to lock a session after they leave.",
    panel: "#132724",
    line: "#97e9c4",
    states: ["Still", "Approaching", "Leaving"],
    notes: [
      "The reflected signal is centred on the reference frequency.",
      "Movement towards the source shifts the reflected peak towards higher frequencies.",
      "Movement away shifts the reflected peak towards lower frequencies.",
    ],
  },
  {
    id: "retrieval",
    name: "Agentic Code Intelligence",
    category: "Information retrieval",
    repo: "agentic-code-intelligence",
    description:
      "A developer’s question rarely uses the same words as the code it describes. This system combines semantic and lexical search, then reranks candidate Python solutions against a version-aware index.",
    panel: "#191c34",
    line: "#bab7ff",
    states: ["Retrieve", "Rerank"],
    notes: [
      "A query retrieves candidate solutions across the index. The illuminated paths show a sample candidate set.",
      "Reranking narrows that set to the strongest matches for the query.",
    ],
  },
];
const personalLinks = { movies: "", photos: "" };
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const lens = $(".lens img");
$("#zoom").addEventListener("input", (e) =>
  lens.style.setProperty("--scale", 1.04 + (e.target.value - 100) / 100),
);
$(".hero").addEventListener("pointermove", (e) => {
  if (reduced.matches || e.pointerType !== "mouse") return;
  const bounds = e.currentTarget.getBoundingClientRect();
  lens.style.setProperty(
    "--pan",
    ((e.clientX - bounds.left) / bounds.width - 0.5) * 14 + "px",
  );
  lens.style.setProperty(
    "--rise",
    ((e.clientY - bounds.top) / bounds.height - 0.5) * 10 + "px",
  );
});
function chooseInterest(id) {
  const movies = id === "movies";
  document
    .querySelectorAll("[data-interest]")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.interest === id));
  $(".viewfinder").classList.toggle("photo", !movies);
  const text = $("#interest-copy");
  if (personalLinks[id]) {
    const a = document.createElement("a");
    a.href = personalLinks[id];
    a.textContent = movies
      ? "Visit my Letterboxd ↗"
      : "Open my photo gallery ↗";
    text.replaceChildren(a);
  } else
    text.textContent = movies
      ? "Film diary · Letterboxd link coming soon."
      : "Photo journal · Gallery coming soon.";
}
document
  .querySelectorAll("[data-interest]")
  .forEach((b) => (b.onclick = () => chooseInterest(b.dataset.interest)));
chooseInterest("movies");
function line(points, opacity = 1, width = 1) {
  return (
    '<polyline points="' +
    points +
    '" fill="none" stroke="currentColor" opacity="' +
    opacity +
    '" stroke-width="' +
    width +
    '"/>'
  );
}
function diagram(project, state) {
  const parts = [];
  if (project.id === "retrieval") {
    for (let i = 0; i < 14; i++) {
      const y = 15 + i * 9;
      const selected = state === 0 ? i % 3 === 1 : i === 4;
      parts.push(
        line(
          "35,76 155," + y + " 244," + (32 + (i % 5) * 22) + " 336,76",
          selected ? 0.95 : 0.22,
          selected ? 2.4 : 1,
        ),
      );
      parts.push('<circle cx="155" cy="' + y + '" r="3" fill="currentColor"/>');
    }
  } else {
    const quantum = project.id === "quantum";
    for (let layer = 0; layer < 23; layer++) {
      const points = [];
      const depth = layer / 22;
      for (let i = 0; i < 128; i++) {
        const x = i / 127;
        let y;
        if (quantum) {
          const surge =
            state === 1
              ? Math.max(0, x - 0.47) * 78
              : state === 2
                ? 29 * Math.exp(-Math.pow((x - 0.62) / 0.09, 2))
                : 0;
          y =
            35 +
            43 * (1 - Math.exp(-4 * x)) +
            6 * Math.sin(x * 26 + depth * 3) * Math.exp(-x * 2) -
            surge;
        } else {
          const peak = 0.5 + [0, 0.16, -0.16][state];
          y =
            69 -
            53 * Math.exp(-Math.pow((x - peak - depth * 0.045) / 0.072, 2)) +
            2 * Math.sin(70 * x + 5 * depth);
        }
        points.push(
          (16 + x * 295 + depth * 35).toFixed(1) +
            "," +
            (y + depth * 48).toFixed(1),
        );
      }
      parts.push(line(points.join(" "), 0.36 + depth * 0.6, 1.1));
    }
  }
  return (
    '<svg aria-hidden="true" viewBox="0 0 370 150" preserveAspectRatio="xMidYMid meet">' +
    parts.join("") +
    "</svg>"
  );
}
const list = $("#projects");
for (const p of projects) {
  const a = document.createElement("a");
  a.className = "project";
  a.href = "#project-" + p.id;
  a.style.setProperty("--panel", p.panel);
  a.style.setProperty("--line", p.line);
  a.innerHTML =
    '<div class="plate">' +
    diagram(p, 0) +
    '</div><div><span class="ptype">' +
    p.category +
    "</span><h3>" +
    p.name +
    '</h3></div><span class="arrow" aria-hidden="true">↗</span>';
  list.append(a);
}
const dialog = $("dialog");
let opener = null;
function showState(p, index) {
  $("#study").innerHTML = diagram(p, index);
  $("#caption").textContent = p.notes[index];
  Array.from($("#choices").children).forEach((b, i) =>
    b.setAttribute("aria-pressed", i === index),
  );
}
function sync() {
  const p = projects.find((item) => location.hash === "#project-" + item.id);
  if (!p) {
    if (dialog.open) {
      dialog.close();
      opener?.focus({ preventScroll: true });
    }
    return;
  }
  $("#detail-title").textContent = p.name;
  $("#detail-category").textContent = p.category;
  $("#description").textContent = p.description;
  $("#study").style.setProperty("--panel", p.panel);
  $("#study").style.setProperty("--line", p.line);
  $("#links").replaceChildren();
  for (const [label, url] of [
    ["Open live lab ↗", p.demo],
    ["View source ↗", profile + p.repo],
  ]) {
    if (url) {
      const a = document.createElement("a");
      a.href = url;
      a.textContent = label;
      $("#links").append(a);
    }
  }
  $("#choices").replaceChildren();
  p.states.forEach((name, index) => {
    const b = document.createElement("button");
    b.textContent = name;
    b.onclick = () => showState(p, index);
    $("#choices").append(b);
  });
  showState(p, 0);
  if (!dialog.open) dialog.showModal();
}
list.addEventListener("click", (e) => {
  const link = e.target.closest("a");
  if (!link || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  e.preventDefault();
  opener = link;
  history.pushState({ portfolioDetail: true }, "", link.hash);
  sync();
});
function closeDetail() {
  if (history.state?.portfolioDetail) history.back();
  else {
    history.replaceState(null, "", "#work");
    sync();
    $("#work").scrollIntoView();
    $("#projects a").focus({ preventScroll: true });
  }
}
$("#close").onclick = closeDetail;
dialog.oncancel = (e) => {
  e.preventDefault();
  closeDetail();
};
window.addEventListener("hashchange", sync);
window.addEventListener("popstate", sync);
sync();
