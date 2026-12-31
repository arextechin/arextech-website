
import React, { useEffect, useRef } from "react";
import "./Footer.css";

const WHATSAPP_NUMBER = "919795696943"; // Replace with your WhatsApp number

const footerLinks = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "#about" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Web Development", href: "#services" },
      { label: "App Development", href: "#services" },
      { label: "AI Solutions", href: "#services" },
      { label: "IT Consulting", href: "#services" },
       { label: "Digital Marketing", href: "#services" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/arextech.in/?hl=en", external: true },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/arextech", external: true },
      { label: "GitHub", href: "https://github.com/arextechin", external: true },
      { label: "WhatsApp", href: `https://wa.me/${WHATSAPP_NUMBER}`, external: true },
    ],
  },
  {
    title: "Contact",
    links: [
      {
        label: "Email us",
        href: "mailto:arextech.in@gmail.com",
      },
      {
        label: "Get a quote",
        href: "#contact",
      },
      {
        label: "Book a call",
        href: "#contact",
      },
      {
        label: "Back to top ↑",
        href: "#home",
      },
    ],
  },
];

const Footer = () => {
  const footerRef = useRef(null);
  const lettersRef = useRef(null);

  useEffect(() => {
    const footer = footerRef.current;
    const lettersContainer = lettersRef.current;

    if (!footer || !lettersContainer) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const letters = "AREXTECH".split("");

    lettersContainer.innerHTML = "";

    letters.forEach((letter) => {
      const span = document.createElement("span");
      span.textContent = letter;
      lettersContainer.appendChild(span);
    });

    const spans = Array.from(lettersContainer.children);

    const amplitude = [1.6, 0.5, 2.2, 0.9, 1.4, 1.9, 0.7, 1.2];

    let animationFrame;

    const clamp = (value, min, max) =>
      Math.min(max, Math.max(min, value));

    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    const updateAnimation = () => {
      const rect = lettersContainer.getBoundingClientRect();

      const progress = clamp(
        1 - (rect.bottom - window.innerHeight + 40) /
          (window.innerHeight * 0.75),
        0,
        1
      );

      spans.forEach((span, index) => {
        const scale = reduceMotion
          ? 1
          : 0.18 +
            0.82 * easeOut(progress) +
            amplitude[index % amplitude.length] *
              Math.sin(progress * Math.PI) *
              0.55;

        span.style.transform = `scaleY(${scale.toFixed(3)})`;
      });

      animationFrame = null;
    };

    const requestUpdate = () => {
      if (!animationFrame) {
        animationFrame = requestAnimationFrame(updateAnimation);
      }
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    updateAnimation();

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);

      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  const [currentTime, setCurrentTime] = React.useState("");

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };

    updateTime();

    const interval = setInterval(updateTime, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="arex-footer" ref={footerRef}>
      <div className="arex-footer-grid">

        {/* Brand */}
        <div className="arex-footer-brand">
          <a href="#home" className="arex-footer-email">
            arextech.in@gmail.com
          </a>

          <p className="arex-footer-location">
            Software · AI · IT Solutions
            <span>
              India · {currentTime} IST
            </span>
          </p>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "Hello AREXTECH, I would like to discuss a project."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="arex-footer-whatsapp"
          >
            Let's discuss your project
            <span>↗</span>
          </a>
        </div>

        {/* Navigation columns */}
        {footerLinks.map((group) => (
          <div className="arex-footer-column" key={group.title}>
            <h6>{group.title}</h6>

            {group.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>
        ))}
      </div>

      {/* Animated Brand Typography */}
      <div
        className="arex-footer-big"
        ref={lettersRef}
        aria-label="AREXTECH"
      />

      {/* Bottom Copyright */}
      <div className="arex-footer-bottom">
        <span>
          Building digital experiences that move businesses forward.
        </span>

        <div className="arex-footer-legal">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-and-conditions">Terms & Conditions</a>
          <span>© {new Date().getFullYear()} AREXTECH</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
