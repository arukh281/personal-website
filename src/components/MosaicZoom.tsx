import { FocusEvent, useLayoutEffect, useRef, useState } from "react";

type MosaicTile = {
  id: string;
  title: string;
  meta: string;
  desc: string;
  href?: string;
  screen?: string;
  /** Which part to keep when a short screen crops the thumbnail. */
  focus?: string;
  phones?: readonly string[];
};

// Strictly web & app design builds (no software/ML cards in this showcase)
const TILES: MosaicTile[] = [
  { id: "m1", title: "Ayati Group", meta: "ayatigroup.com", href: "https://ayatigroup.com", screen: "/screens/ayati.jpg", desc: "A site for a home builder in Noida and Greater Noida, built around documented pricing, fixed timelines and a simple way to book a visit." },
  { id: "m2", title: "Shilpang", meta: "shilpang.com", href: "https://shilpang.com", screen: "/screens/shilpang.jpg", desc: "A catalogue for a Delhi supplier of garment trims, with product images cut out from phone photos and a WhatsApp quote button on every page." },
  { id: "m16", title: "Gareeb Ki Gullak", meta: "gareebkigullak.org", href: "https://gareebkigullak.org", screen: "/screens/gullak.jpg", desc: "Logo and site for an NGO that turns small donations into medical, education and digital help, told as a short scroll story." },
  { id: "m3", title: "TourWithMe", meta: "tourwithme-preview.vercel.app", href: "https://tourwithme-preview.vercel.app/", screen: "/screens/tourwithme.jpg", desc: "Built a new site for a travel company's treks, yatras and expeditions, with trips browsable by place and an editor for the owner." },
  { id: "m4", title: "BBRE India", meta: "bbreindia.com", href: "https://bbreindia.com", screen: "/screens/bbre.jpg", desc: "A site for an office leasing advisory in Gurgaon and Delhi NCR, with separate pages for occupiers, owners and investors." },
  { id: "m5", title: "Foundation Inc", meta: "foundationinc.in", href: "https://foundationinc.in/", screen: "/screens/foundation.jpg", desc: "A site for a Gurgaon office fit-out company that answers buyers' worries about budget, dates and vendors before showing the work." },
  { id: "m6", title: "Rangos Bakes", meta: "rangosbakes.com", href: "https://rangosbakes.com", screen: "/screens/rangos.jpg", desc: "A one-page ordering site for a small cookie bakery: pick flavours, build a box and order in a few taps on a phone." },
  { id: "m17", title: "Fidelity Health Services", meta: "Homepage redesign preview", href: "https://fidelity-homepage-preview.vercel.app", screen: "/screens/fidelity.jpg", desc: "A redesign for a drug safety and regulatory services company, with a 3D globe that turns to each of its offices as you scroll." },
  { id: "m7", title: "Milkbar 1965", meta: "milkbar1965.com", href: "https://milkbar1965.com", screen: "/screens/milkbar.jpg", desc: "A site for a Roorkee bakery and sweet shop open since 1965, where the cart turns into a ready-to-send WhatsApp order." },
  { id: "m8", title: "Ortrovert", meta: "ortrovert.com", href: "https://ortrovert.com", screen: "/screens/ortrovert.png", focus: "center 85%", desc: "The site for the AI marketing company I co-founded. You walk in through a door and can run a free audit of your website." },
  { id: "m9", title: "Outora", meta: "App Design", phones: ["/screens/outora-home.png", "/screens/outora-merchant.png"], desc: "App design for a going-out booking marketplace in Sonipat: brand, Figma kit, customer screens and a merchant screen. Design only, no code." },
  { id: "m10", title: "Mittal Advisory", meta: "mittaladvisory.in", href: "https://mittaladvisory.in/", screen: "/screens/mittal.jpg", desc: "A calm, plain-worded site for a West Delhi tax and PAN practice, with line illustrations and one-tap call and WhatsApp buttons." },
  { id: "m14", title: "Arden Kaul", meta: "arden-kaul-demo.vercel.app", href: "https://arden-kaul-demo.vercel.app", screen: "/screens/arden.jpg", desc: "A concept site for a fictional law firm, with practice areas, offices and articles in black and white. It is a demo, not a real firm." },
  { id: "m15", title: "Bairagi Films", meta: "bairagifilms.com", href: "https://bairagifilms.com", screen: "/screens/bairagi-home.jpg", focus: "center 85%", desc: "A cinema-style site for a Dehradun production house where I run the tech side, with work, writing and tech pages." },
];

// Scroll lengths as a share of the pinned height. The section height in
// playbook.css is 100 + 14 * 36 + 70 + 10 = 684svh: keep the two in step.
const STEP = 0.36;
const FINALE = 0.7;

