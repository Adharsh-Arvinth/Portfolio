export function mountProjectShelf(shelf, reduced) {
  if (!shelf) return;

  const index = shelf.querySelector(".work-index");
  const tabs = [...index.querySelectorAll("a")];
  const preview = shelf.querySelector(".shelf-preview");
  const stage = preview.querySelector(".shelf-stage");
  const panels = [...stage.querySelectorAll(".shelf-panel")];
  const [previous, next] = preview.querySelectorAll("[data-shelf-step]");
  const count = preview.querySelector("output");
  let active = -1;
  let gesture;

  function select(requested, { focus = false } = {}) {
    const selected = Math.max(0, Math.min(tabs.length - 1, requested));
    if (selected !== active) {
      const direction = selected >= active ? 1 : -1;
      const animate = active >= 0 && !reduced.matches;
      tabs.forEach((tab, i) => {
        tab.tabIndex = i === selected ? 0 : -1;
        tab.setAttribute("aria-selected", i === selected);
        panels[i].hidden = i !== selected;
      });
      active = selected;
      const cover = panels[active].querySelector(".shelf-cover");
      if (animate) {
        cover.getAnimations().forEach((animation) => animation.cancel());
        cover.animate(
          [
            {
              transform: `perspective(900px) rotateY(${direction * -32}deg) translateX(${direction * 18}px)`,
              opacity: 0.54,
            },
            {
              transform: "perspective(900px) rotateY(0deg) translateX(0px)",
              opacity: 1,
            },
          ],
          { duration: 440, easing: "cubic-bezier(.2,.72,.2,1)" },
        );
      }
      previous.setAttribute("aria-disabled", active === 0);
      next.setAttribute("aria-disabled", active === tabs.length - 1);
      count.textContent = `${active + 1} / ${tabs.length}`;
    }
    if (focus) tabs[active].focus({ preventScroll: true });
  }

  index.setAttribute("role", "tablist");
  tabs.forEach((tab, i) => {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panels[i].id);
    panels[i].setAttribute("role", "tabpanel");
    panels[i].setAttribute("aria-labelledby", tab.id);
    tab.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      event.preventDefault();
      event.stopPropagation();
      select(i);
    });
  });
  index.addEventListener("keydown", (event) => {
    const destinations = {
      ArrowLeft: active - 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowDown: active + 1,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    select(destinations[event.key], { focus: true });
  });
  previous.addEventListener("click", () => select(active - 1));
  next.addEventListener("click", () => select(active + 1));
  stage.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" || event.target.closest("a")) return;
    gesture = { x: event.clientX, y: event.clientY, id: event.pointerId };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener("pointerup", (event) => {
    if (gesture?.id !== event.pointerId) return;
    const x = event.clientX - gesture.x;
    const y = event.clientY - gesture.y;
    if (Math.abs(x) >= 45 && Math.abs(x) > Math.abs(y) * 1.3)
      select(active - Math.sign(x));
    gesture = undefined;
  });
  stage.addEventListener("lostpointercapture", () => {
    gesture = undefined;
  });
  stage.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || reduced.matches) return;
    const bounds = stage.getBoundingClientRect();
    stage.style.setProperty(
      "--shelf-tilt-x",
      `${(0.5 - (event.clientY - bounds.top) / bounds.height) * 7}deg`,
    );
    stage.style.setProperty(
      "--shelf-tilt-y",
      `${((event.clientX - bounds.left) / bounds.width - 0.5) * 9}deg`,
    );
  });
  stage.addEventListener("pointerleave", () => {
    stage.style.removeProperty("--shelf-tilt-x");
    stage.style.removeProperty("--shelf-tilt-y");
  });
  select(0);
  preview.hidden = false;
  shelf.classList.add("shelf-ready");
}
