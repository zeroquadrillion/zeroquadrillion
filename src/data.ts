import { Project, Service, Testimonial, JournalItem } from "./types";
import timelineVideo from "./assets/images/Timeline_1.mp4";
import streetreviewHero from "./assets/images/streetreview_hero.png";
import streetreviewLease from "./assets/images/streetreview_lease.png";
import streetreviewPhotos from "./assets/images/streetreview_photos.png";
import streetreviewKnow from "./assets/images/streetreview_know.png";
import streetreviewReward from "./assets/images/streetreview_reward.png";
import streetreviewPreview from "./assets/images/streetreview_preview.png";

export const PROJECT_ITEMS: Project[] = [
  {
    id: "streetreview",
    title: "STREETREVIEW",
    subtitle: "Documenting Urban Culture & Public Media Systems",
    category: "Media Platforms",
    image: streetreviewPreview,
    imageFit: "cover",
    imagePosition: "object-left",
    year: "2026",
    description: "A media platform documenting urban culture through authentic public interaction, street interviews, and internet-native storytelling. Designed as a high-density video storage and edge distribution model, it bridges physical street narratives directly with viral online systems, bypasses classical print hierarchies, and shapes modern digital culture.",
    client: "STREETREVIEW Network",
    role: "Core Media Architecture & System Scaling",
    scope: [
      "Edge-Optimized Video CDN",
      "Handheld Production Pipelines",
      "Interactive Community Feeds",
      "Saturative Image Optimization"
    ],
    gallery: [
      streetreviewLease,
      streetreviewPhotos,
      streetreviewKnow,
      streetreviewReward
    ],
    testimonial: {
      quote: "STREETREVIEW has scaled from raw street footage into a global internet cultural benchmark, powered entirely by ZEROQUADRILLION's high-speed media network.",
      role: "STREETREVIEW Media Network"
    }
  },
  {
    id: "teraforma",
    title: "TERAFORMA.AI",
    subtitle: "Generative Planetary Modeling & Biosphere Simulations",
    category: "AI Systems",
    image: "/src/assets/images/server_room_infrastructure_1781195600151.jpg",
    video: timelineVideo,
    year: "2026",
    description: "Tera AI builds camera-based navigation systems for GPS-Denied environments across Air, Sea, Onroad and Offroad domains, modeling its AI after the human brain spatial memory architecture without requiring LiDAR.",
    client: "Planetary Simulation Syndicate",
    role: "Lead Machine Intelligence & Spatial Experience",
    scope: [
      "GPS-Denied Camera Navigation",
      "Foundation Model Autonomy",
      "Persistent 3D Spatial Maps",
      "Dynamic Camera Vision Systems"
    ],
    gallery: [],
    testimonial: {
      quote: "TERAFORMA.AI's landscape generation and water flow algorithms bypassed common procedural limitations, allowing our ecosystem designs to scale flawlessly.",
      role: "Director of Spatial Simulation, CoreOS Group"
    }
  },
  {
    id: "helios",
    title: "HELIOS Core",
    subtitle: "High-Performance Compiler & State Engine",
    category: "Software Systems",
    image: "/src/assets/images/workstation_software_system_1781195616609.jpg",
    year: "2025",
    description: "Architecting a custom compilation pipeline designed to serve responsive layouts and collaborative interfaces with sub-millisecond execution times. By bypassing redundant heavy libraries, HELIOS outputs streamlined assemblies that load instantly globally on any modern viewport.",
    client: "Aether Syndicate",
    role: "Compiler Engineering & Layout Design",
    scope: [
      "WebAssembly Core Compiler",
      "Atomic Local Synchronization",
      "Rendering Cache Optimization",
      "Precision Telemetry Shielding"
    ],
    gallery: [
      "/src/assets/images/workstation_software_system_1781195616609.jpg",
      "/src/assets/images/server_room_infrastructure_1781195600151.jpg",
      "/src/assets/images/brutalist_metro_grid_1781195631827.jpg"
    ]
  },
  {
    id: "nexus-grid",
    title: "NEXUS GRID",
    subtitle: "Autonomous Network Routing & Metropolitan Flows",
    category: "Digital Core",
    image: "/src/assets/images/brutalist_metro_grid_1781195631827.jpg",
    year: "2025",
    description: "An advanced, high-contrast simulation engine modeling metropolitan data flow, physical asset distribution, and core package delivery. Nexus utilizes real-time state machines to direct networks, preventing bottlenecks and guaranteeing absolute routing reliability across physical grids.",
    client: "Urban Dynamics Group",
    role: "Lead Systems & Spatial designer",
    scope: [
      "Metropolitan Flow Optimization",
      "Geospatial Packet Sharding",
      "Autonomous Dynamic Router",
      "Autonomous Grid Visualization"
    ],
    gallery: [
      "/src/assets/images/brutalist_metro_grid_1781195631827.jpg",
      "/src/assets/images/tokyo_street_media_1781195581004.jpg",
      "/src/assets/images/workstation_software_system_1781195616609.jpg"
    ]
  }
];

