
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Contact.css";

gsap.registerPlugin(ScrollTrigger);

// Replace with your actual WhatsApp business number.
// Include country code, without + or spaces.
const WHATSAPP_NUMBER = "919795696943";

const Contact = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const leftRef = useRef(null);
  const formRef = useRef(null);
  const orbitRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    budget: "",
    message: "",
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 769px)",
          mobile: "(max-width: 768px)",
        },
        (context) => {
          const { desktop } = context.conditions;

          gsap.from(headingRef.current, {
            y: 70,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });

          gsap.from(leftRef.current, {
            x: desktop ? -90 : 0,
            y: desktop ? 0 : 45,
            opacity: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: leftRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          });

          gsap.from(formRef.current, {
            x: desktop ? 90 : 0,
            y: desktop ? 0 : 45,
            opacity: 0,
            duration: 1.1,
            delay: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: formRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          });

          gsap.from(".contact-detail", {
            y: 25,
            opacity: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: leftRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          });

          gsap.to(orbitRef.current, {
            rotation: 360,
            duration: 30,
            repeat: -1,
            ease: "none",
          });

          gsap.to(".contact-glow", {
            scale: 1.18,
            opacity: 0.65,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
      );

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const openWhatsApp = (message) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello AREXTECH! 👋

I want to discuss a project.

Name: ${formData.name}
Email: ${formData.email}
Service: ${formData.service}
Budget: ${formData.budget || "Not specified"}

Project Details:
${formData.message}

Looking forward to hearing from you.
    `.trim();

    openWhatsApp(message);
  };

  const handleDirectWhatsApp = () => {
    openWhatsApp(
      "Hello AREXTECH! 👋 I would like to discuss a project with your team."
    );
  };

  return (
    <section
      className="contact-section"
      id="contact"
      ref={sectionRef}
    >
      <div className="contact-glow" />

      <div className="contact-container">

        {/* Heading */}
        <div className="contact-heading" ref={headingRef}>
          <span className="contact-eyebrow">
            <span className="contact-eyebrow-dot" />
            LET'S CONNECT
          </span>

          <h2>
            Have a project
            <br />
            <span>in mind?</span>
          </h2>

          <p>
            Let's turn your idea into something meaningful.
            Tell us what you're planning, and let's build
            something great together.
          </p>
        </div>

        {/* Main Content */}
        <div className="contact-content">

          {/* Left Side */}
          <div className="contact-left" ref={leftRef}>

            <div className="contact-intro">
              <span className="contact-small-label">
                START A CONVERSATION
              </span>

              <h3>
                Let's create
                <br />
                something <span>amazing.</span>
              </h3>

              <p>
                Whether you need a website, mobile application,
                custom software, or AI-powered solutions,
                our team is ready to help.
              </p>
            </div>

            {/* Contact Details */}
            <div className="contact-details">

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 5H20V19H4V5Z"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4 7L12 13L20 7"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div>
                  <span>Email us</span>
                  <a href="mailto:arextech.in@gmail.com">
                    arextech.in@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon whatsapp-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.04 2C6.52 2 2.03 6.48 2.03 12c0 1.77.47 3.43 1.29 4.87L2 22l5.27-1.38A9.95 9.95 0 0 0 12.04 22C17.56 22 22 17.52 22 12S17.56 2 12.04 2Zm0 18.18c-1.52 0-3.01-.41-4.3-1.19l-.31-.18-3.13.82.84-3.05-.2-.32A8.14 8.14 0 0 1 3.7 12c0-4.6 3.74-8.34 8.34-8.34s8.3 3.74 8.3 8.34-3.7 8.18-8.3 8.18Zm4.57-6.25c-.25-.12-1.48-.73-1.71-.81-.23-.08-.4-.12-.56.12-.17.25-.65.81-.79.98-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-.1-.74-.66-1.23-1.47-1.38-1.72-.15-.25-.02-.39.11-.52.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.42 1.02 2.59c.12.17 1.77 2.7 4.29 3.78.6.26 1.07.41 1.44.52.61.19 1.16.16 1.6.1.49-.07 1.48-.6 1.69-1.19.21-.58.21-1.08.15-1.19-.06-.1-.23-.17-.48-.29Z" />
                  </svg>
                </div>

                <div>
                  <span>WhatsApp</span>
                  <button
                    type="button"
                    onClick={handleDirectWhatsApp}
                  >
                    Let's chat with us
                  </button>
                </div>
              </div>

            </div>

            {/* WhatsApp CTA */}
            <button
              type="button"
              className="contact-whatsapp-cta"
              onClick={handleDirectWhatsApp}
            >
              <span className="contact-wa-symbol">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2C6.52 2 2.03 6.48 2.03 12c0 1.77.47 3.43 1.29 4.87L2 22l5.27-1.38A9.95 9.95 0 0 0 12.04 22C17.56 22 22 17.52 22 12S17.56 2 12.04 2Zm0 18.18c-1.52 0-3.01-.41-4.3-1.19l-.31-.18-3.13.82.84-3.05-.2-.32A8.14 8.14 0 0 1 3.7 12c0-4.6 3.74-8.34 8.34-8.34s8.3 3.74 8.3 8.34-3.7 8.18-8.3 8.18Z" />
                </svg>
              </span>

              <span>
                <strong>Chat on WhatsApp</strong>
                <small>Usually replies within a few hours</small>
              </span>

              <span className="contact-wa-arrow">↗</span>
            </button>

            {/* Decorative Orbit */}
            <div className="contact-orbit-area">
              <div className="contact-orbit" ref={orbitRef}>
                <span />
                <span />
                <span />
              </div>

              <div className="contact-orbit-center">
                AX
              </div>

              <span className="contact-orbit-caption">
                IDEAS INTO REALITY
              </span>
            </div>

          </div>

          {/* Right Side Form */}
          <div className="contact-form-wrapper" ref={formRef}>

            <div className="contact-form-heading">
              <span>PROJECT INQUIRY</span>
              <h3>Tell us about your project.</h3>
              <p>Fill in the details below. We'll get back to you.</p>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <div className="contact-input-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email address *</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-service">What do you need? *</label>
                <select
                  id="contact-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option value="Website Development">
                    Website Development
                  </option>
                  <option value="Web Application">
                    Web Application
                  </option>
                  <option value="Mobile App Development">
                    Mobile App Development
                  </option>
                  <option value="AI & Automation">
                    AI & Automation
                  </option>
                  <option value="Custom Software">
                    Custom Software
                  </option>
                  <option value="UI/UX Design">
                    UI/UX Design
                  </option>
                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-budget">
                  Estimated budget
                </label>
                <select
                  id="contact-budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                >
                  <option value="">Select your budget</option>
                  <option value="Below ₹10,000">Below ₹10,000</option>
                  <option value="₹10,000 - ₹25,000">₹10,000 - ₹25,000</option>
                  <option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000</option>
                  <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
                  <option value="Above ₹1,00,000">Above ₹1,00,000</option>
                  <option value="Not decided yet">Not decided yet</option>
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">
                  Tell us about your project *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  placeholder="Describe your idea, requirements or goals..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="contact-submit-btn"
              >
                <span>Send inquiry on WhatsApp</span>
                <span className="contact-submit-arrow">↗</span>
              </button>

              <p className="contact-form-note">
                <span>🔒</span> Your information is only used to
                respond to your inquiry.
              </p>

            </form>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="contact-bottom">
          <span>HAVE AN IDEA? LET'S MAKE IT HAPPEN.</span>
          <a href="mailto:hello@arextech.in">
            arextech.in@gmail.com <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Contact;
