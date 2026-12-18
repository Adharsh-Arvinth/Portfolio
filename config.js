const git = "https://github.com/Adharsh-Arvinth";
export const CONFIG = {
  name: ["Adharsh", "Arvinth"],
  brand: "Telemetry",
  title: "Adharsh Arvinth | Telemetry",
  description:
    "Data science, machine learning research and selected engineering work by Adharsh Arvinth.",
  siteUrl: "https://adharsh-telemetry.vercel.app/",
  ogImage: "quantum.webp.jpg",
  navigation: [
    ["about", "About"],
    ["work", "Work"],
    ["offscreen", "Offscreen"],
    ["contact", "Contact"],
  ],
  labels: {
    skip: "Skip to content",
    scroll: "Explore my work",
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
    location: "India",
    flightHint: "Scroll to fly through",
    aside:
      "I build machine learning tools for search, vision, and systems that adapt.",
    search: {
      title: "From question to code",
      note: "Illustrated search",
      optionsLabel: "Choose a sample query",
      examples: [
        {
          label: "Find duplicates",
          query: "Which values appear more than once?",
          name: "Count repeated values",
          code: "from collections import Counter\n\ncounts = Counter(values)\nrepeated = [x for x in counts if counts[x] > 1]",
        },
        {
          label: "Group records",
          query: "Put records with the same category together.",
          name: "Group by category",
          code: "from collections import defaultdict\n\ngroups = defaultdict(list)\nfor record in records:\n    groups[record.category].append(record)",
        },
        {
          label: "Keep the latest",
          query: "Keep the newest record for each ID.",
          name: "Deduplicate by timestamp",
          code: "latest = {}\nfor row in sorted(rows, key=lambda r: r.timestamp):\n    latest[row.id] = row",
        },
      ],
    },
  },
  about: {
    title: "About",
    lines: [
      "Hi, I’m Adharsh. I have a soft spot for messy data.",
      "Give me a noisy signal or a stubborn search query and I’ll probably lose track of time.",
    ],
    detail:
      "I study MTech Integrated CSE (Data Science). Offscreen, I’m usually watching a film or looking for a reason to take my camera out.",
    stats: [
      { value: 2, suffix: "", label: "Published patents" },
      { value: 25.59, suffix: "%", label: "NDCG@10 · MTEB AppsRetrieval" },
    ],
  },
  work: {
    title: "Selected work",
    indexLabel: "Browse projects",
    openProject: "View project",
    previousProject: "Previous project preview",
    nextProject: "Next project preview",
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
      {
        title: "DriftGate",
        type: "Distributed machine learning",
        description:
          "An exploration of federated learning when the data changes over time. The project asks how distributed models can adapt while exchanging less data.",
        tags: ["Federated learning", "Concept drift"],
        metricLabel: "Learning across changing data",
        source: git + "/driftgate",
        art: "drift",
        alt: "Abstract bar illustration for DriftGate",
      },
      {
        title: "Fusion Accident Predictor",
        type: "Computer vision",
        description:
          "A road-risk research prototype that brings together signals from the driver, vehicle and route.",
        tags: ["OpenCV", "MediaPipe", "Multimodal ML"],
        metricLabel: "Driver, vehicle and route signals",
        source: git + "/Fusion-based-Accident-Predictor-",
        demo: "https://fusion-based-accident-predictor.streamlit.app/",
        art: "fusion",
        alt: "Abstract waveform illustration for the road-risk project",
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
        description: "",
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
    title: "Let’s talk",
    detail:
      "Have a project, a research idea, or a film I should watch? Drop me a line.",
    cta: "Email me",
    email: "adharsharvinth2108@gmail.com",
    resume: "",
    socials: [{ label: "GitHub", url: git }],
  },
};
