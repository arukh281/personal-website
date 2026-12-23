import {
  profile,
  type CompactProject,
  type FeatureProject,
} from "../data/profile";
import { ArrowForward } from "./Icons";
import Reveal from "./Reveal";

const featureScreenByNum: Record<string, string> = {
  "01": "/screens/katidhan-ews.png",
  "02": "/screens/twm-crm.png",
  "04": "/art/earmark.jpg",
  "05": "/art/drone.jpg",
  "06": "/screens/ortrovert.png",
  "07": "/art/review-insights.jpg",
  "08": "/art/kali.jpg",
  "09": "/art/sensor-anomaly.jpg",
  "10": "/art/swift-share.jpg",
};

function MoradabadUIPreview() {
  const rows = [
    { vendor: "Raza Brass Works", hsn: "7418", status: "GSTIN Paid" },
    { vendor: "Khandelwal Artisans", hsn: "8306", status: "Invoice Sent" },
    { vendor: "Moradabad Metals", hsn: "7419", status: "Paytm Reconciled" },
    { vendor: "Crescent Castings", hsn: "7418", status: "WhatsApp Alert" },
  ];

  return (
    <div className="work-erp-mock" aria-hidden>
      <div className="work-erp-bar">
        <span className="work-erp-title">Operations Ledger</span>
        <span className="work-erp-chip">GSTIN · HSN · Paytm</span>
      </div>
      <div className="work-erp-rows">
        {rows.map((r) => (
          <div className="work-erp-row" key={r.vendor}>
            <span className="work-erp-vendor">{r.vendor}</span>
            <span className="work-erp-hsn">HSN {r.hsn}</span>
            <span className="work-erp-status">{r.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeatureCard({ project }: { project: FeatureProject }) {
  const titleId = `work-${project.num}-title`;
  const screen = featureScreenByNum[project.num];
  const isMoradabad = project.num === "03";
  const isArt = Boolean(screen?.startsWith("/art/"));

  return (
    <article
      className="work-feature"
      data-work-card={project.num}
      aria-labelledby={titleId}
    >
      <div className="work-feature-visual is-screen">
        {screen && (
          <img
            src={screen}
            alt={project.title.join(" ")}
            className="work-feature-screen-img"
            style={{ objectPosition: isArt ? "center center" : "center top" }}
            loading="lazy"
          />
        )}
        {isMoradabad && <MoradabadUIPreview />}
      </div>

      <div className="work-feature-body">
        <div className="work-body-head">
          <h3 className="work-body-title" id={titleId}>
            {project.title.join(" ")}
          </h3>
          <span className="work-body-tag">
            {[project.tag, ...project.stack.slice(0, 3)].map((label) => (
              <span key={label}>{label}</span>
            ))}
          </span>
        </div>

        <p className="work-feature-summary" data-work-summary>
          {project.summary}
        </p>

        {(project.status || project.link) && (
          <div className="work-feature-foot">
            {project.link && (
              <a
                className="work-feature-link evo-link-underline"
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.link.label}
                <span className="visually-hidden">
                  {" "}
                  for {project.title.join(" ")} (opens in a new tab)
                </span>
                <ArrowForward />
              </a>
            )}
            {project.status && (
              <span className="work-feature-status">{project.status}</span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function toFeatureProject(project: CompactProject): FeatureProject {
  return {
    num: project.num,
    title: project.title,
    highlight: project.highlight,
    tag: project.tag,
    summary: project.summary,
    detail: "",
    stack: project.stack,
    link: { href: project.link, label: "GitHub" },
    tone: "light",
  };
}

export default function Work() {
  return (
    <section className="evo-section" id="work">
      <div className="evo-container">
        <Reveal>
          <h2 className="evo-section-display">Engineering.</h2>
        </Reveal>

        <div className="work-features">
          {profile.featured.map((project, i) => (
            <Reveal key={project.num} delay={i * 40}>
              <FeatureCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal className="work-subhead">
          <h3 className="work-subhead-title">More builds</h3>
        </Reveal>

        <div className="work-features">
          {profile.work.map((project, i) => (
            <Reveal key={project.num} delay={i * 40}>
              <FeatureCard project={toFeatureProject(project)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
