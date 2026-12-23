import { CSSProperties } from "react";
import { profile } from "../data/profile";
import HeroAbstract from "./HeroAbstract";
import { ArrowDown } from "./Icons";
import PixelDissolveEdge from "./PixelDissolveEdge";

export default function Hero() {
  const lines = [
    profile.tagline.line1,
    profile.tagline.accent,
    profile.tagline.line2,
  ].filter(Boolean);

  return (
    <section className="evo-hero evo-hero-fullscreen" id="top">
      <HeroAbstract />
      <div className="evo-hero-scrim" aria-hidden />
      <PixelDissolveEdge edge="bottom" className="evo-hero-dissolve-mask" />

      <div className="evo-container evo-hero-foreground">
        <h1 className="evo-hero-title">
          {lines.map((line, lineIdx) => (
            <span className="evo-hero-line-mask" key={line}>
              <span className="evo-hero-title-line">
                {line.split("").map((ch, charIdx) => (
                  <span
                    key={`${line}-${charIdx}`}
                    className="evo-pixel-char"
                    style={
                      {
                        "--i": lineIdx * 8 + charIdx,
                      } as CSSProperties
                    }
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </h1>

        <div
          className="evo-hero-subrow evo-hero-animate"
          style={{ "--i": 3 } as CSSProperties}
        >
          <p className="evo-hero-meta" style={{ marginTop: 0 }}>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="evo-link-underline"
              style={{ padding: "2px 0", fontWeight: 600 }}
            >
              github.com/arukh281
            </a>
          </p>
          <div className="evo-hero-actions">
            <a className="evo-pill-btn evo-pill-btn-solid" href="#mosaic">
              Design work
              <ArrowDown />
            </a>
            <a className="evo-pill-btn evo-pill-btn-glass" href="#work">
              Engineering
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
