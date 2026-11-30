import { useEffect, useRef, useState } from "react";
import { Menu, TerminalSquare, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { BrandMark } from "./BrandMark";

/** Menu items: a section of the home page, or (with `page`) its own page. */
const navigation: Array<{ label: string; id: string; page?: string }> = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Services", id: "services", page: "/services" },
  { label: "Education", id: "education" },
  { label: "Books", id: "books" },
  { label: "Contact", id: "contact" },
];

export function Header({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const sectionHref = (id: string) =>
    location.pathname === "/" ? `#${id}` : `/#${id}`;
  const scrollHomeToTop = () => {
    if (location.pathname === "/")
      window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <header
      className={`site-header ${scrolled ? "site-header--scrolled" : ""} ${open ? "site-header--menu-open" : ""}`}
    >
      <div className="shell header-inner">
        <Link
          to="/"
          className="brand"
          aria-label="Sachin Akash home"
          onClick={scrollHomeToTop}
        >
          <BrandMark />
          <small>Sachin Akash</small>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ label, id, page }) =>
            page ? (
              <Link key={id} to={page}>
                {label}
              </Link>
            ) : (
              <a key={id} href={sectionHref(id)}>
                {label}
              </a>
            ),
          )}
        </nav>
        <div className="header-actions">
          <button
            className="terminal-launcher"
            type="button"
            onClick={onOpenTerminal}
            aria-label="Open portfolio terminal"
            title="Open terminal (Ctrl or Command + K)"
          >
            <TerminalSquare size={16} />
            <span>Terminal</span>
            <kbd>⌘K</kbd>
          </button>
          <a
            className="button button--small header-cta"
            href={sectionHref("contact")}
          >
            Let’s work together
          </a>
          <button
            className="icon-button menu-button"
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
            aria-expanded={open}
          >
            <Menu size={20} />
          </button>
        </div>
      </div>
      {open && (
        <div
          className="mobile-nav-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div
            className="mobile-nav"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onKeyDown={(event) => {
              if (event.key === "Escape") setOpen(false);
            }}
          >
            <div className="mobile-nav__top">
              <span className="mono-label">NAVIGATION / 01</span>
              <button
                className="icon-button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation"
              >
                <X size={20} />
              </button>
            </div>
            <nav>
              {navigation.map(({ label, id, page }, index) =>
                page ? (
                  <Link to={page} key={id} onClick={() => setOpen(false)}>
                    <span>0{index + 1}</span>
                    {label}
                  </Link>
                ) : (
                  <a
                    href={sectionHref(id)}
                    key={id}
                    onClick={() => setOpen(false)}
                  >
                    <span>0{index + 1}</span>
                    {label}
                  </a>
                ),
              )}
            </nav>
            <button
              className="terminal-prompt"
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenTerminal();
              }}
            >
              <TerminalSquare size={18} /> Open terminal <span>⌘ K</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
