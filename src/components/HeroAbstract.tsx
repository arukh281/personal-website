import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "./Icons";

type Mote = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
};

export default function HeroAbstract() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 });
  const [playing, setPlaying] = useState(true);
  const playingRef = useRef(true);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = "/art/hero-terrace.jpg";

    // Offscreen low-res pixel buffer for authentic crisp pixelation
    const pxCanvas = document.createElement("canvas");
    const pxCtx = pxCanvas.getContext("2d");

    const motes: Mote[] = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: 0.004 + Math.random() * 0.008,
      vy: -0.006 - Math.random() * 0.009,
      size: 4 + (i % 3) * 2,
      alpha: 0.35 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }));

    let raf = 0;
    let lastTs = performance.now();
    let t = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = Math.max(1, parent.clientWidth);
      const h = Math.max(1, parent.clientHeight);
      canvas.width = w;
      canvas.height = h;

      // Pixel grid ~4px per logical pixel for crisp pixelated aesthetic
      const pixelSize = 4;
      pxCanvas.width = Math.max(160, Math.round(w / pixelSize));
      pxCanvas.height = Math.max(100, Math.round(h / pixelSize));
    };

    resize();
    window.addEventListener("resize", resize);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      if (playingRef.current) t += dt;

      const p = pointerRef.current;
      p.x += (p.tx - p.x) * 0.055;
      p.y += (p.ty - p.y) * 0.055;

      const w = canvas.width;
      const h = canvas.height;

      if (img.complete && img.naturalWidth > 0 && pxCtx) {
        const pw = pxCanvas.width;
        const ph = pxCanvas.height;
        const scale = Math.max(pw / img.naturalWidth, ph / img.naturalHeight) * 1.06;
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        const dx = (pw - dw) / 2 + (0.5 - p.x) * 6 + Math.sin(t * 0.3) * 1.5;
        const dy = (ph - dh) * 0.85 + (0.5 - p.y) * 4 + Math.cos(t * 0.25) * 1;

        pxCtx.imageSmoothingEnabled = false;
        pxCtx.clearRect(0, 0, pw, ph);
        pxCtx.drawImage(img, dx, dy, dw, dh);

        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(pxCanvas, 0, 0, pw, ph, 0, 0, w, h);
      }

      // Square pixel morning light motes
      for (const m of motes) {
        if (playingRef.current) {
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          if (m.x > 1.04) m.x = -0.04;
          if (m.y < -0.04) m.y = 1.04;
        }
        const twinkle = 0.5 + 0.5 * Math.sin(t * 2.1 + m.phase);
        ctx.fillStyle = `rgba(255, 252, 230, ${(m.alpha * twinkle).toFixed(3)})`;
        const snapX = Math.round((m.x * w) / 4) * 4;
        const snapY = Math.round((m.y * h) / 4) * 4;
        ctx.fillRect(snapX, snapY, m.size, m.size);
      }

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="evo-hero-bg-stage"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.tx = (e.clientX - rect.left) / rect.width;
        pointerRef.current.ty = (e.clientY - rect.top) / rect.height;
      }}
      onPointerLeave={() => {
        pointerRef.current.tx = 0.5;
        pointerRef.current.ty = 0.5;
      }}
    >
      <canvas
        ref={canvasRef}
        className="evo-abstract-canvas evo-pixel-canvas"
        aria-label="Pixelated mountain terrace observatory artwork"
      />
      <button
        type="button"
        className="evo-media-ctrl evo-hero-motion-btn"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pause motion" : "Play motion"}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
    </div>
  );
}
