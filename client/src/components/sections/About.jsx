
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Code2,
  Smartphone,
  BrainCircuit,
  Layers3,
  Palette,
  Settings,
  ArrowUpRight,
  Sparkles,
  Rocket,
  ShieldCheck,
  Headphones,
  Target,
  Handshake,
  Globe2,
  Zap
} from "lucide-react";

import "./About.css";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Web Development",
    desc: "Modern, responsive and high-performance websites.",
    icon: Code2,
    color: "blue",
    number: "01"
  },
  {
    title: "App Development",
    desc: "Scalable mobile applications for Android and iOS.",
    icon: Smartphone,
    color: "purple",
    number: "02"
  },
  {
    title: "AI Solutions",
    desc: "Smart AI integrations and intelligent automation.",
    icon: BrainCircuit,
    color: "orange",
    number: "03"
  },
  {
    title: "Software Development",
    desc: "Custom software built around your business needs.",
    icon: Layers3,
    color: "green",
    number: "04"
  },
  {
    title: "UI/UX Design",
    desc: "Creative, user-focused digital experiences.",
    icon: Palette,
    color: "pink",
    number: "05"
  },
  {
    title: "IT Consulting",
    desc: "Technology strategy and digital transformation.",
    icon: Settings,
    color: "blue",
    number: "06"
  }
];

