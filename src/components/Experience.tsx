import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

type HNode = {
  id: string;
  branch: string;
  title: string;
  sub: string;
  detail: string;
  status: "head" | "active" | "merged" | "init";
  x: number; // 0..1120
  y: number; // 0..340
  labelPos: "top" | "bottom";
};

const NODES: HNode[] = [
  {
    id: "manipal",
    branch: "main",
    title: "Manipal University",
    sub: "2022 – 2026",
    detail: "B.Tech Computer Science · Manipal University Jaipur (2022 – 2026)",
    status: "init",
    x: 92,
    y: 170,
    labelPos: "bottom",
  },
  {
    id: "iitr",
    branch: "feat/iit-roorkee",
    title: "IIT Roorkee",
    sub: "Jun – Jul '25",
    detail: "Research Intern · Unsupervised PolSAR terrain clustering (Jun – Jul 2025)",
    status: "merged",
    x: 425,
    y: 116,
    labelPos: "top",
  },
  {
    id: "patent",
    branch: "feat/patent",
    title: "Patent · 202511066102 A",
    sub: "Jul '25 · Published · Patent pending",
    detail:
      "Indian Patent Application No. 202511066102 A · Published application · Patent pending (25 Jul 2025)",
    status: "merged",
    x: 268,
    y: 64,
    labelPos: "top",
  },
  {
    id: "intact",
    branch: "feat/intact",
    title: "Intact Group",
    sub: "Jul '25 – Jan '26",
    detail: "Automation Intern · Playwright QA automation (Jul 2025 – Jan 2026)",
    status: "merged",
    x: 590,
    y: 64,
    labelPos: "top",
  },
  {
    id: "sss_intern",
    branch: "feat/sss-defence",
    title: "SSS Defence Intern",
    sub: "Mar – Sep '26",
    detail: "ML & Hardware Intern · Acoustic drone array & deployment (Mar – Sep 2026)",
    status: "merged",
    x: 605,
    y: 238,
    labelPos: "bottom",
  },
  {
    id: "degree",
    branch: "main",
    title: "Degree",
    sub: "2026",
    detail: "B.Tech CSE Complete · Manipal University Jaipur",
    status: "merged",
    x: 715,
    y: 170,
    labelPos: "top",
  },
  {
    id: "sss_ft",
    branch: "feat/sss-defence",
    title: "SSS Defence Full-time",
    sub: "Software · Sep – Dec 31",
    detail: "ML, Network & Hardware · 49-mic acoustic detection & hardware (Sep – Dec 31, 2026)",
    status: "merged",
    x: 805,
    y: 238,
    labelPos: "bottom",
  },
  {
    id: "katidhan",
    branch: "feat/katidhan",
    title: "Katidhan",
    sub: "Ongoing",
    detail: "Part-time Tech Consultant · EWS dashboard for animal detection (Ongoing)",
    status: "active",
    x: 855,
    y: 68,
    labelPos: "top",
  },
  {
    id: "ortrovert",
    branch: "feat/ortrovert",
    title: "Ortrovert",
    sub: "Ongoing",
    detail: "Co-founder · ortrovert.com (Ongoing)",
    status: "active",
    x: 955,
    y: 108,
    labelPos: "top",
  },
  {
    id: "bairagi",
    branch: "feat/bairagi-films",
    title: "Bairagi Films",
    sub: "Ongoing",
    detail: "Creative tech & product builds · bairagifilms.com (Ongoing)",
    status: "active",
    x: 1015,
    y: 252,
    labelPos: "bottom",
  },
  {
    id: "family",
    branch: "HEAD → main",
    title: "Family Business",
    sub: "Jan 2027",
    detail: "Joining full-time Jan 2027 · Operations, systems & growth",
    status: "head",
    x: 1045,
    y: 170,
    labelPos: "top",
  },
];

type HEdge = {
  id: string;
  d: string;
  branchIds: string[];
  kind: "trunk" | "branch" | "merge";
};

const EDGES: HEdge[] = [
  {
    id: "trunk-main",
    d: "M 92 170 L 1045 170",
    branchIds: ["manipal", "degree", "family"],
    kind: "trunk",
  },
  {
    id: "patent-fork",
    d: "M 135 170 C 180 170, 200 64, 268 64",
    branchIds: ["patent"],
    kind: "branch",
  },
  {
    id: "iitr-fork",
    d: "M 290 170 C 335 170, 355 116, 425 116",
    branchIds: ["iitr"],
    kind: "branch",
  },
  {
    id: "intact-fork",
    d: "M 435 170 C 485 170, 510 64, 590 64",
    branchIds: ["intact"],
    kind: "branch",
  },
  {
    id: "sss-branch",
    d: "M 500 170 C 535 170, 550 238, 605 238 L 805 238",
    branchIds: ["sss_intern", "sss_ft"],
    kind: "branch",
  },
  {
    id: "katidhan-fork",
    d: "M 755 170 C 795 170, 810 68, 855 68",
    branchIds: ["katidhan"],
    kind: "branch",
  },
  {
    id: "ortrovert-fork",
    d: "M 865 170 C 905 170, 920 108, 955 108",
    branchIds: ["ortrovert"],
    kind: "branch",
  },
  {
    id: "bairagi-fork",
    d: "M 905 170 C 945 170, 965 252, 1015 252",
    branchIds: ["bairagi"],
    kind: "branch",
  },
];

export default function Experience() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string>("family");
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="evo-section" id="experience">
      <div className="evo-container">
        <Reveal>
          <h2 className="evo-section-display">Where I've been.</h2>
        </Reveal>

        <div
          ref={wrapRef}
          className={`git-h-scroll${inView ? " is-drawn" : ""}`}
        >
          <div className="git-h-stage">
            <svg
              className="git-h-svg"
              viewBox="0 0 1120 370"
              preserveAspectRatio="none"
              aria-hidden
            >
              {EDGES.map((edge) => {
                const isActive = edge.branchIds.includes(selectedId);
                return (
                  <path
                    key={edge.id}
                    d={edge.d}
                    className={`git-edge${
                      edge.kind === "merge" ? " git-edge-merge" : ""
                    }${isActive ? " is-active" : ""}`}
                  />
                );
              })}

              {NODES.map((node) => {
                const isActive = selectedId === node.id;
                const isLive = node.status === "head" || node.status === "active";
                return (
                  <g key={node.id}>
                    {isLive && (
                      <circle cx={node.x} cy={node.y} r="13" className="git-node-pulse" />
                    )}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isActive ? 7.5 : 5.5}
                      className={`git-node git-node-${node.status}${
                        isActive ? " is-active" : ""
                      }`}
                    />
                  </g>
                );
              })}
            </svg>

            {NODES.map((node) => {
              const isSelected = selectedId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  className={`git-h-node-btn pos-${node.labelPos}${
                    isSelected ? " is-selected" : ""
                  }`}
                  style={{
                    left: `${(node.x / 1120) * 100}%`,
                    top: `${(node.y / 370) * 100}%`,
                  }}
                  onClick={() => setSelectedId(node.id)}
                  onMouseEnter={() => setSelectedId(node.id)}
                  aria-pressed={isSelected}
                  aria-label={`${node.title} (${node.sub})`}
                >
                  <span className="git-h-label-wrap">
                    <span className="git-h-title">{node.title}</span>
                    <span className="git-h-sub">{node.sub}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <ol className="tl-list">
          {NODES.map((node) => (
            <li
              key={node.id}
              className={`tl-item${node.status === "active" ? " is-live" : ""}`}
            >
              <span className="tl-title">{node.title}</span>
              <span className="tl-sub">{node.sub}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