export const SERVICE_ITEMS: Service[] = [
  {
    id: "software-systems",
    title: "SOFTWARE PRODUCTS",
    index: "(01)",
    description: "We build high-performance digital systems designed for speed, scalability, and long-term reliability.\n\nFrom modern web infrastructure to intelligent platform tooling, our software products focus on clean execution, minimal complexity, and seamless user experience.",
    subservices: [
      "Advanced Interface Systems",
      "Scalable Platform Architecture",
      "High-Performance Runtime Environments",
      "Adaptive Digital Workflows",
      "Modern Infrastructure Tooling",
      "Intelligent User Systems"
    ],
    quote: {
      text: "Software is the language of modern culture digitized. We build pure, uncompromising, fast engines designed for heavy scale.",
      author: "Principal Architect"
    }
  },
  {
    id: "ai-systems",
    title: "AI & INTELLIGENCE",
    index: "(02)",
    description: "We research and develop AI systems built for real-world integration, autonomous workflows, and scalable computational intelligence.\n\nFocused on efficiency, adaptability, and future-facing infrastructure, our systems are designed to evolve alongside modern internet behavior.",
    subservices: [
      "Autonomous Workflow Systems",
      "Local Intelligence Environments",
      "Adaptive Neural Frameworks",
      "AI Infrastructure Research",
      "Computational Optimization Systems",
      "Intelligent Automation Layers"
    ],
    quote: {
      text: "Sovereign compute density is the ultimate leverage. We architect the serverless nodes that run future intelligence autonomously.",
      author: "Research Director"
    }
  },
  {
    id: "media-platforms",
    title: "MEDIA PLATFORMS",
    index: "(03)",
    description: "We create internet-native media systems engineered for distribution, engagement, and cultural influence at scale.\n\nOur platforms combine storytelling, technology, and digital behavior to create content ecosystems built for the modern internet.",
    subservices: [
      "StreetReview Media Network",
      "High-Frequency Content Systems",
      "Urban Culture Documentation",
      "Internet Distribution Architecture",
      "Interactive Media Experiences",
      "Audience Intelligence Pipelines"
    ],
    quote: {
      text: "Culture shapes technology, and technology accelerates culture. We build uncompromised storytelling pipelines to broadcast reality instantly.",
      author: "Media Platform Lead"
    }
  },
  {
    id: "digital-holdings",
    title: "INTERNET HOLDINGS",
    index: "(04)",
    description: "ZEROQUADRILLION operates as a connected ecosystem of digital products, infrastructure systems, and experimental internet ventures.\n\nEach project inside the network is designed to operate independently while contributing to a larger long-term technology vision.",
    subservices: [
      "Digital Product Ecosystems",
      "Experimental Technology Ventures",
      "Infrastructure Research Systems",
      "Scalable Platform Holdings",
      "Future Internet Initiatives",
      "Cross-Network Innovation Labs"
    ],
    quote: {
      text: "We do not conform to scattered startups. We coordinate systems that become the quiet backbone of the future web.",
      author: "Investment Director"
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote: "ZEROQUADRILLION didn't author a brief agency landing page—they engineered our entire high-performance network layer and core database fabric. True software discipline.",
    role: "Investment Lead, Aether Labs",
    avatar: "/src/assets/images/partner_executive_portrait_1781195648954.jpg"
  },
  {
    id: "t2",
    quote: "STREETREVIEW has scaled autonomously under ZEROQUADRILLION's core system guidance. Our public street media platform runs flawlessly on their edge architecture.",
    role: "Founding Partner, STREETREVIEW",
    avatar: "/src/assets/images/tokyo_street_media_1781195581004.jpg"
  },
  {
    id: "t3",
    quote: "Their distributed AI clusters slashed our training pipeline costs and guaranteed model routing stability. Exceptional technical and visual precision.",
    role: "Neural Systems Lead, CoreOS Group",
    avatar: "/src/assets/images/server_room_infrastructure_1781195600151.jpg"
  }
];

export const JOURNAL_ITEMS: JournalItem[] = [
  {
    id: "j1",
    title: "Architecting serverless media pipelines for modern street culture",
    image: "/src/assets/images/tokyo_street_media_1781195581004.jpg",
    category: "Media Platforms",
    date: "June 2026"
  },
  {
    id: "j2",
    title: "The mathematics of distributed GPU clustering at global scale",
    image: "/src/assets/images/server_room_infrastructure_1781195600151.jpg",
    category: "AI Systems",
    date: "May 2026"
  },
  {
    id: "j3",
    title: "Headless compilation runtimes: rewriting the modern web",
    image: "/src/assets/images/workstation_software_system_1781195616609.jpg",
    category: "Software Systems",
    date: "April 2026",
    hasOverlay: true
  }
];

export const CLIENT_LOGOS = [
  { name: "STREETREVIEW", symbol: "✦" },
  { name: "CORTEX-AI", symbol: "⬡" },
  { name: "CORE-OS", symbol: "⬢" },
  { name: "AETHERNET", symbol: "◈" },
  { name: "NEXUSGRID", symbol: "⊞" },
  { name: "MONOLITH", symbol: "▮" },
  { name: "VAPOR-NET", symbol: "≋" }
];
