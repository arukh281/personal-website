import { profile } from "../data/profile";
import Reveal from "./Reveal";

type ScreenItem = {
  title: string;
  meta: string;
  href?: string;
  screen?: string;
  wide?: boolean;
};

const SCREENS: ScreenItem[] = [
  {
    title: "Katidhan EWS",
    meta: "katidhan.com · Animal Detection",
    href: "https://katidhan.com",
    screen: "/screens/katidhan.png",
    wide: true,
  },
  {
    title: "Bairagi Films",
    meta: "bairagifilms.com/tech · Web portfolio",
    href: "https://bairagifilms.com/tech",
    screen: "/screens/bairagi.png",
  },
  {
    title: "Ortrovert",
    meta: "ortrovert.com",
    href: "https://ortrovert.com",
    screen: "/screens/ortrovert.png",
  },
  {
    title: "Ortrovert",
    meta: "ortrovert.com",
    href: "https://ortrovert.com",
    screen: "/screens/ortrovert.png",
  },
  {
    title: "Custom CRMs",
    meta: "Tour · Real Estate ×2 · Internal",
  },
];

export default function ScreenShowcase() {
  return (
    <section className="evo-section" id="screens">
      <div className="evo-container">
        <Reveal>
          <h2 className="evo-section-display">Live screens.</h2>
        </Reveal>

        <div className="evo-screens-grid">
          {SCREENS.map((item, idx) => {
            const cardClass = `evo-screen-card${item.wide ? " is-wide" : ""}`;

            const inner = (
              <>
                {item.screen ? (
                  <div className="evo-screen-frame">
                    <img
                      src={item.screen}
                      alt={`${item.title} screen`}
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="evo-screen-mock tone-surface" aria-hidden>
                    <div className="evo-mock-col">
                      <span className="evo-mock-pill">Tour Ops</span>
                      <div className="evo-mock-block" />
                      <div className="evo-mock-block short" />
                    </div>
                    <div className="evo-mock-col">
                      <span className="evo-mock-pill">Real Estate ×2</span>
                      <div className="evo-mock-block" />
                      <div className="evo-mock-block short" />
                    </div>
                    <div className="evo-mock-col">
                      <span className="evo-mock-pill">Custom</span>
                      <div className="evo-mock-block" />
                      <div className="evo-mock-block short" />
                    </div>
                  </div>
                )}

                <div className="evo-screen-caption">
                  <span className="evo-screen-meta">{item.meta}</span>
                  <h3 className="evo-screen-title">{item.title}</h3>
                </div>
              </>
            );

            return (
              <Reveal
                key={item.title}
                delay={idx * 60}
                className={item.wide ? "evo-screen-wide-wrap" : undefined}
              >
                {item.href ? (
                  <a
                    className={cardClass}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={cardClass}>{inner}</div>
                )}
              </Reveal>
            );
          })}

          <Reveal delay={300} className="evo-screen-wide-wrap">
            <a
              className="evo-screen-card is-wide"
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="evo-screen-frame">
                <img
                  src="/screens/github.png"
                  alt="GitHub @arukh281 screen"
                  loading="lazy"
                />
              </div>
              <div className="evo-screen-caption">
                <span className="evo-screen-meta">github.com/arukh281</span>
                <h3 className="evo-screen-title">GitHub</h3>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