// The pinned story needs room for two columns and a 3-row grid.
const STORY_QUERY =
  "(min-width: 768px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const ramp = (v: number, from: number, to: number) => clamp((v - from) / (to - from));
const smooth = (t: number) => t * t * (3 - 2 * t);

function Shot({ tile, alt }: { tile: MosaicTile; alt: string }) {
  return tile.phones ? (
    <div className="evo-mosaic-phones">
      {tile.phones.map((src) => (
        <img key={src} src={src} alt={alt} loading="lazy" decoding="async" />
      ))}
    </div>
  ) : (
    <img src={tile.screen} alt={alt} style={{ objectPosition: tile.focus }} loading="lazy" decoding="async" />
  );
}

export default function MosaicZoom() {
  const sectionRef = useRef<HTMLElement>(null);
  // Without it (phones, reduced motion, or before this runs) the section is
  // a plain grid.
  const [story, setStory] = useState(false);

  useLayoutEffect(() => {
    const query = window.matchMedia(STORY_QUERY);
    const apply = () => setStory(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!story || !section) return;

    const find = <T extends HTMLElement>(sel: string) =>
      Array.from(section.querySelectorAll<T>(sel));
    const sticky = find(".evo-mosaic-sticky")[0];
    const frame = find(".mz-frame")[0];
    const layers = find(".mz-layer");
    const column = find(".mz-column")[0];
    const list = find(".mz-list")[0];
    const blocks = find(".mz-block");
    const tiles = find(".evo-mosaic-tile");
    const last = tiles.length - 1;
    const slot = tiles[last].querySelector<HTMLElement>(".evo-mosaic-screen")!;
    const caption = tiles[last].querySelector<HTMLElement>(".evo-mosaic-caption")!;

    const heading = find(".evo-section-display")[0];
    const stage = find(".mz-story")[0];

    let raf = 0;
    let active = -1;
    let current: number | null = null;
    let before = 0;
    let blockHeight = 0;
    let headingGrow = 0;
    // The big picture and the last grid slot, relative to the story box.
    let from = { left: 0, top: 0, width: 0, height: 0 };
    let to = from;

    const show = (next: number) => {
      if (next === active) return;
      layers.forEach((layer, i) => {
        layer.classList.toggle("is-active", i === next);
        layer.classList.toggle("is-prev", i === active);
      });
      blocks.forEach((block, i) => block.classList.toggle("is-active", i === next));
      active = next;
    };

    const render = (y: number) => {
      const height = sticky.offsetHeight;
      const step = STEP * height;

      // Each project rests in the centre, then eases on to the next.
      const f = clamp(y / step - 0.5, 0, last);
      const position = Math.floor(f) + smooth(ramp(f - Math.floor(f), 0.2, 0.8));
      // Change the picture as the new text arrives, not half way there.
      if (active < 0) show(Math.round(position));
      else if (position - active > 0.7) show(Math.floor(position + 0.3));
      else if (active - position > 0.7) show(Math.ceil(position - 0.3));

      const p = clamp((y - tiles.length * step) / (FINALE * height));
      const textFade = 1 - ramp(p, 0, 0.22);

      list.style.transform = `translate3d(0, ${-position * blockHeight}px, 0)`;
      blocks.forEach((block, i) => {
        const distance = Math.abs(i - position);
        const near = distance < 1 ? 1 - distance * 0.72 : 0.28 * (1 - ramp(distance, 1, 2));
        block.style.opacity = String(near * textFade);
      });

      // The big picture becomes the last tile. Its real box is resized rather
      // than scaled, so corners, border and shadow keep their weight and the
      // screenshot stays sharp.
      const fly = smooth(ramp(p, 0.04, 0.9));
      const at = (a: number, b: number) => `${a + (b - a) * fly}px`;
      if (fly > 0) {
        frame.style.left = at(from.left, to.left);
        frame.style.top = at(from.top, to.top);
        frame.style.width = at(from.width, to.width);
        frame.style.height = at(from.height, to.height);
      } else {
        frame.removeAttribute("style");
      }
      frame.style.visibility = fly >= 1 ? "hidden" : "";

      tiles.forEach((tile, i) => {
        if (i === last) return;
        const start = 0.04 + i * 0.022;
        const shown = smooth(ramp(fly, start, start + 0.55));
        tile.style.opacity = String(shown);
        tile.style.transform = shown < 1 ? `translate3d(0, ${(1 - shown) * 14}px, 0)` : "";
      });
      slot.style.opacity = fly >= 1 ? "1" : "0";
      caption.style.opacity = String(ramp(fly, 0.7, 1));

      section.classList.toggle("is-finale", p > 0.02);
      section.classList.toggle("is-grid", p > 0.9);
    };

    // Eases the drawn position toward the real scroll position, so wheel
    // steps don't look jerky. The loop stops once they meet.
    const tick = (now: number) => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const height = sticky.offsetHeight;
      const target = clamp(-rect.top, 0, section.offsetHeight - height);
      const offScreen = rect.bottom < 0 || rect.top > window.innerHeight;
      const elapsed = before ? Math.min(now - before, 50) : 16;

      if (current === null || offScreen || Math.abs(target - current) > height) {
        current = target;
      } else {
        current += (target - current) * (1 - Math.exp(-elapsed / 60));
        if (Math.abs(target - current) < 0.5) current = target;
      }

      // The heading arrives at full size and settles smaller as it pins.
      const grow = 1 + headingGrow * ramp(rect.top, 0, height * 0.5);
      heading.style.transform = grow > 1 ? `scale(${grow})` : "";
      render(current);

      if (current !== target) {
        before = now;
        raf = window.requestAnimationFrame(tick);
      } else {
        before = 0;
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    const measure = () => {
      frame.removeAttribute("style");
      const origin = stage.getBoundingClientRect();
      const box = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        return { left: r.left - origin.left, top: r.top - origin.top, width: r.width, height: r.height };
      };
      from = box(frame);
      to = box(slot);
      blockHeight = blocks[0].offsetHeight;
      const full = clamp(window.innerWidth * 0.066, 40, 96);
      headingGrow = Math.max(0, full / parseFloat(getComputedStyle(heading).fontSize) - 1);
      column.scrollTop = 0;
      current = null;
      window.cancelAnimationFrame(raf);
      tick(performance.now());
    };

    measure();
    // Captions can rewrap once the web font arrives, which moves the slot.
    document.fonts.ready.then(() => section.classList.contains("is-story") && measure());
    const observer = new ResizeObserver(measure);
    observer.observe(sticky);
    observer.observe(stage);
    observer.observe(slot);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      section.classList.remove("is-finale", "is-grid");
      for (const el of [...tiles, slot, caption, heading]) el.removeAttribute("style");
    };
  }, [story]);

  // Tabbing to a project scrolls the story to it.
  const bringIntoView = (index: number) => (e: FocusEvent<HTMLElement>) => {
    const section = sectionRef.current;
    if (!section || !e.target.matches(":focus-visible")) return;
    const height = section.querySelector<HTMLElement>(".evo-mosaic-sticky")!.offsetHeight;
    section.querySelector(".mz-column")!.scrollTop = 0;
    window.scrollTo({
      top: section.getBoundingClientRect().top + window.scrollY + (index + 0.5) * STEP * height,
      behavior: "instant" as ScrollBehavior,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="mosaic"
      className={`evo-mosaic-section${story ? " is-story" : ""}`}
      aria-labelledby="mosaic-title"
    >
      <div className="evo-mosaic-sticky">
        <div className="evo-container">
          <h2 className="evo-section-display" id="mosaic-title">
            Design.
          </h2>
        </div>
        <div className="evo-container evo-mosaic-body">
          <div className="evo-mosaic-stage">
            {story && (
              <div className="mz-story">
                {/* Mouse shortcut only: the text links carry keyboard and screen readers. */}
                <div className="mz-frame" aria-hidden>
                  {TILES.map((tile) =>
                    tile.href ? (
                      <a key={tile.id} className="mz-layer" href={tile.href} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
                        <Shot tile={tile} alt="" />
                      </a>
                    ) : (
                      <div key={tile.id} className="mz-layer">
                        <Shot tile={tile} alt="" />
                      </div>
                    )
                  )}
                </div>
                <div className="mz-column">
                  <ul className="mz-list">
                    {TILES.map((tile, i) => (
                      <li key={tile.id} className="mz-block">
                        <h3 className="mz-title">{tile.title}</h3>
                        <p className="mz-desc">{tile.desc}</p>
                        {tile.href ? (
                          <a className="mz-link" href={tile.href} target="_blank" rel="noopener noreferrer" onFocus={bringIntoView(i)}>
                            {tile.meta}
                            <span className="visually-hidden"> (opens in a new tab)</span>
                          </a>
                        ) : (
                          <span className="mz-kind">{tile.meta}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="evo-mosaic-grid" aria-hidden={story || undefined}>
              {TILES.map((tile) => {
                const card = (
                  <>
                    <div className="evo-mosaic-screen">
                      <Shot tile={tile} alt={tile.title} />
                    </div>
                    <div className="evo-mosaic-caption">
                      <h3 className="evo-mosaic-tile-title">{tile.title}</h3>
                      <span className="evo-mosaic-tile-meta">{tile.meta}</span>
                    </div>
                  </>
                );

                return tile.href ? (
                  <a key={tile.id} href={tile.href} target="_blank" rel="noopener noreferrer" className="evo-mosaic-tile" tabIndex={story ? -1 : undefined}>
                    {card}
                  </a>
                ) : (
                  <div key={tile.id} className="evo-mosaic-tile">
                    {card}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
