import { useEffect, useState } from "react";
import ColorFlipGrid from "./components/ColorFlipGrid";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Life from "./components/Life";
import MosaicZoom from "./components/MosaicZoom";
import SearchModal from "./components/SearchModal";
import TopBar from "./components/TopBar";
import Work from "./components/Work";
import { useScrollProgress } from "./hooks/useScrollProgress";
import { useScrollReveal } from "./hooks/useScrollReveal";
import { useScrollSpy } from "./hooks/useScrollSpy";

const SECTIONS = ["mosaic", "work", "experience", "life", "contact"];

export default function App() {
  const active = useScrollSpy(SECTIONS);
  useScrollReveal();
  useScrollProgress();

  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      return localStorage.getItem("ak-theme-v2") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.body.classList.add("is-loaded");
    return () => document.body.classList.remove("is-loaded");
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
    root.style.colorScheme = theme;
    try {
      localStorage.setItem("ak-theme-v2", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="evo-page">
      <TopBar
        active={active}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === "dark" ? "light" : "dark"))
        }
        onOpenSearch={() => setSearchOpen(true)}
      />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <main>
        <Hero />
        <MosaicZoom />
        <Work />
        <ColorFlipGrid />
        <Experience />
        <Life />
      </main>
      <Contact />
    </div>
  );
}
