import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, PauseIcon, PlayIcon } from "./Icons";
import Reveal from "./Reveal";

const visualSlides = [
  {
    tone: "tone-lilac",
    art: "rings",
  },
  {
    tone: "tone-marigold",
    art: "blocks",
  },
  {
    tone: "tone-indigo",
    art: "nodes",
  },
] as const;

function VisualArt({ kind }: { kind: (typeof visualSlides)[number]["art"] }) {
  if (kind === "rings") {
    return (
      <svg width="220" height="180" viewBox="0 0 180 140" fill="none" aria-hidden>
        <circle cx="90" cy="70" r="56" stroke="currentColor" strokeWidth="3.5" strokeOpacity="0.35" />
        <circle cx="90" cy="70" r="38" stroke="currentColor" strokeWidth="3.5" strokeOpacity="0.65" />
        <circle cx="90" cy="70" r="18" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "blocks") {
    return (
      <svg width="220" height="180" viewBox="0 0 180 140" fill="none" aria-hidden>
        <rect x="24" y="24" width="56" height="56" rx="14" fill="currentColor" fillOpacity="0.25" />
        <rect x="64" y="42" width="56" height="56" rx="14" fill="currentColor" fillOpacity="0.55" />
        <rect x="102" y="60" width="56" height="56" rx="14" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg width="220" height="180" viewBox="0 0 180 140" fill="none" aria-hidden>
      <path d="M30 100 L72 44 L112 80 L150 34" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="30" cy="100" r="9" fill="currentColor" />
      <circle cx="72" cy="44" r="9" fill="currentColor" />
      <circle cx="112" cy="80" r="9" fill="currentColor" />
      <circle cx="150" cy="34" r="9" fill="currentColor" />
    </svg>
  );
}

export default function RadiusMorphShowcase() {
  const [morphPaused, setMorphPaused] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [slidePlaying, setSlidePlaying] = useState(true);

  useEffect(() => {
    if (!slidePlaying) return;
    const id = window.setInterval(() => {
      setSlideIdx((i) => (i + 1) % visualSlides.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [slidePlaying]);

  const current = visualSlides[slideIdx];

  return (
    <section className="evo-section" aria-label="Motion studies">
      <div className="evo-container">
        <div className="evo-split-2">
          <Reveal>
            <div
              className={`evo-morph-card tone-surface${morphPaused ? " is-paused" : ""}`}
            >
              <div className="evo-morph-stage">
                <div className="evo-morph-outer">
                  <div className="evo-morph-mid">
                    <div className="evo-morph-core" />
                  </div>
                </div>
              </div>

              <div className="evo-slideshow-footer" style={{ justifyContent: "flex-end" }}>
                <button
                  type="button"
                  className="evo-media-ctrl"
                  onClick={() => setMorphPaused((p) => !p)}
                  aria-label={morphPaused ? "Play radius morph" : "Pause radius morph"}
                >
                  {morphPaused ? <PlayIcon /> : <PauseIcon />}
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className={`evo-slideshow ${current.tone}`}>
              <div key={slideIdx} className="evo-slideshow-art evo-slide-anim">
                <VisualArt kind={current.art} />
              </div>

              <div className="evo-slideshow-footer" style={{ justifyContent: "flex-end" }}>
                <div className="evo-media-ctrl-group">
                  <button
                    type="button"
                    className="evo-media-ctrl"
                    onClick={() =>
                      setSlideIdx(
                        (i) => (i - 1 + visualSlides.length) % visualSlides.length
                      )
                    }
                    aria-label="Previous slide"
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    type="button"
                    className="evo-media-ctrl"
                    onClick={() => setSlidePlaying((p) => !p)}
                    aria-label={slidePlaying ? "Pause slideshow" : "Play slideshow"}
                  >
                    {slidePlaying ? <PauseIcon /> : <PlayIcon />}
                  </button>
                  <button
                    type="button"
                    className="evo-media-ctrl"
                    onClick={() => setSlideIdx((i) => (i + 1) % visualSlides.length)}
                    aria-label="Next slide"
                  >
                    <ChevronRight />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
