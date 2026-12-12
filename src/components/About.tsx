import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { ChevronLeft, ChevronRight, PauseIcon, PlayIcon } from "./Icons";
import Reveal from "./Reveal";

const pillarSlides = [
  {
    kicker: "01 — Hardware",
    title: "SSS Defence",
    desc: "ML, network & Jetson deployment · Ending Dec 31.",
    tone: "tone-lilac",
    art: "rings",
  },
  {
    kicker: "02 — Systems",
    title: "Katidhan & CRMs",
    desc: "Animal-detection EWS · Tour & real-estate CRMs.",
    tone: "tone-marigold",
    art: "blocks",
  },
  {
    kicker: "03 — Creative",
    title: "Bairagi Films & Ortrovert",
    desc: "bairagifilms.com/tech · ortrovert.com.",
    tone: "tone-indigo",
    art: "nodes",
  },
] as const;

function PillarArt({ kind }: { kind: (typeof pillarSlides)[number]["art"] }) {
  if (kind === "rings") {
    return (
      <svg width="160" height="120" viewBox="0 0 180 140" fill="none" aria-hidden>
        <circle cx="90" cy="70" r="56" stroke="currentColor" strokeWidth="3" strokeOpacity="0.35" />
        <circle cx="90" cy="70" r="38" stroke="currentColor" strokeWidth="3" strokeOpacity="0.65" />
        <circle cx="90" cy="70" r="18" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "blocks") {
    return (
      <svg width="160" height="120" viewBox="0 0 180 140" fill="none" aria-hidden>
        <rect x="24" y="24" width="56" height="56" rx="14" fill="currentColor" fillOpacity="0.25" />
        <rect x="64" y="42" width="56" height="56" rx="14" fill="currentColor" fillOpacity="0.55" />
        <rect x="102" y="60" width="56" height="56" rx="14" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg width="160" height="120" viewBox="0 0 180 140" fill="none" aria-hidden>
      <path d="M30 100 L72 44 L112 80 L150 34" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="30" cy="100" r="9" fill="currentColor" />
      <circle cx="72" cy="44" r="9" fill="currentColor" />
      <circle cx="112" cy="80" r="9" fill="currentColor" />
      <circle cx="150" cy="34" r="9" fill="currentColor" />
    </svg>
  );
}

export default function About() {
  const { about, location } = profile;
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % pillarSlides.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [playing]);

  const current = pillarSlides[idx];

  return (
    <section className="evo-section" id="about">
      <div className="evo-container">
        <Reveal>
          <h2 className="evo-section-display">Build. Deploy. Ship.</h2>
        </Reveal>

        <div className="evo-split-2">
          <Reveal className="evo-about-editorial">
            <div>
              <p className="evo-about-headline">{about.headline}</p>
              <div className="evo-chip-stack">
                <span className="evo-info-chip">SSS Defence → Dec 31</span>
                <span className="evo-info-chip">Family Business → Next</span>
                <span className="evo-info-chip">Katidhan EWS</span>
                <span className="evo-info-chip">Bairagi Films</span>
                <span className="evo-info-chip">Ortrovert</span>
                <span className="evo-info-chip">Custom CRMs</span>
              </div>
            </div>
            <div className="evo-about-meta-row">
              <span className="evo-about-also">{about.also}</span>
              <span className="evo-location-pill">{location}</span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className={`evo-slideshow ${current.tone}`}>
              <div className="evo-slideshow-top">
                <span className="evo-slideshow-kicker">{current.kicker}</span>
                <span className="evo-slideshow-kicker">
                  {idx + 1} / {pillarSlides.length}
                </span>
              </div>

              <div key={idx} className="evo-slideshow-art evo-slide-anim">
                <PillarArt kind={current.art} />
              </div>

              <div className="evo-slideshow-footer">
                <div key={`t-${idx}`} className="evo-slide-anim">
                  <h3 className="evo-slideshow-title">{current.title}</h3>
                  <p className="evo-slideshow-desc">{current.desc}</p>
                </div>

                <div className="evo-media-ctrl-group">
                  <button
                    type="button"
                    className="evo-media-ctrl"
                    onClick={() =>
                      setIdx(
                        (i) => (i - 1 + pillarSlides.length) % pillarSlides.length
                      )
                    }
                    aria-label="Previous pillar"
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    type="button"
                    className="evo-media-ctrl"
                    onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                  >
                    {playing ? <PauseIcon /> : <PlayIcon />}
                  </button>
                  <button
                    type="button"
                    className="evo-media-ctrl"
                    onClick={() => setIdx((i) => (i + 1) % pillarSlides.length)}
                    aria-label="Next pillar"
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
