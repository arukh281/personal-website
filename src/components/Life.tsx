import { profile } from "../data/profile";
import Reveal from "./Reveal";

const artByMark: Record<(typeof profile.life)[number]["mark"], string> = {
  wave: "/art/life-drum.jpg",
  circle: "/art/life-lens.jpg",
  path: "/art/life-road.jpg",
  spiral: "/art/life-kitchen.jpg",
};

export default function Life() {
  return (
    <section className="evo-section" id="life">
      <div className="evo-container">
        <Reveal>
          <h2 className="evo-section-display">Off screen.</h2>
        </Reveal>

        <div className="evo-life-layout">
          <Reveal>
            <p className="life-lead">
              Rhythm, frames, roads &amp; kitchen.
            </p>
          </Reveal>

          <div className="life-grid">
            {profile.life.map((item, i) => (
              <Reveal key={item.word} className="life-quadrant" delay={i * 60}>
                <div className="life-thumb" aria-hidden>
                  <img
                    className="life-thumb-img"
                    src={artByMark[item.mark]}
                    alt=""
                    loading="lazy"
                  />
                </div>
                <h3 className="life-word">{item.word.toLowerCase()}</h3>
                <p className="life-line">{item.line}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
