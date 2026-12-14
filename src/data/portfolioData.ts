// src/data/portfolioData.ts

export interface MangaSpreadPanel {
  id: string;
  panelCode: string;
  jpSfx: string;
  caption: string;
  dialogue: string;
  image: string;
  containImage?: boolean;
}

export interface StaggeredArtworkCard {
  id: string;
  frameLabel: string;
  jpVerticalTag: string;
  image?: string;
  parallaxSpeed: number;
  containImage?: boolean;
  definition?: {
    jpWord: string;
    romanji: string;
    phonetic: string;
    meaning: string;
  };
}

export interface MangaWorkItem {
  id: string;
  index: string;
  category: string;
  period: string;
  title: string;
  jpSubtitle: string;
  role: string;
  summary: string;
  metrics: string[];
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  artworkImage: string;
  containImage?: boolean;
}

export const PORTFOLIO_DATA = {
  bookCover: {
    mainTitle: "SAMEER SHIVAGAN",
    jpSubtitle: "サミール・シヴァガン",
    topLeftLabel: "ARCHITECT",
    topRightLabel: "MUMBAI // VOL. 01",
    crescentLabel: "ZERO PENDENCY",
    bottomLeftLabel: "DISCIPLINE",
    bottomLeftJp: "規律",
    coverArtwork: "/images/manga-cover-warrior.png",
    stageBackground: "/vid/sword-graveyard-vid-bg.mp4",
    stageBackgroundPoster: "/images/sword-graveyard-bg.jpg",
    scrollHint: "SCROLL TO OPEN VOLUME",
  },

  openSpread: {
    leftPageNumber: "01",
    rightPageNumber: "02",
    leftPanels: [
      {
        id: "lp-1",
        panelCode: "SCENE // 01",
        jpSfx: "静寂...",
        caption: "MUMBAI, INDIA — SYSTEM INITIALIZED",
        dialogue:
          "I’m Sameer Shivagan—a logistics specialist by duty and a web developer for the thrill of it;",
        image: "/images/persona.png",
      },
      {
        id: "lp-2",
        panelCode: "SCENE // 02",
        jpSfx: "実行!!",
        caption: "PRAMA HIKVISION // SAP & DISPATCH",
        dialogue:
          "From BCA fundamentals to enterprise dispatch at Prama Hikvision and live full-stack client deployments.",
        image: "/images/workexp.jpg",
      },
    ] as MangaSpreadPanel[],
    rightPanels: [
      {
        id: "rp-1",
        panelCode: "SCENE // 03",
        jpSfx: "構築!!",
        caption: "NEXT.JS 16 & TYPESCRIPT ARCHITECTURE",
        dialogue:
          "The operational toolkit driving zero-pendency dispatch,and daily MIS analytics, backed by production web development.",
        image: "/images/skills.jpg",
      },
      {
        id: "rp-2",
        panelCode: "SCENE // 04",
        jpSfx: "突破",
        caption: "ENTER THE ARCHIVE",
        dialogue:
          "Available for full-time roles in logistics operations, SAP/MIS data management, and full-stack web development across Mumbai & remote.",
        image: "/images/connect.png",
        containImage: true,
      },
    ] as MangaSpreadPanel[],
  },

  persona: {
    heading: "PERSONA",
    paragraphs: [
      "Hello! I'm Sameer Shivagan, a BCA graduate who treats deadlines like law and code like a craft. I thrive in environments where precision, discipline, and curiosity drive both operational and technical excellence.",
      "Logistics is my primary arena and daily vow: at Prama Hikvision India, I execute SAP outward entries,GST E-Way Bills, barcode verification, and daily MIS analytics with strict zero-pendency discipline.",
      "Web development and UI design are my personal obsession—spending every spare hour exploring Next.js, TypeScript, technical SEO, and interactive motion to turn late-night ideas into live applications, because once I set my eyes on something, I make it happen",
    ],
    jpQuote: "「努力は裏切らない。」",
    enQuoteTranslation: "'Effort never betrays you.'",
    resumeLabel: "Resume",
    resumeUrl: "/SAMEER-SHIVAGAN-Resume-v1.pdf",
    staggeredCards: [
      {
        id: "art-card-1",
        frameLabel: "FIG. 01 // CLASSIC",
        jpVerticalTag: "システム構築",
        parallaxSpeed: -30,
        definition: {
          jpWord: "生き甲斐",
          romanji: "ikigai",
          phonetic: "[i:ki'gar] noun . Japanese",
          meaning:
            "a reason for being; an encompassing purpose, passion and joy which gives an individual the satisfaction and a sense of meaning to life.",
        },
      },
      {
        id: "art-card-2",
        frameLabel: "FIG. 02 // FOCUS",
        jpVerticalTag: "精密実行",
        image: "/images/fig-03.jpg",
        parallaxSpeed: 20,
        containImage: true,
      },
      {
        id: "art-card-3",
        frameLabel: "FIG. 03 // FLOW",
        jpVerticalTag: "次元突破",
        image: "/images/fig-02.png",
        parallaxSpeed: -15,
      },
    ] as StaggeredArtworkCard[],
  },

  works: [
    {
      id: "work-01",
      index: "01",
      category: "ENTERPRISE OPERATIONS & SAP",
      period: "JAN 2026 – PRESENT",
      title: "Prama Hikvision India",
      jpSubtitle: "企業物流・SAPシステム運用",
      role: "Junior Officer – Dispatch (Vasai)",
      summary:
        "Managing end-to-end outbound dispatch of repaired, replaced, and urgent branch materials with zero daily pendency.",
      metrics: [
        "ZERO DAILY PENDENCY • ₹50K+ GST E-WAY BILLS",
        "SAP OUTWARD & MIS ANALYTICS",
      ],
      highlights: [
        "Executed Delivery Challan (DC) generation, Way-Bill booking, and SAP outward entries with serial/barcode verification.",
        "Generated GST E-Way Bills for ₹50,000+ high-value dispatches and compiled daily/monthly MIS reports in MS Excel.",
        "Supervised floor manpower and maintained min-max inventory levels with zero-wastage packaging reuse.",
      ],
      stack: [
        "Enterprise SAP",
        "MS Excel MIS",
        "VLOOKUP & Pivots",
        "GST E-Way Bill",
        "Serial Tracking",
      ],
      artworkImage: "/images/work.jpg",
    },
    {
      id: "work-02",
      index: "02",
      category: "CLIENT WEB APPLICATION",
      period: "JUL 2026 – NOV 2026",
      title: "MD Portable X-Ray Services",
      jpSubtitle: "医療診断プラットフォーム",
      role: "Full-Stack Web Developer & Technical SEO",
      summary:
        "Built, SEO-optimized, and deployed a mobile-first healthcare diagnostics website serving Mumbai, Navi Mumbai, and Thane.",
      metrics: [
        "LIVE CLIENT • LOCALBUSINESS JSON-LD SEO",
        "MUMBAI, NAVI MUMBAI & THANE",
      ],
      highlights: [
        "Engineered dedicated service pages (Portable X-Ray, ECG, Blood Test, Pet X-Ray) and regional local-SEO hub pages.",
        "Integrated WhatsApp booking continuation, quick-booking modals, and sticky mobile CTAs.",
        "Implemented dynamic sitemap.ts, robots.ts, Open Graph metadata, and JSON-LD schema (LocalBusiness, FAQ, AggregateRating).",
      ],
      stack: [
        "Next.js 16",
        "React 18",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "JSON-LD SEO",
      ],
      liveUrl: "https://portablexrayinmumbai.com/",
      artworkImage: "/images/MDPortableX-ray.png",
      containImage: true,
    },
    {
      id: "work-03",
      index: "03",
      category: "ACADEMIC FOUNDATION // BCA",
      period: "MAY 2025",
      title: "Sahyog College (BCA)",
      jpSubtitle: "コンピュータ応用学士",
      role: "Bachelor of Computer Applications",
      summary:
        "Graduated with an 8.08 CGPA, building core foundations in web engineering, relational databases, and software architecture.",
      metrics: [
        "8.08 CGPA • MAY 2025 GRADUATE",
        "WEB ENGINEERING & SYSTEMS FOUNDATION",
      ],
      highlights: [
        "Completed Bachelor of Computer Applications with an 8.08 CGPA, focusing on web technologies, DBMS, and software engineering.",
        "Developed full-stack academic web prototypes using HTML5, CSS3, JavaScript, and modern component architecture.",
        "Combined computer science fundamentals with structured operational rigor across real-world deployments.",
      ],
      stack: [
        "BCA (8.08 CGPA)",
        "Web Engineering",
        "DBMS & SQL",
        "Data Structures",
        "HTML5 / CSS3 / JS",
      ],
      artworkImage: "/images/edu.jpg",
    },
  ] as MangaWorkItem[],

  skillsMatrix: [
    {
      group: "WEB & PROGRAMMING",
      items: [
        "Next.js 16 (App Router)",
        "React 18",
        "TypeScript",
        "Python",
        "Tailwind CSS",
        "HTML5 / CSS3 / JS",
      ],
    },
    {
      group: "SEO & ANALYTICS",
      items: [
        "Technical SEO",
        "JSON-LD Schema",
        "Dynamic Sitemaps",
        "Core Web Vitals",
        "MS Excel (VLOOKUP / Pivots)",
        "MIS Reporting",
      ],
    },
    {
      group: "ENTERPRISE ERP & OPS",
      items: [
        "Enterprise SAP / WMS",
        "Delivery Challan & Way-Bill",
        "GST E-Way Bill (₹50K+)",
        "Barcode & Serial Verification",
        "TAT Compliance",
        "Inventory Control",
      ],
    },
  ],

  contact: {
    email: "sameershivgan18@gmail.com",
    location: "Mumbai, Maharashtra, India",
    socials: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/sameer-shivgan/" },
      { label: "GitHub", url: "https://github.com/Sameer1314" },
      { label: "Live Client Work", url: "https://portablexrayinmumbai.com/" },
    ],
  },
};
