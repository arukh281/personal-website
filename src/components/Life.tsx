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

        <div className="life-grid">
          {profile.life.map((item, i) => (
            <Reveal key={item.word} className="life-folio-wrap" delay={i * 60}>
              <article className="life-folio">
                <div className="life-folio-spine" aria-hidden />
                <div className="life-folio-head">
                  <h3 className="life-word">{item.word.toLowerCase()}</h3>
                </div>
                <div className="life-thumb" aria-hidden>
                  <img
                    className="life-thumb-img"
                    src={artByMark[item.mark]}
                    alt=""
                    loading="lazy"
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
