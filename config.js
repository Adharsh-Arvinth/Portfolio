const git = "https://github.com/Adharsh-Arvinth";
export const CONFIG = {
  name: ["Adharsh", "Arvinth"],
  brand: "Telemetry",
  title: "Adharsh Arvinth | Telemetry",
  description:
    "Data science, machine learning research and selected engineering work by Adharsh Arvinth.",
  siteUrl: "https://adharsh-arvinth.github.io/Portfolio/",
  ogImage: "quantum.webp.jpg",
  navigation: [
    ["about", "About"],
    ["work", "Work"],
    ["offscreen", "Offscreen"],
    ["contact", "Contact"],
  ],
  labels: {
    skip: "Skip to content",
    scroll: "Scroll to explore",
    github: "GitHub",
    source: "Source",
    live: "Live demo",
    resume: "Download résumé",
    slide: "Project",
    next: "Next films",
    previous: "Previous films",
    filmProfile: "Letterboxd profile",
    photoLink: "Open photo gallery",
    top: "Back to top",
    tmdb: "This product uses the TMDB API but is not endorsed or certified by TMDB.",
    sort: "Scroll or swipe to browse",
  },
  hero: {
    role: "Data science / ML research",
    location: "VIT Vellore, India",
    aside: "Machine learning, from signal to system.",
  },
  about: {
    title: "About",
    lines: [
      "I study data science at VIT Vellore.",
      "I build systems that learn from noisy signals",
      "and retrieve useful answers from messy data.",
    ],
    detail: "MTech Integrated CSE (Data Science) · VIT Vellore",
    stats: [
      { value: 2, suffix: "", label: "Published patents" },
      { value: 25.59, suffix: "%", label: "NDCG@10 · MTEB AppsRetrieval" },
    ],
  },
  work: {
    title: "Selected work",
    projects: [
      {
        title: "Agentic Code Intelligence",
        type: "Information retrieval",
        description:
          "A natural-language search system for Python solutions. It combines semantic and lexical retrieval and reranks candidate results against a version-aware index.",
        tags: ["Python", "NLP", "Hybrid retrieval"],
        metric: "25.59%",
        metricLabel: "NDCG@10 · MTEB AppsRetrieval",
        source: git + "/agentic-code-intelligence",
        art: "retrieval",
        alt: "Illustration of query paths converging on ranked results",
      },
      {
        title: "Self-healing quantum ML",
        type: "Machine learning",
        description:
          "A public research demo for exploring how a quantum classifier can detect a training fault and recover. The live lab lets you follow a run step by step.",
        tags: ["Python", "Quantum ML"],
        metric: "6",
        metricLabel: "Fault types illustrated in the public lab",
        source:
          git + "/Adaptive-Self-Healing-Framework-for-Quantum-Machine-Learning",
        demo: "https://adaptive-self-healing-framework-for.vercel.app/",
        image: "quantum.webp.jpg",
        alt: "Screenshot of the Self-healing Quantum ML project",
      },
      {
        title: "Qcalculator",
        type: "Browser tools",
        description:
          "A browser-based calculator with a programmer mode, a quantum circuit simulator and unit conversion.",
        tags: ["JavaScript", "Quantum simulation"],
        metric: "13",
        metricLabel: "Unit converters",
        source: git + "/Qcalculator",
        demo: "https://adharsh-arvinth.github.io/Qcalculator/",
        image: "calculator.webp.jpg",
        alt: "Screenshot of Qcalculator",
      },
    ],
  },
  skills: {
    title: "Skills",
    note: "Grouped by where I use them.",
    groups: [
      { name: "Build", items: ["Python", "SQL", "Java", "JavaScript"] },
      { name: "Model", items: ["Machine learning", "OpenCV", "MediaPipe"] },
      { name: "Deliver", items: ["AWS", "Tableau"] },
    ],
  },
  research: {
    title: "Patents & research",
    entries: [
      {
        type: "Published patents",
        title: "Two published patents",
        description:
          "Publication references will appear here once the official records are supplied.",
        links: [],
      },
      {
        type: "Research",
        title: "Agentic Code Intelligence",
        description:
          "Research in machine learning, NLP and code retrieval. The project measured 25.59% NDCG@10 on MTEB AppsRetrieval.",
        links: [
          {
            label: "Project repository",
            url: git + "/agentic-code-intelligence",
          },
        ],
      },
    ],
  },
  movies: {
    title: "Recent watches",
    subtitle: "From my Letterboxd diary",
    offline: "The film diary is awaiting its Letterboxd profile.",
    empty: "No recent diary entries yet.",
    loading: "Loading the film diary…",
    error: "The diary is temporarily unavailable.",
    posterFallback: "Poster unavailable",
    limit: 8,
  },
  LETTERBOXD_USERNAME: "",
  photography: {
    title: "Photography",
    subtitle: "Scroll through the frames or swipe on your phone.",
    sampleNote: "AI-generated sample images",
    previous: "Previous photo",
    next: "Next photo",
    frameLabel: "Frame",
    frames: [
      {
        title: "Switchback",
        image: "gallery-switchback.jpg",
        alt: "An alpine road winding through dark mountain slopes",
        sample: true,
      },
      {
        title: "Underpass",
        image: "gallery-underpass.jpg",
        alt: "Concrete columns receding into a dim underpass",
        sample: true,
      },
      {
        title: "Ridgeline",
        image: "gallery-ridgeline.jpg",
        alt: "Layers of mountain ridges in blue-hour mist",
        sample: true,
      },
    ],
  },
  PHOTOGRAPHY_URL: "",
  contact: {
    title: "Let’s talk.",
    detail:
      "Open to conversations about data science, research and engineering.",
    cta: "Connect on GitHub",
    email: "",
    resume: "",
    socials: [{ label: "GitHub", url: git }],
  },
};
