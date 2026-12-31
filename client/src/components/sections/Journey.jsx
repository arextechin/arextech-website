
import React, { useState } from "react";
import "./Journey.css";

const experiences = [
  {
    id: 1,
    company: "Plumepay",
    location: "Bengaluru",
    role: "Senior Product Designer",
    duration: "2024 — now · 2 yrs 10 mos",
    type: "FULL-TIME",
    about:
      "Lead designer on onboarding and payments. I design the flows, test them on user calls and build the UI in React with the team.",
    project:
      "KYC redesign. Rebuilt identity checks so new users finish sign-up in one sitting. Drop-off fell from 41% to 26% in the first quarter.",
    logoColor: "#5830f5",
    initials: "P",
  },
  {
    id: 2,
    company: "Company 02",
    location: "India",
    role: "Product Designer",
    duration: "2023 — 2024",
    type: "FULL-TIME",
    about: "Add your experience details here.",
    project: "Add your main project details here.",
    logoColor: "#f0a28c",
    initials: "A",
  },
  {
    id: 3,
    company: "Company 03",
    location: "India",
    role: "UI/UX Designer",
    duration: "2022 — 2023",
    type: "FULL-TIME",
    about: "Add your experience details here.",
    project: "Add your main project details here.",
    logoColor: "#65d59b",
    initials: "O",
  },
  {
    id: 4,
    company: "Company 04",
    location: "India",
    role: "Frontend Developer",
    duration: "2021 — 2022",
    type: "FULL-TIME",
    about: "Add your experience details here.",
    project: "Add your main project details here.",
    logoColor: "#8292ed",
    initials: "M",
  },
  {
    id: 5,
    company: "Company 05",
    location: "India",
    role: "Web Designer",
    duration: "2020 — 2021",
    type: "INTERNSHIP",
    about: "Add your experience details here.",
    project: "Add your main project details here.",
    logoColor: "#ef9ac3",
    initials: "E",
  },
  {
    id: 6,
    company: "Company 06",
    location: "India",
    role: "Developer",
    duration: "2019 — 2020",
    type: "FULL-TIME",
    about: "Add your experience details here.",
    project: "Add your main project details here.",
    logoColor: "#829b99",
    initials: "R",
  },
];

function CompanyLogo({ item, large = false }) {
  if (item.id === 1) {
    return (
      <svg
        viewBox="0 0 200 150"
        className={large ? "journey-plume-logo large" : "journey-plume-logo"}
        fill="none"
        aria-label="Plumepay logo"
      >
        <path
          d="M34 13 H153 C177 13 193 30 193 54 C193 77 177 91 153 91 H112 L193 137 H148 L76 75 C68 68 70 55 83 55 H145"
          stroke="currentColor"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M35 13 H72 L115 54 H83 C70 54 68 68 76 75 L148 137 H103 L34 77 C12 57 13 31 34 13Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <span
      className={`journey-company-symbol ${large ? "large" : ""}`}
      style={{ "--logo-color": item.logoColor }}
    >
      {item.initials}
    </span>
  );
}

function InfoCard({ label, children, className = "" }) {
  return (
    <div className={`journey-info-card ${className}`}>
      <span className="journey-card-label">{label}</span>
      <div className="journey-card-content">{children}</div>
    </div>
  );
}

export default function Journey() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeExperience = experiences[activeIndex];

  const changeExperience = (index) => {
    setActiveIndex(index);
  };

  const nextExperience = () => {
    setActiveIndex((prev) => (prev + 1) % experiences.length);
  };

  const previousExperience = () => {
    setActiveIndex(
      (prev) => (prev - 1 + experiences.length) % experiences.length
    );
  };

  return (
    <section className="journey-section" id="experience">
      <div className="journey-container">
        {/* SECTION HEADING */}
        <header className="journey-heading">
          <span>My experience</span>
          <h2>
            Where I've worked,
            <br className="desktop-break" /> and what I shipped.
          </h2>
        </header>

        {/* MOBILE COMPANY SELECTOR */}
        <div className="journey-company-selector">
          {experiences.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`journey-company-button ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => changeExperience(index)}
              aria-label={`View ${item.company} experience`}
              aria-pressed={activeIndex === index}
            >
              <CompanyLogo item={item} />
            </button>
          ))}
        </div>

        {/* MAIN EXPERIENCE */}
        <div className="journey-main" key={activeExperience.id}>
          {/* LEFT INFORMATION CARDS */}
          <div className="journey-details">
            <InfoCard label="ROLE">
              {activeExperience.role}
            </InfoCard>

            <InfoCard label="COMPANY · LOCATION">
              {activeExperience.company} · {activeExperience.location}
            </InfoCard>

            <InfoCard label="DURATION">
              {activeExperience.duration}
            </InfoCard>

            <InfoCard label="ABOUT" className="about-card">
              {activeExperience.about}
            </InfoCard>

            <InfoCard label="MAIN PROJECT" className="project-card">
              {activeExperience.project}
            </InfoCard>
          </div>

          {/* CENTER PROFILE */}
          <div className="journey-profile-area">
            <div className="journey-profile">
              <div className="journey-profile-ring ring-one" />
              <div className="journey-profile-ring ring-two" />
              <div className="journey-profile-ring ring-three" />

              <span className="journey-orbit-dot" />

              <div className="journey-profile-image">
                <img
                  src="/journey-avatar.webp"
                  alt="Profile"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            </div>
          </div>

          {/* RIGHT COMPANY BRAND */}
          <div className="journey-company-brand">
            <div className="journey-slide-number">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(experiences.length).padStart(2, "0")} ·{" "}
              {activeExperience.company.toUpperCase()}
            </div>

            <div className="journey-brand-connector" />

            <div className="journey-brand-logo">
              <CompanyLogo item={activeExperience} large />
            </div>

            <h3>{activeExperience.company}</h3>
            <span className="journey-employment-type">
              {activeExperience.type}
            </span>
          </div>

          {/* DESKTOP CONNECTING LINES */}
          <svg
            className="journey-connecting-lines"
            viewBox="0 0 1200 540"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g
              fill="none"
              stroke="currentColor"
              strokeWidth="1.35"
              className="journey-curves"
            >
              <path d="M330 65 C430 65 425 270 530 270" />
              <path d="M330 150 C430 150 425 270 530 270" />
              <path d="M330 235 C430 235 425 270 530 270" />
              <path d="M330 330 C430 330 425 270 530 270" />
              <path d="M330 455 C430 455 425 270 530 270" />
              <path d="M680 270 H970" />
            </g>
            <circle cx="970" cy="270" r="3" fill="currentColor" />
          </svg>
        </div>

        {/* NAVIGATION */}
        <div className="journey-navigation">
          <button
            type="button"
            className="journey-nav-button"
            onClick={previousExperience}
            aria-label="Previous experience"
          >
            ‹
          </button>

          <span className="journey-nav-progress">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(experiences.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            className="journey-nav-button next"
            onClick={nextExperience}
            aria-label="Next experience"
          >
            ›
          </button>
        </div>
      </div>

      <div className="journey-bottom-line" />
    </section>
  );
}
