
import { useState, useEffect } from "react";
import "../styles/components/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="nav-wrapper">

        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">S</span>
          <span>
            SkillBridge<span className="brand-period">.</span>
          </span>
        </a>

        <button
          type="button"
          className={`mobile-menu-button ${menuOpen ? "menu-active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav
          id="main-navigation"
          className={`navigation ${menuOpen ? "navigation-open" : ""}`}
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#skills" onClick={closeMenu}>Explore Skills</a>
          <a href="#how-it-works" onClick={closeMenu}>How It Works</a>
          <a href="#community" onClick={closeMenu}>Community</a>

          <a href="#join" className="nav-join" onClick={closeMenu}>
            Join the Exchange <span>↗</span>
          </a>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;
