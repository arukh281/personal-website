import { CSSProperties, useState } from "react";
import Reveal from "./Reveal";

type IconKind =
  | "chip"
  | "wasm"
  | "gpu"
  | "py"
  | "torch"
  | "wave"
  | "bolt"
  | "box"
  | "code"
  | "db"
  | "layers"
  | "next"
  | "net"
  | "lock";

type StackCell =
  | { kind: "center" }
  | {
      kind: "tile";
      front: string;
      back: string;
      meta: string;
      icon: IconKind;
    };

const CELLS: StackCell[] = [
  { kind: "tile", front: "C++17", back: "10 ms", meta: "AudioWorklet", icon: "chip" },
  { kind: "tile", front: "WASM", back: "On-device", meta: "Zero upload", icon: "wasm" },
  { kind: "tile", front: "CUDA", back: "Jetson", meta: "Orin edge", icon: "gpu" },
  { kind: "tile", front: "Python", back: "ML Core", meta: "Pipelines", icon: "py" },
  { kind: "tile", front: "PyTorch", back: "Training", meta: "Synthetic", icon: "torch" },

  { kind: "tile", front: "GCC-PHAT", back: "Array", meta: "Beamforming", icon: "wave" },
  { kind: "tile", front: "FastAPI", back: "EWS / CRM", meta: "Async API", icon: "bolt" },
  { kind: "center" },
  { kind: "tile", front: "Docker", back: "Deploy", meta: "Containers", icon: "box" },
  { kind: "tile", front: "TypeScript", back: "EWS / CRM", meta: "Product UI", icon: "code" },

  { kind: "tile", front: "PostgreSQL", back: "PostGIS", meta: "Async ORM", icon: "db" },
  { kind: "tile", front: "React 19", back: "UI", meta: "Ortrovert", icon: "layers" },
  { kind: "tile", front: "Next.js", back: "Apps", meta: "CRM & ERP", icon: "next" },
  { kind: "tile", front: "Networking", back: "Hardware", meta: "Edge ops", icon: "net" },
  { kind: "tile", front: "AES-GCM", back: "SwiftShare", meta: "Encrypted", icon: "lock" },
];

const STACK_NAMES = CELLS.filter(
  (c): c is Extract<StackCell, { kind: "tile" }> => c.kind === "tile"
).map((c) => c.front);

