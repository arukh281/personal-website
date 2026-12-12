import { profile } from "../data/profile";
import Reveal from "./Reveal";

type Idea = (typeof profile.ideas)[number];

function IdeaThumb({ idea }: { idea: Idea }) {
  return (
    <div className="idea-thumb idea-thumb-patent tone-surface">
      <div>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 12,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
          }}
        >
          Published Application · {idea.role}
        </span>
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            marginTop: 8,
            letterSpacing: "-0.02em",
          }}
        >
          202511066102 A
        </div>
      </div>
      <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden>
        <rect
          x="14"
          y="14"
          width="68"
          height="68"
          rx="16"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle
          cx="48"
          cy="48"
          r="16"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle cx="48" cy="48" r="5" fill="currentColor" />
      </svg>
    </div>
  );
}

export default function Ideas() {
  return (
    <section className="evo-section" id="ideas">
      <div className="evo-container">
        <Reveal>
          <h2 className="evo-section-display">Patent.</h2>
        </Reveal>

        <div className="ideas-grid">
          {profile.ideas.map((idea, i) => (
            <Reveal key={idea.title} delay={i * 70} className="ideas-grid-full">
              <div className="idea-card idea-card-patent">
                <IdeaThumb idea={idea} />
                <p className="idea-venue">{idea.venue}</p>
                <h3 className="idea-title">{idea.title}</h3>
                {idea.role && (
                  <span className="idea-role">
                    <span className="idea-role-dot" aria-hidden>
                      AK
                    </span>
                    {idea.role}
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
