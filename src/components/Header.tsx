import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import type { Theme } from "../hooks/useTheme";
import { profile } from "../data/portfolio";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
] as const;

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  active: string;
}

export default function Header({ theme, onToggleTheme, active }: HeaderProps) {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1040) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    sheetRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const themeLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <header className={`site-header${stuck ? " is-stuck" : ""}${open ? " is-menu-open" : ""}`}>
      <div className="container nav__inner">
        <a className="brand" href="#home" aria-label="Rohan B. Igave, back to top" onClick={closeMenu}>
          <span className="brand__mark" aria-hidden="true">
            R
          </span>
          <span className="brand__word">
            Rohan<span className="brand__dot">.</span>
          </span>
        </a>

        <nav className="nav__pill" aria-label="Primary">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav__link${active === link.id ? " is-active" : ""}`}
              aria-current={active === link.id ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button type="button" className="icon-btn" onClick={onToggleTheme} aria-label={themeLabel} title={themeLabel}>
            {theme === "dark" ? <Sun size={20} strokeWidth={2} aria-hidden="true" /> : <Moon size={20} strokeWidth={2} aria-hidden="true" />}
          </button>
          <a className="btn btn--primary btn--sm nav__cta" href="#contact">
            Start a project
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="icon-btn nav__menu-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} strokeWidth={2} aria-hidden="true" /> : <Menu size={22} strokeWidth={2} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <>
          <button type="button" className="nav-scrim" tabIndex={-1} aria-label="Close menu" onClick={closeMenu} />
          <div className="nav-sheet" id="mobile-menu" ref={sheetRef}>
            <nav aria-label="Mobile">
              {LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`nav-sheet__link${active === link.id ? " is-active" : ""}`}
                  aria-current={active === link.id ? "location" : undefined}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="nav-sheet__foot">
              <a className="btn btn--primary" href="#contact" onClick={closeMenu}>
                Start a project
              </a>
              <a className="nav-sheet__mail" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
