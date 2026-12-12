import { profile } from "../data/profile";
import { ArrowDown } from "./Icons";
import Reveal from "./Reveal";

// 5x8 / 4x8 lowercase pixel-grid glyphs matching Cofounder's translucent square-block wordmark
const WORDMARK_GLYPHS: Record<string, readonly string[]> = {
  a: [
    ".....",
    ".....",
    ".XXX.",
    "....X",
    ".XXXX",
    "X...X",
    ".XXXX",
    ".....",
  ],
  r: [
    "....",
    "....",
    "X.XX",
    "XX..",
    "X...",
    "X...",
    "X...",
    "....",
  ],
  d: [
    "....X",
    "....X",
    ".XXXX",
    "X...X",
    "X...X",
    "X...X",
    ".XXXX",
    ".....",
  ],
  h: [
    "X....",
    "X....",
    "XXXX.",
    "X...X",
    "X...X",
    "X...X",
    "X...X",
    ".....",
  ],
  y: [
    ".....",
    ".....",
    "X...X",
    "X...X",
    "X...X",
    ".XXXX",
    "....X",
    "XXXX.",
  ],
};

// Subdivide each glyph unit into 2x2 high-DPI translucent pixel squares (80x16 crisp grid)
function buildWordmarkCells(text: string): { x: number; y: number }[] {
  const cells: { x: number; y: number }[] = [];
  let offsetX = 0;
  for (const ch of text) {
    const rows = WORDMARK_GLYPHS[ch];
    if (!rows) continue;
    for (let y = 0; y < rows.length; y++) {
      for (let x = 0; x < rows[y].length; x++) {
        if (rows[y][x] === "X") {
          const gx = (offsetX + x) * 2;
          const gy = y * 2;
          cells.push(
            { x: gx, y: gy },
            { x: gx + 1, y: gy },
            { x: gx, y: gy + 1 },
            { x: gx + 1, y: gy + 1 }
          );
        }
      }
    }
    offsetX += rows[0].length + 1;
  }
  return cells;
}

const WORDMARK_CELLS = buildWordmarkCells("aradhya");

// High-DPI stepped pixel cutout dissolving page background cleanly into 16-bit landscape
const DISSOLVE_COLS = 76;
const DISSOLVE_ROWS = 5;
function buildDissolveMasks(): { x: number; y: number }[] {
  const masks: { x: number; y: number }[] = [];
  for (let y = 0; y < DISSOLVE_ROWS; y++) {
    for (let x = 0; x < DISSOLVE_COLS; x++) {
      const hash = ((x * 73 + y * 139 + x * y * 17) % 100) / 100;
      const keepPaperProb =
        y === 0 ? 0.84 : y === 1 ? 0.62 : y === 2 ? 0.36 : y === 3 ? 0.14 : 0.04;
      if (hash < keepPaperProb) {
        masks.push({ x, y });
      }
    }
  }
  return masks;
}

const DISSOLVE_MASKS = buildDissolveMasks();

export default function Contact() {
  const { links } = profile;

  return (
    <footer className="evo-footer" id="contact">
      <div className="evo-container evo-footer-cta-zone">
        <Reveal className="evo-footer-cta-inner">
          <h2 className="evo-footer-slogan">Say.Hello.Always.</h2>
          <a
            className="contact-email evo-link-underline"
            href={`mailto:${links.email}`}
          >
            {links.email}
          </a>
          <div className="evo-footer-cta-buttons" id="cv">
            <a
              className="evo-footer-btn evo-footer-btn-primary"
              href={`mailto:${links.email}`}
            >
              Get in touch
            </a>
            {profile.cvs.map((cv) => (
              <a
                key={cv.href}
                className="evo-footer-btn evo-footer-btn-glass"
                href={cv.href}
                download
                aria-label={`Download the ${cv.label} CV (PDF)`}
              >
                <span>{cv.label} CV</span>
                <ArrowDown />
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Real high-craft 16-bit Ghibli meadow backdrop + stepped pixel cutout top edge */}
      <div className="evo-footer-scene-wrap">
        <img
          src="/art/footer-meadow.jpg"
          alt=""
          className="evo-footer-art-img"
          loading="lazy"
          aria-hidden
        />

        <svg
          className="evo-footer-dissolve-mask"
          viewBox={`0 0 ${DISSOLVE_COLS} ${DISSOLVE_ROWS}`}
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
          aria-hidden
        >
          {DISSOLVE_MASKS.map((b) => (
            <rect
              key={`${b.x}-${b.y}`}
              x={b.x}
              y={b.y}
              width="1.02"
              height="1.02"
              className="evo-footer-dissolve-cell"
            />
          ))}
        </svg>

        <svg
          className="evo-footer-pixel-wordmark"
          viewBox="0 0 80 16"
          shapeRendering="crispEdges"
          aria-label="aradhya"
        >
          {WORDMARK_CELLS.map((cell, idx) => (
            <rect
              key={idx}
              x={cell.x + 0.08}
              y={cell.y + 0.08}
              width="0.84"
              height="0.84"
              fill="rgba(255, 255, 255, 0.36)"
              stroke="rgba(255, 255, 255, 0.58)"
              strokeWidth="0.06"
            />
          ))}
        </svg>

        <div className="evo-footer-grass-scrim" aria-hidden />

        <div className="evo-container evo-footer-bottom-bar">
          <div className="evo-footer-bottom-left">
            <span className="evo-footer-badge">AI · Embedded · Web</span>
            <p className="evo-footer-legal">
              © 2026 Aradhya Khandelwal · {profile.education}
            </p>
          </div>

          <div className="evo-footer-bottom-right">
            <div className="evo-footer-social-btns">
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="evo-footer-square-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.84c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                </svg>
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="evo-footer-square-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94ZM20.44 13.02c0-3.15-1.68-4.74-4.1-4.74-1.89 0-2.74 1.04-3.22 1.77V8.5H9.76c.04.96 0 11 0 11h3.36v-6.14c0-.33.02-.66.12-.9.26-.66.86-1.34 1.86-1.34 1.32 0 1.85 1 1.85 2.48v5.9H20.44v-6.48Z" />
                </svg>
              </a>
            </div>
            <nav className="evo-footer-bottom-links" aria-label="Footer links">
              <a href={links.phoneTel}>{links.phone}</a>
              <a href="#work">Engineering</a>
              <a href="#experience">Path</a>
              <a href="#top">Back to top</a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}

