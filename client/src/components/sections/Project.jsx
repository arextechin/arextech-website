
import React, { useEffect, useRef, useState } from "react";
import "./Project.css";

const projects = [
  {
  id: "01",
  name: "Gym Growth OS",
  category: "SaaS / HealthTech",
  type: "AI-Powered Gym Management Platform",
  year: "2026",
  description:
    "An AI-powered gym management SaaS platform currently in development, focused on simplifying gym operations, managing memberships, tracking attendance, automating payments, and improving member engagement.",
  result: "In Progress",
  resultLabel: "Product Development",
  image:
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=85",
  color: "#6947e8",
  tag: "In Development"
},
  {
  id: "02",
  name: "AI LearnHub",
  category: "EdTech / Artificial Intelligence",
  type: "AI-Powered Web Platform",
  year: "2025",
  description:
    "An intelligent AI-powered e-learning platform designed to enhance digital education through personalized learning experiences, smart content assistance, and AI-driven educational tools. The project is also supported by a published research paper.",
  result: "Published",
  resultLabel: "Research Paper",
  image:
    "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&q=85",
  color: "#e75b35",
  tag: "AI + Research"
},
  {
  id: "03",
  name: "Arextech CRM Dashboard",
  category: "Business Automation / SaaS",
  type: "Web Application",
  year: "2026",
  description:
    "A custom CRM and lead management system built using Google Sheets and Google Apps Script. Designed to streamline organizational workflows, manage customer leads, track employee activities, assign tasks, and simplify daily business operations through a centralized dashboard.",
  result: "Live",
  resultLabel: "Used by Organization",
  image:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=85",
  color: "#0a986c",
  tag: "Completed"
},
  {
  id: "04",
  name: "PharmaCare Management",
  category: "Healthcare / PharmaTech",
  type: "Web Application",
  year: "2026",
  description:
    "A pharmacy management solution designed to streamline medical store operations, manage medicine inventory, maintain stock records, track expiry dates, handle customer orders, and organize essential pharmacy information with UPFSDA-related requirements in mind.",
  result: "In Progress",
  resultLabel: "Project Development",
  image:
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=85",
  color: "#315ce9",
  tag: "PharmaTech"
},
 {
  id: "05",
  name: "BlockShop E-Commerce",
  category: "E-Commerce",
  type: "Web Application",
  year: "2026",
  description:
    "A modern e-commerce platform designed to deliver a seamless online shopping experience with product management, dynamic product listings, shopping cart, secure payment integration, order management, and an intuitive admin dashboard for managing online business operations.",
  result: "In Development",
  resultLabel: "Project Development",
  image:
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=85",
  color: "#8054ed",
  tag: "E-Commerce"
},
  {
  id: "06",
  name: "Khwaahish",
  category: "Social Networking / Lifestyle",
  type: "Web + Android + iOS App",
  year: "2027",
  description:
    "A proposed cross-platform social connection platform designed to bring people closer through meaningful interactions. The platform aims to offer real-time messaging, user profiles, audio and video calling, and interactive level-based engagement across web and mobile applications.",
  result: "3 Platforms",
  resultLabel: "Planned Ecosystem",
  image:
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=85",
  color: "#d58a27",
  tag: "Proposed"
}
];

export default function Project() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let ticking = false;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;

      if (scrollable <= 0) return;

      const progress = Math.min(
        1,
        Math.max(0, -rect.top / scrollable)
      );

      const index = Math.min(
        projects.length - 1,
        Math.floor(progress * projects.length)
      );

      setActive(index);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    window.addEventListener("resize", update);
    update();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  const goToProject = (index) => {
  if (window.innerWidth <= 768) {
    setActive(index);
    return;
  }

  const section = sectionRef.current;
  if (!section) return;

  const scrollable = section.offsetHeight - window.innerHeight;

  window.scrollTo({
    top:
      window.scrollY +
      section.getBoundingClientRect().top +
      (scrollable * (index + 0.5)) / projects.length,
    behavior: "smooth"
  });
};
  return (
    <section className="project-section" id="projects" ref={sectionRef}>
      <div className="project-sticky">

        {/* LEFT PROJECT PREVIEWS */}
        <div className="project-visual">
          <div className="project-card-stack">
            {projects.map((project, index) => {
              const distance = index - active;

              return (
                <article
                  className={`project-card ${
                    active === index ? "active" : ""
                  }`}
                  key={project.id}
                  style={{
                    "--project-color": project.color,
                    "--card-index": index,
                    "--distance": distance
                  }}
                >
                  <div className="project-card-top">
                    <span>{project.category}</span>
                    <span>{project.type}</span>
                    <span>{project.year}</span>
                  </div>

                  <div className="project-image">
                    <img
                      src={project.image}
                      alt={project.name}
                      loading="lazy"
                    />

                    <div className="project-image-overlay">
                      <span>{project.tag}</span>
                      <span className="project-arrow">↗</span>
                    </div>

                    <div className="project-result">
                      <strong>{project.result}</strong>
                      <span>{project.resultLabel}</span>
                    </div>
                  </div>

                  <div className="project-card-bottom">
                    <div>
                      <h3>{project.name}</h3>
                      <p>{project.description}</p>
                    </div>

                    <span className="project-card-number">
                      {project.id}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="project-counter">
            <span>{String(active + 1).padStart(2, "0")}</span>
            <div className="project-counter-line">
              <i
                style={{
                  width: `${((active + 1) / projects.length) * 100}%`
                }}
              />
            </div>
            <span>{String(projects.length).padStart(2, "0")}</span>
          </div>
        </div>

        {/* RIGHT PROJECT SELECTOR */}
        <div className="project-content">
          <div className="project-heading">
            <span className="project-eyebrow">
              <i /> OUR SELECTED WORK
            </span>

            <h2>
              Selected <span>work.</span>
            </h2>

            <p>
              Digital experiences, from first idea to final launch.
              We build products that move businesses forward.
            </p>

            <span className="project-hint">
              SCROLL TO EXPLORE · OR SELECT A PROJECT
            </span>
          </div>

          <div className="project-selector">
            {projects.map((project, index) => (
              <button
                key={project.id}
                className={`project-selector-item ${
                  active === index ? "selected" : ""
                }`}
                onClick={() => goToProject(index)}
              >
                <span className="selector-icon">
                  {active === index ? "↗" : "↗"}
                </span>

                <span className="selector-name">
                  {project.name}
                </span>

                <span className="selector-category">
                  {project.category}
                </span>
              </button>
            ))}
          </div>

          <div className="project-bottom-note">
            <span>AREXTECH®</span>
            <span>DESIGN · DEVELOP · DEPLOY</span>
          </div>
        </div>

      </div>
    </section>
  );
}
