import { useEffect, useMemo, useRef, useState } from "react";
import { profile } from "../data/profile";
import { CloseIcon, SearchIcon } from "./Icons";

type SearchModalProps = {
  open: boolean;
  onClose: () => void;
};

type SearchItem = {
  label: string;
  sub: string;
  kind: string;
  href: string;
  external?: boolean;
};

export default function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<SearchItem[]>(() => {
    const featured = profile.featured.map((p) => ({
      label: p.title.join(" "),
      sub: p.tag,
      kind: "Project",
      href: "#work",
    }));
    const compact = profile.work.map((p) => ({
      label: p.title.join(" "),
      sub: p.summary,
      kind: "Project",
      href: p.link,
      external: true,
    }));
    const exp = profile.experience.map((e) => ({
      label: e.role,
      sub: e.title ? `${e.title} · ${e.year}` : e.year,
      kind: "Experience",
      href: "#experience",
    }));
    const ideas = profile.ideas.map((idea) => ({
      label: idea.title,
      sub: idea.venue,
      kind: idea.kind === "patent" ? "Patent" : "Paper",
      href: "#ideas",
    }));
    const cvs = profile.cvs.map((cv) => ({
      label: `${cv.label} CV`,
      sub: "Download PDF",
      kind: "CV",
      href: "#cv",
    }));
    return [...featured, ...compact, ...exp, ...ideas, ...cvs];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 8);
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.sub.toLowerCase().includes(q) ||
        item.kind.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="evo-dialog-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search portfolio"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="evo-dialog">
        <div className="evo-dialog-input-row">
          <SearchIcon />
          <label htmlFor="portfolio-search-input" className="visually-hidden">
            Search portfolio
          </label>
          <input
            id="portfolio-search-input"
            name="q"
            ref={inputRef}
            className="evo-dialog-input"
            type="search"
            placeholder="Search projects, experience, papers, or CVs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="evo-icon-circle"
            onClick={onClose}
            aria-label="Close search"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="evo-dialog-results">
          {filtered.length === 0 ? (
            <div style={{ padding: "20px 14px", color: "var(--fg-secondary)", fontSize: 14 }}>
              No matching entries.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={`${item.kind}-${item.label}`}
                type="button"
                className="evo-dialog-item"
                onClick={() => {
                  onClose();
                  if (item.external) {
                    window.open(item.href, "_blank", "noopener,noreferrer");
                  } else {
                    const target = document.querySelector(item.href);
                    target?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: "var(--fg-secondary)", marginTop: 2 }}>
                    {item.sub}
                  </div>
                </div>
                <span className="evo-dialog-item-kind">{item.kind}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