function TechGlyph({ kind }: { kind: IconKind }) {
  return (
    <svg
      className="evo-flip-pixel-icon"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {kind === "chip" && (
        <>
          <rect x="4" y="4" width="8" height="8" rx="1.5" />
          <path d="M6.5 1.5v2.5M9.5 1.5v2.5M6.5 12v2.5M9.5 12v2.5M1.5 6.5H4M1.5 9.5H4M12 6.5h2.5M12 9.5h2.5" />
        </>
      )}
      {kind === "wasm" && (
        <>
          <rect x="2.5" y="2.5" width="11" height="11" rx="2" />
          <path d="M5 6.5 6.3 10.5 8 7.5 9.7 10.5 11 6.5" />
        </>
      )}
      {kind === "gpu" && (
        <>
          <rect x="2" y="4" width="12" height="8" rx="1.5" />
          <circle cx="6" cy="8" r="1.5" />
          <circle cx="10.5" cy="8" r="1.5" />
        </>
      )}
      {kind === "py" && (
        <>
          <path d="M5.5 7V4.5a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2V8H5.5a2 2 0 0 0-2 2v1.5a2 2 0 0 0 2 2H8" />
          <path d="M10.5 9v2.5a2 2 0 0 1-2 2h-1" />
        </>
      )}
      {kind === "torch" && (
        <path d="M8 2c2 2.2 3.5 4.2 3.5 6.5a3.5 3.5 0 1 1-7 0c0-1.4.6-2.8 1.5-4.1.4 1 .9 1.6 2 1.6-1-1.4-.8-2.8 0-4Z" />
      )}
      {kind === "wave" && (
        <path d="M1.5 8h2l1.5-4.5 2 9 2-7 1.5 4.5 1.5-2h2.5" />
      )}
      {kind === "bolt" && <path d="M9 1.5 3.5 9H8l-1 5.5L12.5 7H8l1-5.5Z" />}
      {kind === "box" && (
        <>
          <path d="M8 2 13.5 5v6L8 14 2.5 11V5L8 2Z" />
          <path d="M2.5 5 8 8l5.5-3M8 8v6" />
        </>
      )}
      {kind === "code" && <path d="M5.5 5 2.5 8l3 3M10.5 5l3 3-3 3M9 3.5 7 12.5" />}
      {kind === "db" && (
        <>
          <ellipse cx="8" cy="4" rx="5" ry="1.8" />
          <path d="M3 4v8c0 1 2.2 1.8 5 1.8s5-.8 5-1.8V4" />
          <path d="M3 8c0 1 2.2 1.8 5 1.8s5-.8 5-1.8" />
        </>
      )}
      {kind === "layers" && (
        <>
          <path d="m8 2.5 5.5 3-5.5 3-5.5-3 5.5-3Z" />
          <path d="m2.5 8.5 5.5 3 5.5-3" />
          <path d="m2.5 11.5 5.5 3 5.5-3" />
        </>
      )}
      {kind === "next" && (
        <>
          <circle cx="8" cy="8" r="5.5" />
          <path d="M5.8 10.5V5.5l4.8 6M10.2 5.5v3" />
        </>
      )}
      {kind === "net" && (
        <>
          <circle cx="8" cy="3.5" r="1.5" />
          <circle cx="3.5" cy="12" r="1.5" />
          <circle cx="12.5" cy="12" r="1.5" />
          <path d="M8 5v3M8 8 4.5 10.8M8 8l3.5 2.8" />
        </>
      )}
      {kind === "lock" && (
        <>
          <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
          <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
        </>
      )}
    </svg>
  );
}

export default function ColorFlipGrid() {
  const [flippedSet, setFlippedSet] = useState<Record<string, boolean>>({});

  const toggleTile = (front: string) => {
    setFlippedSet((prev) => ({ ...prev, [front]: !prev[front] }));
  };

  return (
    <section className="evo-section evo-stack-section" aria-label="Technical stack">
      <div className="evo-container">
        <Reveal>
          <div className="evo-flip-mosaic">
            {CELLS.map((cell, idx) => {
              const col = idx % 5;
              const row = Math.floor(idx / 5);
              const sliceStyle: CSSProperties = {
                backgroundImage: "url(/art/stack-mosaic.jpg)",
                backgroundSize: "500% 300%",
                backgroundPosition: `${(col / 4) * 100}% ${(row / 2) * 100}%`,
              };

              if (cell.kind === "center") {
                return (
                  <div
                    key="stack-center"
                    className="evo-flip-cell evo-flip-center"
                    style={sliceStyle}
                  >
                    <h2 className="evo-flip-center-title">Stack.</h2>
                  </div>
                );
              }

              const isFlipped = !!flippedSet[cell.front];

              return (
                <div
                  key={cell.front}
                  className={`evo-flip-cell${isFlipped ? " is-flipped" : ""}`}
                  onClick={() => toggleTile(cell.front)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isFlipped}
                  aria-label={`${cell.front} — ${cell.back} (${cell.meta})`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleTile(cell.front);
                    }
                  }}
                >
                  <div className="evo-flip-inner">
                    <div
                      className="evo-flip-face evo-flip-art"
                      style={sliceStyle}
                    />
                    <div
                      className="evo-flip-face evo-flip-back"
                      style={sliceStyle}
                    >
                      <div className="evo-flip-back-tint" aria-hidden />
                      <div className="evo-flip-back-content">
                        <TechGlyph kind={cell.icon} />
                        <span className="evo-flip-label">{cell.front}</span>
                        <span className="evo-flip-sub">{cell.meta}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <ul className="evo-stack-index">
            {STACK_NAMES.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
