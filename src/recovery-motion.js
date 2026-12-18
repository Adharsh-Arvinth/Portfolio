import gsap from "gsap";

const milestones = [0.36, 0.58, 0.81];

function loss(position) {
  const spike = 0.46 * Math.exp(-Math.pow((position - 0.36) / 0.033, 2));
  const instability =
    position < 0.36 ? 0 : 0.22 * Math.exp(-(position - 0.36) * 4.3);
  const response = 0.11 / (1 + Math.exp((position - 0.59) * 32));
  return (
    0.12 +
    0.21 * Math.exp(-position * 7) +
    spike +
    instability +
    response +
    0.027 * Math.sin(position * 83) * Math.exp(-position * 2)
  );
}

export function mountRecoveryMotion(graphic, reduced) {
  if (!graphic) return;
  const canvas = graphic.querySelector("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;
  const phases = [...graphic.querySelectorAll("li")];
  const replay = graphic.querySelector(".recovery-replay");
  const marker = { progress: 1 };
  let width = 0;
  let height = 0;
  let animation;

  function draw() {
    if (!width || !height) return;
    const gutter = 19;
    const plotWidth = width - gutter * 2;
    const y = (position) =>
      height - gutter - loss(position) * (height - gutter * 2);
    const x = (position) => gutter + plotWidth * position;
    context.clearRect(0, 0, width, height);
    context.lineWidth = 1;
    context.strokeStyle = "#3e302f";
    context.beginPath();
    for (let i = 0; i < 5; i++) {
      const row = gutter + ((height - gutter * 2) * i) / 4;
      context.moveTo(gutter, row);
      context.lineTo(width - gutter, row);
    }
    for (const stage of milestones) {
      context.moveTo(x(stage), gutter);
      context.lineTo(x(stage), height - gutter);
    }
    context.stroke();

    function trace(end) {
      context.beginPath();
      context.moveTo(x(0), y(0));
      for (let step = 1; step <= Math.floor(end * 160); step++) {
        const t = step / 160;
        context.lineTo(x(t), y(t));
      }
      context.lineTo(x(end), y(end));
    }

    const progress = marker.progress;
    trace(1);
    context.strokeStyle = "#78554c";
    context.stroke();
    trace(progress);
    context.lineTo(x(progress), height - gutter);
    context.lineTo(x(0), height - gutter);
    context.closePath();
    const tint = context.createLinearGradient(0, gutter, 0, height - gutter);
    tint.addColorStop(0, "#e5735d55");
    tint.addColorStop(1, "#e5735d00");
    context.fillStyle = tint;
    context.fill();
    trace(progress);
    context.lineWidth = 2.4;
    context.strokeStyle = "#ff9e87";
    context.stroke();
    context.beginPath();
    context.arc(x(progress), y(progress), 4, 0, Math.PI * 2);
    context.fillStyle = "#ffe7d9";
    context.fill();

    const current =
      progress < milestones[0]
        ? -1
        : progress < milestones[1]
          ? 0
          : progress < milestones[2]
            ? 1
            : 2;
    phases.forEach((phase, i) =>
      phase.classList.toggle("is-active", i === current),
    );
  }

  function play() {
    animation?.kill();
    if (reduced.matches) return;
    marker.progress = 0;
    draw();
    animation = gsap.to(marker, {
      progress: 1,
      duration: 3.4,
      ease: "none",
      onUpdate: draw,
    });
  }
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) {
        if (animation?.isActive()) {
          animation.kill();
          marker.progress = 1;
          draw();
        }
        return;
      }
      if (!graphic.dataset.played && !reduced.matches) {
        graphic.dataset.played = "true";
        play();
      }
    },
    { threshold: 0.42 },
  );
  observer.observe(graphic);

  new ResizeObserver(() => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const density = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    context.setTransform(density, 0, 0, density, 0, 0);
    draw();
  }).observe(canvas);

  replay.hidden = reduced.matches;
  replay.addEventListener("click", play);
  reduced.addEventListener("change", () => {
    replay.hidden = reduced.matches;
    if (reduced.matches) {
      animation?.kill();
      marker.progress = 1;
      draw();
    }
  });
}
