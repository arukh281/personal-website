import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon, MoonIcon, SearchIcon, SunIcon } from "./Icons";

const navItems = [
  { href: "#mosaic", label: "Design" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Path" },
  { href: "#life", label: "Life" },
  { href: "#contact", label: "Contact" },
] as const;

type TopBarProps = {
  active: string;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onOpenSearch: () => void;
};

function BoyPixelAvatar() {
  return (
    <svg
      className="top-bar-avatar-svg"
      width="36"
      height="36"
      viewBox="5 4 28 28"
      fill="none"
      aria-hidden
    >
      {/* Ears */}
      <circle cx="8.6" cy="19.5" r="2.5" fill="#d39667" />
      <circle cx="29.4" cy="19.5" r="2.5" fill="#d39667" />

      {/* Back hair volume */}
      <path d="M8 17.5c0-6.8 4.8-11.5 11-11.5s11 4.7 11 11.5v2.4H8v-2.4Z" fill="#1d1917" />

      {/* Warm cel-shaded face */}
      <rect x="9.5" y="10" width="19" height="19" rx="9" fill="#ecc096" />
      <path d="M24.8 11.4c2.2 1.8 3.6 4.7 3.6 8.3 0 5.2-3.7 9-9 9.2 3.4-.8 5.8-4.3 5.8-8.9 0-3.6-.2-6.4-.4-8.6Z" fill="#d89f72" fillOpacity="0.55" />

      {/* Expressive tousled fringe */}
      <path
        d="M8.8 15c.5-6 5-9.5 10.2-9.5 5.6 0 9.8 3.5 10 9.5-1.8-2.2-3.8-3.4-6-3-2.8.6-4.5 1.8-7 1.4-2.3-.3-4.8-.1-7.2 1.6Z"
        fill="#1d1917"
      />
      <path d="M15 8c2.8-.9 5.8-.7 8 .5" stroke="#3c332e" strokeWidth="1.5" strokeLinecap="round" />

      {/* Eyes, brows & relaxed smile */}
      <path d="M13 16.8h2.7M22.3 16.8H25" stroke="#231c18" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="14.5" cy="19.6" r="1.4" fill="#171412" />
      <circle cx="23.5" cy="19.6" r="1.4" fill="#171412" />
      <circle cx="15" cy="19.1" r="0.45" fill="#ffffff" />
      <circle cx="24" cy="19.1" r="0.45" fill="#ffffff" />
      <path d="M16.5 24c1.5 1.3 3.5 1.3 5 0" stroke="#9e5a42" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function TopBar({
  active,
  theme,
  onToggleTheme,
  onOpenSearch,
}: TopBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, []);

  return (
    <>
      <header className={`evo-header${scrolled ? " is-scrolled" : " is-over-hero"}`}>
        <div className="evo-header-progress" aria-hidden />
        <div className="evo-container evo-header-inner">
          <a
            href="#top"
            className="top-bar-mark top-bar-avatar"
            aria-label="Back to top"
            title="Home"
          >
            <BoyPixelAvatar />
          </a>

          <nav className="evo-nav" aria-label="Site navigation">
            {navItems.map(({ href, label }) => {
              const id = href.slice(1);
              return (
                <a
                  key={href}
                  href={href}
                  className={`evo-nav-link evo-link-underline${
                    active === id ? " is-active" : ""
                  }`}
                  aria-current={active === id ? "page" : undefined}
                >
                  {label}
                </a>
              );
            })}
          </nav>

          <div className="evo-header-actions">
            <a href="#cv" className="top-bar-cv" aria-label="Download CV">
              <span className="top-bar-cv-long">Download </span>CV
            </a>
            <button
              type="button"
              className="evo-icon-circle"
              onClick={onToggleTheme}
              aria-label={
                theme === "dark" ? "Use light theme" : "Use dark theme"
              }
              title={theme === "dark" ? "Use light theme" : "Use dark theme"}
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>
            <button
              type="button"
              className="evo-icon-circle"
              onClick={onOpenSearch}
              aria-label="Search portfolio"
              title="Search portfolio"
            >
              <SearchIcon />
            </button>
            <button
              type="button"
              className="evo-icon-circle evo-mobile-toggle"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="evo-mobile-drawer" role="dialog" aria-label="Mobile menu">
          {navItems.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
