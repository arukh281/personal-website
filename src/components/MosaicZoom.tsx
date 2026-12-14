import { useRef } from "react";
import { useScrollScrub } from "../hooks/useScrollScrub";

type MosaicTile = {
  id: string;
  title: string;
  meta: string;
  href?: string;
  screen?: string;
  phones?: readonly string[];
  center?: boolean;
};

// Strictly web & app design builds (no software/ML cards in this showcase)
const TILES: MosaicTile[] = [
  { id: "m1", title: "Ayati Group", meta: "ayatigroup.com", href: "https://ayatigroup.com", screen: "/screens/ayati.jpg" },
  { id: "m2", title: "Shilpang", meta: "shilpang.com", href: "https://shilpang.com", screen: "/screens/shilpang.jpg" },
  { id: "m3", title: "TourWithMe", meta: "tourwithme-preview.vercel.app", href: "https://tourwithme-preview.vercel.app/", screen: "/screens/tourwithme.jpg" },
  { id: "m4", title: "BBRE India", meta: "bbreindia.com", href: "https://bbreindia.com", screen: "/screens/bbre.jpg" },
  { id: "m5", title: "Foundation Inc", meta: "foundationinc.in", href: "https://foundationinc.in/", screen: "/screens/foundation.jpg" },

  { id: "m6", title: "Rangos Bakes", meta: "rangosbakes.com", href: "https://rangosbakes.com", screen: "/screens/rangos.jpg" },
  { id: "m7", title: "Milkbar 1965", meta: "milkbar1965.com", href: "https://milkbar1965.com", screen: "/screens/milkbar.jpg" },
  {
    id: "m8",
    title: "Ortrovert",
    meta: "ortrovert.com",
    href: "https://ortrovert.com",
    screen: "/screens/ortrovert.png",
    center: true,
  },
  {
    id: "m9",
    title: "Outora",
    meta: "App Design",
    phones: ["/screens/outora-home.png", "/screens/outora-merchant.png"],
  },
  { id: "m10", title: "Mittal Advisory", meta: "mittaladvisory.in", href: "https://mittaladvisory.in/", screen: "/screens/mittal.jpg" },

  { id: "m11", title: "Fidelity HS", meta: "fidelityhs.com · Under development", href: "https://fidelityhs.com/", screen: "/screens/fidelity.jpg" },
  { id: "m12", title: "Fidnova", meta: "fidnova.com", href: "https://fidnova.com", screen: "/screens/fidnova.jpg" },
  { id: "m13", title: "Bloqcube", meta: "bloqcube.com", href: "https://bloqcube.com/", screen: "/screens/bloqcube.jpg" },
  { id: "m14", title: "Arden Kaul", meta: "arden-kaul-demo.vercel.app", href: "https://arden-kaul-demo.vercel.app", screen: "/screens/arden.jpg" },
  { id: "m15", title: "Bairagi Films", meta: "bairagifilms.com", href: "https://bairagifilms.com", screen: "/screens/bairagi.png" },
];

export default function MosaicZoom() {
  const trackRef = useRef<HTMLDivElement>(null);
  useScrollScrub(trackRef);

  return (
    <section
      ref={trackRef}
      id="mosaic"
      className="evo-mosaic-section"
      aria-label="Design screens scroll showcase"
    >
      <div className="evo-mosaic-sticky">
        <div className="evo-mosaic-grid">
          {TILES.map((tile) => {
            const cardContent = (
              <>
                <div className="evo-mosaic-screen">
                  {tile.phones ? (
                    <div className="evo-mosaic-phones">
                      {tile.phones.map((src) => (
                        <img key={src} src={src} alt={tile.title} loading="lazy" />
                      ))}
                    </div>
                  ) : tile.screen ? (
                    <img src={tile.screen} alt={tile.title} loading="lazy" />
                  ) : (
                    <div className="evo-mosaic-placeholder">
                      <span className="evo-mosaic-placeholder-domain">
                        {tile.meta}
                      </span>
                    </div>
                  )}
                </div>
                <div className="evo-mosaic-caption">
                  <h3 className="evo-mosaic-tile-title">{tile.title}</h3>
                  <span className="evo-mosaic-tile-meta">{tile.meta}</span>
                </div>
              </>
            );

            return tile.href ? (
              <a
                key={tile.id}
                href={tile.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`evo-mosaic-tile${tile.center ? " is-center" : ""}`}
              >
                {cardContent}
              </a>
            ) : (
              <div
                key={tile.id}
                className={`evo-mosaic-tile${tile.center ? " is-center" : ""}`}
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
