import { useCallback, useEffect, useRef, useState } from "react";
import { PlusIcon, ResetIcon, ShakeIcon } from "./Icons";
import Reveal from "./Reveal";

type BallSpec = {
  id: number;
  label: string;
  kind: "wave" | "chip" | "lens" | "drum" | "code" | "mic" | "spark";
  r: number;
};

type BallBody = BallSpec & {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
};

const INITIAL_SPECS: Omit<BallSpec, "id">[] = [
  { label: "Audio", kind: "mic", r: 64 },
  { label: "CUDA", kind: "chip", r: 62 },
  { label: "WASM", kind: "code", r: 60 },
  { label: "Signal", kind: "wave", r: 64 },
  { label: "Lens", kind: "lens", r: 58 },
  { label: "Drum", kind: "drum", r: 62 },
];

const EXTRA_SPECS: Omit<BallSpec, "id">[] = [
  { label: "Agent", kind: "spark", r: 58 },
  { label: "Jetson", kind: "chip", r: 60 },
  { label: "Beam", kind: "wave", r: 56 },
];

function TokenIcon({ kind }: { kind: BallSpec["kind"] }) {
  switch (kind) {
    case "mic":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="9" y="2" width="6" height="11" rx="3" />
          <path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8" />
        </svg>
      );
    case "chip":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </svg>
      );
    case "code":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m8 8-5 4 5 4M16 8l5 4-5 4M13 4l-2 16" />
        </svg>
      );
    case "wave":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <path d="M3 12v0M7 8v8M11 4v16M15 7v10M19 10v4M22 12v0" />
        </svg>
      );
    case "lens":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 7h3l2-2h6l2 2h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" />
          <circle cx="12" cy="13" r="3.5" />
        </svg>
      );
    case "drum":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <ellipse cx="12" cy="9" rx="8" ry="4" />
          <path d="M4 9v7c0 2.2 3.6 4 8 4s8-1.8 8-4V9" />
          <path d="m7 3 4 4M17 3l-4 4" />
        </svg>
      );
    default:
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z" />
        </svg>
      );
  }
}

