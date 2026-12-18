import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function mountPhotoGallery(gallery, copy, reduced) {
  if (!gallery) return;
  const rail = gallery.querySelector(".photo-rail");
  const frames = [...rail.querySelectorAll(".photo-frame")];
  if (frames.length < 2) return;

  const controls = gallery.querySelector(".photo-controls");
  const [previous, next] = controls.querySelectorAll("button");
  const count = controls.querySelector("output");
  const last = frames.length - 1;
  let active = -1;
  let pending = null;
  let trigger;

  function select(index) {
    if (active === index) return;
    active = index;
    count.textContent = `${copy.frameLabel} ${index + 1} / ${frames.length}`;
    previous.setAttribute("aria-disabled", index === 0);
    next.setAttribute("aria-disabled", index === last);
  }

  function go(index) {
    const target = gsap.utils.clamp(0, last, index);
    pending = target;
    if (trigger) {
      window.scrollTo({
        top: gsap.utils.interpolate(trigger.start, trigger.end, target / last),
        behavior: "smooth",
      });
    } else {
      rail.scrollTo({
        left: frames[target].offsetLeft - frames[0].offsetLeft,
        behavior: reduced.matches ? "instant" : "smooth",
      });
    }
  }

  function nativePosition() {
    if (trigger) return;
    const base = frames[0].offsetLeft;
    const index = frames.reduce(
      (closest, frame, index) =>
        Math.abs(frame.offsetLeft - base - rail.scrollLeft) <
        Math.abs(frames[closest].offsetLeft - base - rail.scrollLeft)
          ? index
          : closest,
      0,
    );
    select(index);
    if (pending === index) pending = null;
  }

  previous.addEventListener("click", () => go((pending ?? active) - 1));
  next.addEventListener("click", () => go((pending ?? active) + 1));
  rail.addEventListener("scroll", nativePosition, { passive: true });
  rail.addEventListener(
    "pointerdown",
    () => {
      pending = null;
    },
    { passive: true },
  );
  rail.addEventListener("keydown", (event) => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!direction) return;
    event.preventDefault();
    go((pending ?? active) + direction);
  });
  controls.hidden = false;
  nativePosition();

  gsap
    .matchMedia()
    .add(
      "(min-width: 850px) and (min-height: 650px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        gallery.classList.add("photo-gallery--depth");
        rail.scrollLeft = 0;
        const playhead = { index: active };
        function paint() {
          const index = Math.round(playhead.index);
          select(index);
          if (pending === index) pending = null;
          frames.forEach((frame, i) => {
            const distance = i - playhead.index;
            const depth = Math.abs(distance);
            frame.style.transform = `translate3d(${distance * 48}%, ${depth * 5}%, ${-depth * 330}px) rotateY(${distance * -17}deg)`;
            frame.style.opacity = Math.max(0.15, 1 - depth * 0.48);
            frame.style.zIndex = last - Math.round(depth * 100);
          });
        }
        paint();
        const sequence = gsap.fromTo(
          playhead,
          { index: 0 },
          {
            index: last,
            ease: "none",
            onUpdate: paint,
            scrollTrigger: {
              trigger: gallery,
              start: "center center",
              end: () => "+=" + Math.round(innerHeight * 0.62 * last),
              pin: true,
              scrub: 0.38,
              invalidateOnRefresh: true,
            },
          },
        );
        trigger = sequence.scrollTrigger;
        return () => {
          trigger = undefined;
          pending = null;
          gallery.classList.remove("photo-gallery--depth");
          frames.forEach((frame) => {
            frame.style.removeProperty("transform");
            frame.style.removeProperty("opacity");
            frame.style.removeProperty("z-index");
          });
          rail.scrollLeft = frames[active].offsetLeft - frames[0].offsetLeft;
        };
      },
    );
  ScrollTrigger.refresh();
}
