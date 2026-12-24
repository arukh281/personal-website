type Stat = { value: string; label: string };

// Full-width cards with room for detail. Every fact here comes from the
// owner; do not add numbers, users or claims that they have not given.
export type FeatureProject = {
  num: string;
  title: readonly string[];
  highlight: string | null;
  tag: string;
  summary: string;
  detail: string;
  stats?: readonly Stat[];
  note?: string;
  stack: readonly string[];
  status?: string;
  link: { href: string; label: string } | null;
  tone: "light" | "dark";
};

export type ExperienceItem = {
  year: string;
  role: string;
  title: string | null;
  dates: string | null;
  line: string;
};

export type CompactProject = {
  num: string;
  title: readonly string[];
  highlight: string | null;
  tag: string;
  image: string;
  summary: string;
  stack: readonly string[];
  link: string;
  variant: "light" | "dark" | "accent";
  deco: "x" | "lines" | "grid";
  offset: boolean;
};

export const profile = {
  name: { first: "ARADHYA", last: "KHANDELWAL" },
  tagline: {
    line1: "Aradhya",
    accent: "Khandelwal.",
    line2: "",
  },
  location: "Bangalore",
  locationSub: "Open to anywhere",
  links: {
    email: "arukhandelwal281@gmail.com",
    phone: "+91 7017341223",
    phoneTel: "tel:+917017341223",
    github: "https://github.com/arukh281",
    linkedin: "https://www.linkedin.com/in/aradhya-khandelwal281/",
    website: "https://aradhyakhandelwal.in",
  },
  cvs: [
    {
      label: "AI Engineer",
      href: "/cv/Aradhya_Khandelwal_CV_AI_Engineer.pdf",
    },
    {
      label: "Audio ML",
      href: "/cv/Aradhya_Khandelwal_CV_Audio_ML.pdf",
    },
  ],
  about: {
    headline: "Intuition meets silicon.",
    body: "ML, hardware deployment & live web systems.",
    also: "Drummer · Photographer · Traveller · Home chef",
  },
  pillars: ["BUILD", "RESEARCH", "CREATE"] as const,
  featured: [
    {
      num: "01",
      title: ["Katidhan", "EWS"],
      highlight: "EWS",
      tag: "Wildlife EWS",
      summary:
        "Wildlife early warning dashboard for live field camera detections, offline maps, and escalated alerts.",
      detail:
        "Field devices stream detections, device health, and deterrent outcomes into an offline-capable map and alert escalation console.",
      stack: ["React", "TypeScript", "Leaflet", "Protomaps", "PostGIS"],
      link: { href: "https://katidhan.com", label: "Katidhan" },
      tone: "light",
    },
    {
      num: "02",
      title: ["TWM", "CRM"],
      highlight: "CRM",
      tag: "Expedition CRM",
      summary:
        "Self-hosted expedition lead CRM with Meta ad attribution, form builder, and automated WhatsApp follow-ups.",
      detail:
        "Replaces third-party marketing tools with an owned lead pipeline, campaign link builder, and bulk triage.",
      stack: ["Next.js", "FastAPI", "SQLAlchemy", "Celery", "PostgreSQL"],
      link: null,
      tone: "light",
    },
    {
      num: "03",
      title: ["Moradabad", "Internal Tool"],
      highlight: "Internal",
      tag: "Operations & Ledger",
      summary:
        "Internal vendor ledger, GSTIN/HSN directory, tax invoice PDF generator, Paytm statement parser, and WhatsApp alerts.",
      detail:
        "Dual-backed Next.js ledger app paired with Python invoice, statement, and Twilio WhatsApp automation.",
      stack: ["Next.js", "Supabase", "Firebase", "Python", "Twilio"],
      link: null,
      tone: "light",
    },
    {
      num: "04",
      title: ["Ear", "mark"],
      highlight: "mark",
      tag: "Voice Isolation",
      summary:
        "In-browser personal voice isolation that lets a voice agent hear, and be interrupted by, only its enrolled speaker.",
      detail:
        "After a five-second enrolment, a small causal model keeps only the enrolled speaker's voice and outputs a personal voice-activity signal that gates barge-in. It runs in 10 ms hops with no lookahead, on a dependency-free C++17 engine compiled to WebAssembly and running in an AudioWorklet, so audio never leaves the machine.",
      note: "Planned evaluation: real room recordings, against DeepFilterNet3 and Silero VAD with speaker-verification gates.",
      stack: ["C++17", "WebAssembly", "AudioWorklet"],
      link: { href: "https://github.com/arukh281/EarMark", label: "GitHub" },
      tone: "light",
    },
    {
      num: "05",
      title: ["Acoustic", "drone", "detection"],
      highlight: "drone",
      tag: "SSS Defence",
      summary:
        "A deep learning drone detector for a multi-microphone array, trained on synthetic drones mixed into real recordings, that caught 89.4% of drone segments in 40 real field flights.",
      detail:
        "The synthetic data includes per-microphone gain error, timing jitter and dead channels. I diagnosed the model with branch knock-out ablations and hardened it with synthetic machinery hard negatives. CUDA signal-processing front end (whitening, cross-spectra, GCC-PHAT, beamforming), ported to NVIDIA Jetson Orin.",
      stats: [
        {
          value: "89.4%",
          label:
            "of drone segments caught across 40 real field flights (95% CI 87.7–90.9), on arrays with 15–30 dead microphones",
        },
        { value: "0.995", label: "synthetic validation AUROC" },
        {
          value: "0.79 → 0.04–0.16",
          label: "machinery look-alike scores, before and after hard negatives",
        },
      ],
      stack: ["Deep learning", "CUDA", "GCC-PHAT", "Beamforming", "Jetson Orin"],
      status: "Company project · code not public",
      link: null,
      tone: "light",
    },
    {
      num: "06",
      title: ["Ortrovert"],
      highlight: "Ortrovert",
      tag: "Co-founder",
      summary:
        "Multi-agent marketing platform that audits websites, plans campaigns and critiques content.",
      detail:
        "Seven platform writers, a topic planner, an adversarial critic and a four-stage campaign planner all share that audit.",
      stats: [
        { value: "48", label: "API routes" },
        { value: "594", label: "automated tests" },
      ],
      stack: [
        "FastAPI",
        "async SQLAlchemy",
        "PostgreSQL",
        "React 19",
        "Render",
      ],
      link: { href: "https://ortrovert.com", label: "Website" },
      tone: "dark",
    },
  ] satisfies readonly FeatureProject[],
  work: [
    {
      num: "07",
      title: ["Review", "Insights"],
      highlight: "Insights",
      tag: "Review Analytics",
      image: "/art/review-insights.jpg",
      summary:
        "Syncs Google Business Profile reviews and uses an LLM to sort them into buckets with health scores.",
      stack: ["LLM", "Google Business API", "Python"],
      link: "https://github.com/arukh281/review-insights",
      variant: "light",
      deco: "x",
      offset: false,
    },
    {
      num: "08",
      title: ["KALI"],
      highlight: "KALI",
      tag: "Quant Sandbox",
      image: "/art/kali.jpg",
      summary:
        "NSE paper-trading sandbox: four algorithms on isolated ledgers with HMM regimes, Kelly sizing, and daily post-close analysis.",
      stack: ["Python", "HMM", "Kelly Sizing", "NSE"],
      link: "https://github.com/arukh281/stock",
      variant: "dark",
      deco: "lines",
      offset: true,
    },
    {
      num: "09",
      title: ["Sensor", "Anomaly"],
      highlight: "Anomaly",
      tag: "Turbine Telemetry",
      image: "/art/sensor-anomaly.jpg",
      summary:
        "Real-time anomaly detection on NASA C-MAPSS turbofan sensor data with Isolation Forest, percentile alerting, and FastAPI.",
      stack: ["Isolation Forest", "FastAPI", "C-MAPSS"],
      link: "https://github.com/arukh281/sensor-anomaly",
      variant: "dark",
      deco: "lines",
      offset: false,
    },
    {
      num: "10",
      title: ["Swift", "Share"],
      highlight: null,
      tag: "Encrypted Transfer",
      image: "/art/swift-share.jpg",
      summary:
        "Anonymous encrypted file sharing with expiring access tokens on FastAPI, AES-GCM, and AWS S3.",
      stack: ["FastAPI", "AES-GCM", "AWS S3"],
      link: "https://github.com/arukh281/SwiftShare",
      variant: "accent",
      deco: "grid",
      offset: true,
    },
  ] satisfies readonly CompactProject[],
  experience: [
    {
      year: "Next",
      role: "Family Business",
      title: "Joining Jan 2027",
      dates: "Post Dec 31",
      line: "Operations, systems & growth.",
    },
    {
      year: "2026",
      role: "SSS Defence",
      title: "DeepTech · ML, Network & Hardware",
      dates: "Mar – Dec 31, 2026",
      line: "49-mic acoustic detection & hardware deployment.",
    },
    {
      year: "2026",
      role: "Katidhan",
      title: "Part-time Tech Consultant",
      dates: "Ongoing",
      line: "EWS dashboard for animal detection.",
    },
    {
      year: "2026",
      role: "Bairagi Films · Ortrovert · CRMs",
      title: "Product & Creative Tech",
      dates: "Ongoing",
      line: "bairagifilms.com/tech, ortrovert.com & custom CRMs.",
    },
    {
      year: "2025",
      role: "Intact Group · IIT Roorkee",
      title: "Automation & Research Intern",
      dates: "2025 – 2026",
      line: "Playwright QA & PolSAR terrain clustering.",
    },
    {
      year: "2022",
      role: "Manipal University Jaipur",
      title: "B.Tech Computer Science",
      dates: "2022 – 2026",
      line: "CGPA 8.16 · Startup Weekend Convener.",
    },
  ] satisfies readonly ExperienceItem[],
  // The patent is a published application. Never call it granted,
  // issued or awarded.
  ideas: [
    {
      title: "Indian Patent Application No. 202511066102 A",
      venue: "Published application · 25 Jul 2025",
      role: "Patent pending",
      link: null as string | null,
      kind: "patent" as const,
    },
  ],
  life: [
    { word: "DRUM", line: "Rhythm and timing", mark: "wave" as const },
    { word: "LENS", line: "Light and composition", mark: "circle" as const },
    { word: "ROAD", line: "Places and perspective", mark: "path" as const },
    { word: "COOKING", line: "Experiment and taste", mark: "spiral" as const },
  ],
  education:
    "Manipal University Jaipur — B.Tech Computer Science · CGPA 8.16",
} as const;