const features = [
  {
    icon: Handshake,
    title: "Freelance Team",
    desc: "Independent & Flexible"
  },
  {
    icon: Rocket,
    title: "End-to-End",
    desc: "Idea to Deployment"
  },
  {
    icon: Target,
    title: "Multi-Industry",
    desc: "Diverse Business Solutions"
  },
  {
    icon: Code2,
    title: "Modern Tech Stack",
    desc: "MERN · AI · Cloud & More"
  },
  {
    icon: Headphones,
    title: "Ongoing Support",
    desc: "Maintenance & Updates"
  }
];

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Main heading
      gsap.from(".about-eyebrow", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".about-hero",
          start: "top 85%"
        }
      });

      gsap.from(".about-title-line", {
        yPercent: 110,
        opacity: 0,
        stagger: 0.16,
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".about-heading",
          start: "top 85%"
        }
      });

      gsap.from(".about-copy > *", {
        y: 25,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-copy",
          start: "top 85%"
        }
      });

      // Logo stage
      gsap.from(".about-logo-stage", {
        scale: 0.8,
        opacity: 0,
        duration: 1.3,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: ".about-visual",
          start: "top 85%"
        }
      });

      // Floating tech icons
      gsap.to(".tech-float-1", {
        y: -18,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".tech-float-2", {
        y: 15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".tech-float-3", {
        y: -13,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".tech-float-4", {
        y: 12,
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".orbit-ring", {
        rotation: 360,
        duration: 35,
        repeat: -1,
        ease: "none"
      });

      gsap.to(".logo-platform", {
        y: -8,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Service cards
      gsap.from(".about-service-card", {
        y: 65,
        opacity: 0,
        scale: 0.96,
        stagger: 0.12,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-services-grid",
          start: "top 85%"
        }
      });

      // Bottom feature bar
      gsap.from(".about-feature", {
        y: 35,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-feature-bar",
          start: "top 90%"
        }
      });

      // CTA
      gsap.from(".about-bottom-cta", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        scrollTrigger: {
          trigger: ".about-bottom-cta",
          start: "top 90%"
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="arex-about"
      id="about"
      ref={sectionRef}
    >

      {/* Background Decorations */}
      <div className="about-bg-glow glow-one"></div>
      <div className="about-bg-glow glow-two"></div>
      <div className="about-grid-pattern"></div>

      <div className="arex-about-container">

        {/* HERO ABOUT */}
        <div className="about-hero">

          {/* LEFT VISUAL */}
          <div className="about-visual">

            <div className="about-visual-inner">

              <div className="orbit-ring orbit-one"></div>
              <div className="orbit-ring orbit-two"></div>

              <div className="orbit-dot dot-one"></div>
              <div className="orbit-dot dot-two"></div>

              {/* Floating Technologies */}
              <div className="tech-float tech-float-1 tech-react">
                <Code2 size={30} />
              </div>

              <div className="tech-float tech-float-2 tech-node">
                <Globe2 size={30} />
              </div>

              <div className="tech-float tech-float-3 tech-ai">
                <BrainCircuit size={30} />
              </div>

              <div className="tech-float tech-float-4 tech-app">
                <Smartphone size={29} />
              </div>

              <div className="tech-float tech-float-5 tech-spark">
                <Sparkles size={25} />
              </div>

              {/* Main Logo */}
              <div className="about-logo-stage">

                <div className="logo-platform">       
                
                    <img src="/arextech-loge.png" alt="AREXTECH Logo" height="310" width="310"  />
                  <div className="arex-logo-name">
                   Arextech
                  </div>

                  <div className="arex-logo-tag">
                    SOFTWARE · AI · IT SOLUTION
                  </div>

                </div>

                <div className="platform-shadow"></div>

              </div>

              <div className="visual-caption">
                <span className="visual-status"></span>
                BUILDING DIGITAL POSSIBILITIES
              </div>

            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="about-content">

            <div className="about-eyebrow">
              <span className="eyebrow-icon">
                <Sparkles size={14} />
              </span>

              ABOUT AREXTECH

              <span className="eyebrow-line"></span>
            </div>

            <h2 className="about-heading">
              <span className="about-title-mask">
                <span className="about-title-line">
                  Your Creative
                </span>
              </span>

              <span className="about-title-mask">
                <span className="about-title-line">
                  Technology Partner
                </span>
              </span>

              <span className="about-title-mask">
                <span className="about-title-line">
                  for <span className="about-gradient-text">
                    Complete Digital
                  </span>
                </span>
              </span>

              <span className="about-title-mask">
                <span className="about-title-line">
                  <span className="about-gradient-text">
                    Solutions.
                  </span>
                </span>
              </span>
            </h2>

            <div className="about-copy">

              <p className="about-main-description">
                We are <strong>AREXTECH</strong>, an independent
                software and IT service provider working as a
                creative freelance team to build modern,
                scalable and result-driven digital solutions.
              </p>

              <p className="about-secondary-description">
                From the first idea to final deployment, we
                bring design, development and technology
                together to help businesses grow in the
                digital world.
              </p>

              <div className="about-actions">

                <a href="#contact" className="about-primary-btn">
                  Let's Work Together
                  <ArrowUpRight size={19} />
                </a>

                <a href="#services" className="about-secondary-btn">
                  Explore Services
                  <span>↗</span>
                </a>

              </div>

            </div>

            {/* Value Points */}
            <div className="about-value-points">

              <div className="about-value">
                <div className="value-icon value-blue">
                  <Zap size={23} />
                </div>

                <div>
                  <h4>Fast & Reliable</h4>
                  <p>Efficient delivery</p>
                </div>
              </div>

              <div className="about-value-divider"></div>

              <div className="about-value">
                <div className="value-icon value-purple">
                  <ShieldCheck size={23} />
                </div>

                <div>
                  <h4>Quality Focused</h4>
                  <p>Thoughtful execution</p>
                </div>
              </div>

              <div className="about-value-divider"></div>

              <div className="about-value">
                <div className="value-icon value-blue">
                  <Layers3 size={23} />
                </div>

                <div>
                  <h4>End-to-End</h4>
                  <p>Complete solutions</p>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* SERVICES SECTION */}
        <div className="about-services" id="services">

          <div className="about-services-heading">

            <div className="services-title-wrap">

              <div className="about-eyebrow">
                <span className="eyebrow-icon">
                  <Sparkles size={14} />
                </span>
                WHAT WE DO
              </div>

              <h2>
                Complete <span>Digital Solutions</span>
              </h2>

              <p>
                From concept to deployment, we offer
                end-to-end technology services to
                bring your ideas to life.
              </p>

            </div>

            <a href="#contact" className="services-view-link">
              Discuss Your Project
              <ArrowUpRight size={19} />
            </a>

          </div>

          <div className="about-services-grid">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <a
                  href="#contact"
                  className={`about-service-card ${service.color}`}
                  key={service.number}
                >

                  <div className="service-top-line">
                    <span className="service-number">
                      / {service.number}
                    </span>

                    <span className="service-card-arrow">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>

                  <div className="service-main-content">

                    <div className="service-icon-box">
                      <Icon size={27} strokeWidth={1.8} />
                    </div>

                    <div className="service-text">
                      <h3>{service.title}</h3>
                      <p>{service.desc}</p>
                    </div>

                  </div>

                  <div className="service-bottom-line"></div>

                </a>
              );
            })}

          </div>

        </div>

        {/* WHY AREXTECH */}
        <div className="about-feature-bar">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div className="about-feature" key={feature.title}>

                <div className="feature-icon">
                  <Icon size={25} />
                </div>

                <div className="feature-text">
                  <h4>{feature.title}</h4>
                  <p>{feature.desc}</p>
                </div>

              </div>
            );
          })}

        </div>

        {/* FINAL CTA */}
        <div className="about-bottom-cta">

          <div className="cta-decoration"></div>

          <div className="cta-content">

            <div className="cta-small-label">
              <Sparkles size={14} />
              HAVE AN IDEA?
            </div>

            <h2>
              Let's Build Something
              <span> Great Together.</span>
            </h2>

            <p>
              Have a project in mind? Let's turn your
              vision into a digital reality.
            </p>

          </div>

          <a href="#contact" className="cta-button">
            Start a Project
            <ArrowUpRight size={20} />
          </a>

        </div>

      </div>
    </section>
  );
};

export default About;