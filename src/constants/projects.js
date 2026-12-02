// Content shown in the "View Project" modal on the Work section.
// Kept deliberately short — the full technical write-up lives in each
// project's README on GitHub (linked via `github` below).
//
// `screenshots`: add more image paths here as you capture them
// (e.g. put files in public/images/projects/<slug>/ and list them).
// `cover`: optional image for the Work card only (defaults to the first
// screenshot), e.g. a logo you don't want as a slide in the modal.
// `video`: optional path to an mp4 screen recording — leave null until you
// have one (the modal then shows the screenshots instead).
// `github`: set to null for a private repo; the GitHub button is hidden.
// `demoLabel`: optional text for the live-link button (default "Live Demo").

const projects = [
  {
    slug: "zefet",
    title: "Zefet",
    tagline:
      "An AI-powered Road Damage Detection And Repair Prioritization For Lebanon",
    description:
      "Zefet detects potholes and cracks from geotagged photos submitted by users, then computes a severity-weighted priority score — giving Lebanese municipalities an evidence-based tool for deciding which roads to repair first. Built as a capstone for the LebNet Tech Fellows Program, it fine-tunes a YOLOv8m model on locally collected Lebanese road photos to close the domain gap left by international training data.",
    features: [
      "Upload a geotagged road photo (device GPS or manual coordinates)",
      "Automatic damage detection: potholes, longitudinal/transverse cracks, alligator cracks",
      "Severity-weighted priority scoring (Urgent / High / Monitor)",
      "Interactive map with severity-graded pins",
    ],
    techStack: [
      "YOLOv8 (PyTorch)",
      "Next.js",
      "TypeScript",
      "Supabase",
      "Tailwind CSS",
      "react-leaflet",
    ],
    github: "https://github.com/weaamrichani/road-damage-lebanon",
    demo: null,
    screenshots: ["/images/zefet.webp"],
    video: "/videos/Zefet_demo.mp4",
  },
  {
    slug: "onetap-shops",
    title: "OneTap Shops",
    tagline: "Online ordering for Instagram & WhatsApp shops",
    description:
      "OneTap Shops gives small Instagram and WhatsApp sellers their own branded order page, so customers stop ordering through DMs. Customers pick items, check out and follow their order live; the seller runs everything from a dashboard that sends each status update to the customer on WhatsApp, in English or Arabic.",
    features: [
      "Branded order page per shop, in English & Arabic (right-to-left)",
      "Live order tracking, plus a no-login page for delivery drivers",
      "Seller dashboard: orders, products, stock, delivery areas and discounts",
      "One-tap WhatsApp updates to customers at every step",
      "Sales stats and a full Excel export",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "React",
      "Leaflet",
      "Web Push",
    ],
    github: null, // private repo
    demo: "https://onetapshops.com",
    demoLabel: "Visit Live Site",
    cover: "/images/onetapshops/logo.svg",
    screenshots: [
      "/images/onetapshops/20-messages.jpg",
      "/images/onetapshops/same-order.jpg",
      "/images/onetapshops/built-for-lebanon.jpg",
      "/images/onetapshops/we-set-it-up.jpg",
    ],
    video: null,
  },
  {
    slug: "snakes-and-ladders",
    title: "Snakes and Ladders",
    tagline: "A reimagined take on the classic board game",
    description:
      "A full-stack, browser-based Snakes & Ladders with a PixiJS-rendered board, smooth token animations, and sound design — playable solo against an AI opponent or pass-and-play with a friend.",
    features: [
      "Solo vs. AI, or local pass-and-play",
      "Roll history sidebar",
      "WebGL board rendering via PixiJS",
      "Music & sound effects via Howler.js",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "PixiJS",
      "Zustand",
      "Howler.js",
      "Tailwind CSS",
    ],
    github: "https://github.com/weaamrichani/snakes-and-ladders",
    demo: "https://snakes-and-ladders-wr4.vercel.app/",
    screenshots: ["/images/snakes_ladders.webp"],
    video: "/videos/SnakesLadderDemo.mp4",
  },
];

export default projects;
