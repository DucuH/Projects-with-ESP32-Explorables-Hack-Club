import { useState } from "react";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="ESP32 Field Guide home">
        <span className="wordmark-icon" aria-hidden="true">E</span>
        <span>FIELD<span className="wordmark-light">GUIDE</span><small>ESP32 EXPLORABLES</small></span>
      </a>
      <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#learn" onClick={closeMenu}>The basics</a>
        <a href="#about" onClick={closeMenu}>About</a>
      </nav>
      <a className="header-cta" href="#projects">Start building <span aria-hidden="true">↗</span></a>
      <button
        className="menu-toggle"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        {menuOpen ? "×" : "☰"}
      </button>
    </header>
  );
}
