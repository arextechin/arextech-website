
import React, { useEffect, useRef, useState } from "react";
import "./Navbar.css";

const navLinks = [
  { label: "Home", target: "home" },
  { label: "About", target: "about" },
{ label: "Projects", target: "projects" },
  { label: "Skills", target: "skills" },
  { label: "People", target: "people" },
  { label: "Contact", target: "contact" },
];

export default function Navbar() {
  const navRef = useRef(null);
  const pillRef = useRef(null);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const movePill = (target) => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;

    const link = nav.querySelector(`[data-t="${target}"]`);
    if (!link) return;

    pill.style.width = `${link.offsetWidth}px`;
    pill.style.transform = `translateX(${link.offsetLeft - 4}px)`;
  };

  useEffect(() => {
    const updateActive = () => {
      let current = "home";

      navLinks.forEach(({ target }) => {
        const section = document.getElementById(
          target === "skills" ? "idea" : target
        );

        if (
          section &&
          section.getBoundingClientRect().top < window.innerHeight * 0.45
        ) {
          if (target === "skills") {
            const progress =
              (window.innerHeight * 0.45 -
                section.getBoundingClientRect().top) /
              section.offsetHeight;

            if (progress >= 0.545) current = "skills";
          } else {
            current = target;
          }
        }
      });

      setActive(current);
      movePill(current);
    };

    const timer = requestAnimationFrame(() => movePill("home"));

    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);

    return () => {
      cancelAnimationFrame(timer);
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const handleSkillsClick = (e) => {
    e.preventDefault();

    const section = document.getElementById("idea");
    if (!section) return;

    window.scrollTo({
      top:
        section.offsetTop +
        (section.offsetHeight - window.innerHeight) * 0.6,
      behavior: "smooth",
    });
  };

  const handleMenuClick = () => {
    setMenuOpen((previous) => !previous);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="hd">
        <a className="brand" href="#home" onClick={closeMenu}>
           <img src="/arextech-loge.png" alt="AREXTECH Logo" height="40" width="30"  /> 
         Arextech
        </a>

        <nav className="nav" id="nav" ref={navRef}>
          <span className="pill" id="pill" ref={pillRef}></span>

          {navLinks.map((link) => (
            <a
              key={link.target}
              href={`#${link.target === "skills" ? "idea" : link.target}`}
              data-t={link.target}
              className={active === link.target ? "on" : ""}
              onClick={
                link.target === "skills" ? handleSkillsClick : undefined
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a className="cta" href="#contact">
          <i></i>
          Let's talk
        </a>

        <button
          className="mb"
          id="mb"
          type="button"
          onClick={handleMenuClick}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>

      <div className={`mm ${menuOpen ? "on" : ""}`} id="mm">
        {navLinks.map((link) => (
          <a
            key={link.target}
            href={`#${link.target === "skills" ? "idea" : link.target}`}
            onClick={(e) => {
              if (link.target === "skills") handleSkillsClick(e);
              closeMenu();
            }}
          >
            {link.label}
          </a>
        ))}
        <a href="#contact" onClick={closeMenu}>
          Let's talk
        </a>
      </div>
    </>
  );
}