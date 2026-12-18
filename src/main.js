import "./style.css";
import "./photo-gallery.css";
import "./project-shelf.css";
import "./search-study.css";
import "./flight-hero.css";
import "lenis/dist/lenis.css";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONFIG } from "../config.js";
import { mountPhotoGallery } from "./photo-gallery.js";
import { mountProjectShelf } from "./project-shelf.js";

const $ = (selector) => document.querySelector(selector);
const all = (selector) => Array.from(document.querySelectorAll(selector));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
gsap.registerPlugin(ScrollTrigger);
if (!reduced.matches) {
  import("./flight-world.js")
    .then(({ mountFlight }) => mountFlight($(".flight-chapter"), reduced))
    .catch(() => {});
}
mountProjectShelf($(".project-shelf"), reduced);
const search = $(".search-study");
const searchButtons = [...search.querySelectorAll("[data-example]")];
const searchResults = [...search.querySelectorAll(".search-result")];
search.querySelector(".search-options").hidden = false;
searchButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") === "true") return;
    searchButtons.forEach((each, i) => {
      each.setAttribute("aria-pressed", i === index);
      searchResults[i].hidden = i !== index;
    });
    if (!reduced.matches)
      gsap.fromTo(
        searchResults[index],
        { y: 8, opacity: 0.45 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          ease: "power3.out",
          overwrite: true,
        },
      );
  });
});
const effects = gsap.matchMedia();
effects.add(
  "(min-width: 761px) and (min-height: 660px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  () => {
    const scroller = new Lenis({
      duration: 1.05,
      anchors: { offset: -12 },
      prevent: (node) => node.hasAttribute("data-lenis-prevent"),
    });
    const raf = (time) => scroller.raf(time * 1000);
    scroller.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    const work = $("#work"),
      slides = all(".project"),
      buttons = all("[data-project]"),
      windowEl = $(".work-window");
    work.classList.add("pinned");
    const distance = () => windowEl.clientWidth * (slides.length - 1);
    function select(progress) {
      const active = Math.round(progress * (slides.length - 1));
      buttons.forEach((button, i) =>
        button.setAttribute("aria-pressed", i === active),
      );
      slides[active]?.querySelectorAll("[data-number]").forEach(animateNumber);
    }
    const track = gsap.to(".work-track", {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: windowEl,
        start: "top top",
        end: () => "+=" + windowEl.clientHeight * 0.78 * (slides.length - 1),
        pin: true,
        scrub: 0.55,
        invalidateOnRefresh: true,
        onUpdate: (self) => select(self.progress),
        onEnter: (self) => select(self.progress),
      },
    });
    const handlers = buttons.map((button, index) => {
      const jump = () => {
        const { start, end } = track.scrollTrigger;
        scroller.scrollTo(
          start + ((end - start) * index) / (slides.length - 1),
          { duration: 0.65 },
        );
      };
      button.addEventListener("click", jump);
      return jump;
    });
    const archiveLinks = all("[data-work-jump]");
    const openArchiveProject = (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      event.preventDefault();
      event.stopPropagation();
      handlers[Number(event.currentTarget.dataset.workJump)]();
    };
    archiveLinks.forEach((link) =>
      link.addEventListener("click", openArchiveProject),
    );
    const focus = (event) => {
      const slide = event.target.closest(".project");
      if (!slide) return;
      const index = slides.indexOf(slide),
        { start, end } = track.scrollTrigger;
      scroller.scrollTo(start + ((end - start) * index) / (slides.length - 1), {
        immediate: true,
      });
      track.progress(index / (slides.length - 1));
    };
    work.addEventListener("focusin", focus);
    return () => {
      work.removeEventListener("focusin", focus);
      archiveLinks.forEach((link) =>
        link.removeEventListener("click", openArchiveProject),
      );
      work.classList.remove("pinned");
      buttons.forEach((b, i) => b.removeEventListener("click", handlers[i]));
      gsap.ticker.remove(raf);
      scroller.destroy();
    };
  },
);
const seen = new WeakSet();
function animateNumber(element) {
  if (seen.has(element) || reduced.matches) return;
  seen.add(element);
  const raw = element.dataset.number,
    suffix = element.dataset.suffix,
    counter = { value: 0 };
  const precision = (raw.split(".")[1] || "").length;
  gsap.to(counter, {
    value: Number(raw),
    duration: 0.85,
    ease: "power3.out",
    onUpdate: () => {
      element.textContent = counter.value.toFixed(precision) + suffix;
    },
  });
}
effects.add("(prefers-reduced-motion: no-preference)", () => {
  gsap.from(".statement .line>span", {
    yPercent: 100,
    stagger: 0.09,
    ease: "power3.out",
    duration: 0.7,
    scrollTrigger: { trigger: ".statement", start: "top 87%", once: true },
  });
  gsap.utils.toArray(".project figure").forEach((figure) =>
    gsap.from(figure, {
      clipPath: "inset(8% 0 0 0)",
      duration: 0.75,
      ease: "power3.out",
      scrollTrigger: { trigger: figure, start: "top 94%", once: true },
    }),
  );
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove("wait");
      if (!entry.target.closest(".pinned"))
        entry.target.querySelectorAll("[data-number]").forEach(animateNumber);
      reveal.unobserve(entry.target);
    }
  });
  all(".stats,.project").forEach((element) => {
    reveal.observe(element);
  });
  return () => {
    reveal.disconnect();
  };
});
if (
  matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)")
    .matches
) {
  const cursor = $(".cursor"),
    magnet = $(".magnet");
  const x = gsap.quickTo(cursor, "x", { duration: 0.18, ease: "power3.out" }),
    y = gsap.quickTo(cursor, "y", { duration: 0.18, ease: "power3.out" });
  window.addEventListener(
    "pointermove",
    (event) => {
      if (reduced.matches || event.pointerType !== "mouse") return;
      cursor.classList.add("live");
      x(event.clientX - 6);
      y(event.clientY - 6);
    },
    { passive: true },
  );
  document.documentElement.addEventListener("pointerleave", () =>
    cursor.classList.remove("live"),
  );
  if (magnet) {
    let tune;
    const activate = () =>
      import("@fiddle-digital/string-tune")
        .then(({ StringTune, StringMagnetic }) => {
          if (reduced.matches || tune) return;
          magnet.setAttribute("string", "magnetic");
          magnet.setAttribute("string-radius", "210");
          magnet.setAttribute("string-strength", "0.18");
          tune = StringTune.getInstance();
          tune.scrollDesktopMode = "native";
          tune.scrollMobileMode = "native";
          tune.use(StringMagnetic);
          tune.start(60);
        })
        .catch(() => {});
    const magnetObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          activate();
          magnetObserver.disconnect();
        }
      },
      { rootMargin: "250px" },
    );
    magnetObserver.observe(magnet);
    reduced.addEventListener("change", () => {
      if (reduced.matches) {
        tune?.destroy();
        tune = undefined;
        cursor.classList.remove("live");
      } else magnetObserver.observe(magnet);
    });
  }
}
mountPhotoGallery($(".photo-gallery"), CONFIG.photography, reduced);
const strip = $(".film-strip");
all("[data-film]").forEach(
  (button) =>
    (button.onclick = () =>
      strip.scrollBy({
        left:
          Number(button.dataset.film) * Math.max(strip.clientWidth * 0.65, 160),
        behavior: reduced.matches ? "instant" : "smooth",
      })),
);
if (CONFIG.LETTERBOXD_USERNAME) {
  const observer = new IntersectionObserver(
    async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const status = $(".film-status");
      try {
        const response = await fetch("/api/movies", {
          signal: AbortSignal.timeout(8500),
        });
        if (!response.ok) throw new Error("Feed unavailable");
        const films = await response.json();
        if (!films.length) {
          status.textContent = CONFIG.movies.empty;
          return;
        }
        strip.replaceChildren(...films.map(makeFilm));
        $(".film-nav").hidden = false;
        $(".tmdb").hidden = !films.some((f) => f.poster);
      } catch {
        status.textContent = CONFIG.movies.error;
      }
    },
    { rootMargin: "260px" },
  );
  observer.observe(strip);
}
function makeFilm(film) {
  const card = document.createElement("a");
  card.className = "film";
  card.href = film.url;
  const art = film.poster
    ? document.createElement("img")
    : document.createElement("div");
  if (film.poster) {
    art.src = film.poster;
    art.alt = "";
    art.loading = "lazy";
    art.width = 342;
    art.height = 513;
    art.addEventListener(
      "error",
      () => {
        const placeholder = document.createElement("div");
        placeholder.className = "poster-placeholder";
        placeholder.textContent = CONFIG.movies.posterFallback;
        art.replaceWith(placeholder);
      },
      { once: true },
    );
  } else {
    art.className = "poster-placeholder";
    art.textContent = CONFIG.movies.posterFallback;
  }
  const name = document.createElement("span");
  name.textContent = film.title;
  const date = document.createElement("small");
  date.textContent = [film.year, film.watched].filter(Boolean).join(" · ");
  card.append(art, name, date);
  card.onpointermove = (e) => {
    if (!reduced.matches && e.pointerType === "mouse") {
      const b = card.getBoundingClientRect();
      card.style.setProperty(
        "--tilt",
        ((e.clientX - b.left) / b.width - 0.5) * 14 + "deg",
      );
    }
  };
  card.onpointerleave = () => card.style.removeProperty("--tilt");
  return card;
}