export default function PhysicsPlayground() {
  const stageRef = useRef<HTMLDivElement>(null);
  const bodiesRef = useRef<BallBody[]>([]);
  const ballElsRef = useRef<Map<number, HTMLDivElement>>(new Map());
  const dragRef = useRef<{ id: number; offX: number; offY: number; lastX: number; lastY: number } | null>(null);
  const nextIdRef = useRef(1);
  const [balls, setBalls] = useState<BallSpec[]>([]);

  const initBalls = useCallback(() => {
    const width = stageRef.current?.clientWidth || 1000;
    const scale = width < 640 ? 0.68 : 1;
    const created: BallBody[] = INITIAL_SPECS.map((spec, idx) => {
      const id = nextIdRef.current++;
      const r = Math.round(spec.r * scale);
      const spacing = Math.max(r * 2.1, (width - 120) / INITIAL_SPECS.length);
      return {
        ...spec,
        id,
        r,
        x: Math.min(width - r - 12, 80 + idx * spacing),
        y: 120 + (idx % 3) * 44,
        vx: (idx % 2 === 0 ? 1 : -1) * 0.8,
        vy: 0,
        rot: (idx - 2) * 8,
        vrot: 0,
      };
    });
    bodiesRef.current = created;
    setBalls(created.map(({ id, label, kind, r }) => ({ id, label, kind, r })));
  }, []);

  useEffect(() => {
    initBalls();
  }, [initBalls]);

  useEffect(() => {
    let raf = 0;
    const gravity = 0.42;
    const damping = 0.992;
    const bounce = 0.62;

    const step = () => {
      const stage = stageRef.current;
      if (stage) {
        const w = stage.clientWidth;
        const h = stage.clientHeight;
        const bodies = bodiesRef.current;

        for (const b of bodies) {
          if (dragRef.current?.id === b.id) continue;
          b.vy += gravity;
          b.vx *= damping;
          b.vy *= damping;
          b.x += b.vx;
          b.y += b.vy;
          b.rot += b.vx * 0.25;

          if (b.x - b.r < 8) {
            b.x = 8 + b.r;
            b.vx = Math.abs(b.vx) * bounce;
          } else if (b.x + b.r > w - 8) {
            b.x = w - 8 - b.r;
            b.vx = -Math.abs(b.vx) * bounce;
          }

          if (b.y - b.r < 8) {
            b.y = 8 + b.r;
            b.vy = Math.abs(b.vy) * bounce;
          } else if (b.y + b.r > h - 8) {
            b.y = h - 8 - b.r;
            b.vy = -Math.abs(b.vy) * bounce;
            if (Math.abs(b.vy) < 0.7) b.vy = 0;
            b.vx *= 0.96;
          }
        }

        // Pairwise circle-circle collisions
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i];
            const b = bodies[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 0.001;
            const minDist = a.r + b.r + 2;
            if (dist < minDist) {
              const overlap = (minDist - dist) * 0.5;
              const nx = dx / dist;
              const ny = dy / dist;
              if (dragRef.current?.id !== a.id) {
                a.x -= nx * overlap;
                a.y -= ny * overlap;
              }
              if (dragRef.current?.id !== b.id) {
                b.x += nx * overlap;
                b.y += ny * overlap;
              }
              const rvx = b.vx - a.vx;
              const rvy = b.vy - a.vy;
              const velAlongNormal = rvx * nx + rvy * ny;
              if (velAlongNormal < 0) {
                const impulse = -(1 + bounce) * velAlongNormal * 0.5;
                if (dragRef.current?.id !== a.id) {
                  a.vx -= impulse * nx;
                  a.vy -= impulse * ny;
                }
                if (dragRef.current?.id !== b.id) {
                  b.vx += impulse * nx;
                  b.vy += impulse * ny;
                }
              }
            }
          }
        }

        for (const b of bodies) {
          const el = ballElsRef.current.get(b.id);
          if (el) {
            el.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0) rotate(${b.rot.toFixed(1)}deg)`;
          }
        }
      }
      raf = window.requestAnimationFrame(step);
    };

    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const addBall = () => {
    if (bodiesRef.current.length >= 14) return;
    const width = stageRef.current?.clientWidth || 800;
    const scale = width < 640 ? 0.68 : 1;
    const template = EXTRA_SPECS[bodiesRef.current.length % EXTRA_SPECS.length];
    const id = nextIdRef.current++;
    const r = Math.round(template.r * scale);
    const created: BallBody = {
      ...template,
      id,
      r,
      x: width * 0.3 + Math.random() * (width * 0.4),
      y: 72,
      vx: (Math.random() - 0.5) * 6,
      vy: 2,
      rot: (Math.random() - 0.5) * 24,
      vrot: 0,
    };
    bodiesRef.current = [...bodiesRef.current, created];
    setBalls((prev) => [...prev, { id, label: created.label, kind: created.kind, r }]);
  };

  const shakeBalls = () => {
    for (const b of bodiesRef.current) {
      b.vy -= 12 + Math.random() * 8;
      b.vx += (Math.random() - 0.5) * 14;
    }
  };

  return (
    <section className="evo-section" aria-label="Interactive craft playground">
      <div className="evo-container">
        <Reveal>
          <div className="evo-playground">
            <div className="evo-marquee-track" aria-hidden>
              <span className="evo-marquee-text">
                Real. Smart. Spirited. Dependable.
              </span>
              <span className="evo-marquee-text">
                Real. Smart. Spirited. Dependable.
              </span>
            </div>

            <div
              ref={stageRef}
              className="evo-physics-stage"
              onPointerMove={(e) => {
                if (!dragRef.current || !stageRef.current) return;
                const rect = stageRef.current.getBoundingClientRect();
                const px = e.clientX - rect.left;
                const py = e.clientY - rect.top;
                const body = bodiesRef.current.find((b) => b.id === dragRef.current?.id);
                if (!body) return;
                body.vx = (px - dragRef.current.lastX) * 0.7;
                body.vy = (py - dragRef.current.lastY) * 0.7;
                body.x = px + dragRef.current.offX;
                body.y = py + dragRef.current.offY;
                dragRef.current.lastX = px;
                dragRef.current.lastY = py;
              }}
              onPointerUp={() => {
                dragRef.current = null;
              }}
              onPointerLeave={() => {
                dragRef.current = null;
              }}
            >
              {balls.map((b) => (
                <div
                  key={b.id}
                  ref={(el) => {
                    if (el) ballElsRef.current.set(b.id, el);
                    else ballElsRef.current.delete(b.id);
                  }}
                  className="evo-physics-ball"
                  style={{ width: b.r * 2, height: b.r * 2 }}
                  onPointerDown={(e) => {
                    if (!stageRef.current) return;
                    const rect = stageRef.current.getBoundingClientRect();
                    const px = e.clientX - rect.left;
                    const py = e.clientY - rect.top;
                    const body = bodiesRef.current.find((item) => item.id === b.id);
                    if (!body) return;
                    dragRef.current = {
                      id: b.id,
                      offX: body.x - px,
                      offY: body.y - py,
                      lastX: px,
                      lastY: py,
                    };
                  }}
                  title="Drag and toss"
                >
                  <TokenIcon kind={b.kind} />
                  <span className="evo-physics-ball-label">{b.label}</span>
                </div>
              ))}
            </div>

            <div className="evo-playground-controls">
              <button
                type="button"
                className="evo-playground-btn"
                onClick={addBall}
                aria-label="Add icon"
                title="Add icon"
              >
                <PlusIcon />
              </button>
              <button
                type="button"
                className="evo-playground-btn"
                onClick={shakeBalls}
                aria-label="Shake icons"
                title="Shake icons"
              >
                <ShakeIcon />
              </button>
              <button
                type="button"
                className="evo-playground-btn"
                onClick={initBalls}
                aria-label="Reset icons"
                title="Reset icons"
              >
                <ResetIcon />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
