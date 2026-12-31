
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  LayoutDashboard,
  FolderKanban,
  BrainCircuit,
  ChartNoAxesCombined,
  Settings,
  ArrowUpRight,
  ArrowRight,
  Bell,
  Search,
  Plus,
  CheckCircle2,
  Code2,
  Smartphone,
  Globe,
  Zap,
  Activity,
  MoreHorizontal,
  Menu,
  X
} from "lucide-react";

import "./Hero.css";

const LOGO = "/arextech-logo.png";

gsap.registerPlugin();

const dashboardTabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "ai", label: "AI Studio", icon: BrainCircuit },
  { id: "analytics", label: "Analytics", icon: ChartNoAxesCombined },
  { id: "settings", label: "Settings", icon: Settings }
];

const projects = [
  {
    name: "E-Commerce Platform",
    type: "Web Development",
    icon: Globe,
    status: "In Progress",
    progress: 75
  },
  {
    name: "AI Automation System",
    type: "Artificial Intelligence",
    icon: BrainCircuit,
    status: "Completed",
    progress: 100
  },
  {
    name: "Mobile Application",
    type: "App Development",
    icon: Smartphone,
    status: "In Progress",
    progress: 45
  }
];

function Hero() {
  const [activeTab, setActiveTab] = useState("overview");
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const heroRef = useRef(null);
  const visualRef = useRef(null);
  const dashboardContentRef = useRef(null);

  // HERO ENTRANCE ANIMATION
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" }
      });

      tl.from(".hero-badge", {
        y: 25,
        opacity: 0,
        duration: 0.7
      })
        .from(".hero-title span", {
          y: 65,
          opacity: 0,
          stagger: 0.16,
          duration: 0.8
        }, "-=0.35")
        .from(".hero-description", {
          y: 25,
          opacity: 0,
          duration: 0.7
        }, "-=0.45")
        .from(".hero-buttons a", {
          y: 20,
          opacity: 0,
          stagger: 0.15,
          duration: 0.8
        }, "-=0.4")
        .from(".hero-trust", {
          y: 15,
          opacity: 0,
          duration: 0.6
        }, "-=0.3")
        .from(".hero-dashboard", {
          x: 70,
          opacity: 0,
          scale: 0.9,
          duration: 1
        }, "-=1")
        .from(".floating-card", {
          scale: 0.7,
          opacity: 0,
          stagger: 0.2,
          duration: 0.6
        }, "-=0.4");

      gsap.to(".hero-glow-one", {
        x: 35,
        y: -25,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".hero-glow-two", {
        x: -30,
        y: 30,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  // DASHBOARD TAB ANIMATION
  useEffect(() => {
    if (!dashboardContentRef.current) return;

    gsap.fromTo(
      dashboardContentRef.current,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: "power2.out"
      }
    );
  }, [activeTab]);

  // 3D MOUSE MOVEMENT
  const handleMouseMove = (e) => {
    if (!visualRef.current || window.innerWidth < 900) return;

    const dashboard =
      visualRef.current.querySelector(".hero-dashboard");

    if (!dashboard) return;

    const rect = visualRef.current.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(dashboard, {
      rotateY: x * 9,
      rotateX: -y * 7,
      duration: 0.5,
      ease: "power2.out",
      transformPerspective: 1200
    });
  };

  const handleMouseLeave = () => {
    if (!visualRef.current) return;

    const dashboard =
      visualRef.current.querySelector(".hero-dashboard");

    if (!dashboard) return;

    gsap.to(dashboard, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.8,
      ease: "power3.out"
    });
  };

  const changeTab = (tab) => {
    setActiveTab(tab);
    setMobileSidebar(false);
  };

  // DASHBOARD CONTENT
  const renderDashboardContent = () => {
    switch (activeTab) {
      case "projects":
        return (
          <>
            <div className="dash-page-heading">
              <div>
                <small>WORKSPACE / PROJECTS</small>
                <h3>Our Projects</h3>
              </div>

              <button className="dash-add-btn" type="button">
                <Plus size={14} /> New Project
              </button>
            </div>

            <div className="project-list">
              {projects.map((project, index) => {
                const Icon = project.icon;

                return (
                  <div className="project-row" key={project.name}>
                    <div className={`project-icon project-icon-${index}`}>
                      <Icon size={18} />
                    </div>

                    <div className="project-info">
                      <strong>{project.name}</strong>
                      <small>{project.type}</small>

                      <div className="project-progress">
                        <span style={{ width: `${project.progress}%` }} />
                      </div>
                    </div>

                    <div className="project-status">
                      <span className={
                        project.status === "Completed"
                          ? "completed"
                          : "progress"
                      }>
                        {project.status}
                      </span>

                      <small>{project.progress}%</small>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="dash-note">
              <Activity size={16} />
              All project updates are displayed in your workspace.
            </div>
          </>
        );

      case "ai":
        return (
          <>
            <div className="dash-page-heading">
              <div>
                <small>WORKSPACE / INTELLIGENCE</small>
                <h3>AI Studio</h3>
              </div>

              <span className="ai-live">
                <span /> AI Active
              </span>
            </div>

            <div className="ai-hero-card">
              <div className="ai-card-icon">
                <BrainCircuit size={25} />
              </div>

              <h3>Intelligence meets innovation.</h3>

              <p>
                Build smarter workflows with AI-powered technology.
              </p>

              <button
                type="button"
                onClick={() => changeTab("projects")}
              >
                Explore Solutions <ArrowRight size={14} />
              </button>
            </div>

            <div className="ai-features">
              <div><Zap size={17} /><span>AI Automation</span></div>
              <div><Code2 size={17} /><span>AI Integration</span></div>
              <div><Activity size={17} /><span>Smart Workflows</span></div>
            </div>
          </>
        );

      case "analytics":
        return (
          <>
            <div className="dash-page-heading">
              <div>
                <small>WORKSPACE / PERFORMANCE</small>
                <h3>Analytics</h3>
              </div>

              <span className="analytics-period">Last 7 days</span>
            </div>

            <div className="analytics-stats">
              <div>
                <small>Website Traffic</small>
                <strong>12.8K</strong>
                <span>↗ 18.4%</span>
              </div>

              <div>
                <small>Conversions</small>
                <strong>846</strong>
                <span>↗ 12.6%</span>
              </div>
            </div>

            <div className="analytics-chart">
              <div className="chart-heading">
                <strong>Growth Overview</strong>
                <small>Performance</small>
              </div>

              <div className="chart-bars">
                {[38, 55, 45, 72, 60, 88, 65, 95, 73, 85].map(
                  (height, i) => (
                    <div
                      key={i}
                      className="chart-bar"
                      style={{ "--bar-height": `${height}%` }}
                    />
                  )
                )}
              </div>

              <div className="chart-labels">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>
          </>
        );

      case "settings":
        return (
          <>
            <div className="dash-page-heading">
              <div>
                <small>WORKSPACE / PREFERENCES</small>
                <h3>Settings</h3>
              </div>
            </div>

            <div className="settings-profile">
              <div className="profile-large">
                <img src={LOGO} alt="AREXTECH Logo" />
              </div>

              <div>
                <strong>AREXTECH Workspace</strong>
                <small>Software · AI · IT Solutions</small>
              </div>
            </div>

            <div className="settings-options">
              <div>
                <span>
                  <Bell size={15} /> Notifications
                </span>

                <button
                  type="button"
                  className={`toggle-switch ${notifications ? "on" : ""}`}
                  onClick={() => setNotifications(!notifications)}
                  aria-label="Toggle notifications"
                  aria-pressed={notifications}
                >
                  <span />
                </button>
              </div>

              <div>
                <span><Globe size={15} /> Website</span>
                <strong>arextech.in</strong>
              </div>

              <div>
                <span><Settings size={15} /> Workspace</span>
                <strong>Active</strong>
              </div>
            </div>
          </>
        );

      default:
        return (
          <>
            <div className="dash-page-heading">
              <div>
                <small>AREXTECH WORKSPACE</small>
                <h3>Welcome to AREXTECH</h3>
              </div>

              <button
                className="dash-notification"
                type="button"
                aria-label="Notifications"
              >
                <Bell size={16} />
                <span />
              </button>
            </div>

            <div className="dashboard-stats">
              <div className="stat-card">
                <small>Total Projects</small>
                <strong>24</strong>
                <span>↗ Active projects</span>
              </div>

              <div className="stat-card">
                <small>Performance</small>
                <strong>98%</strong>
                <span>↗ Excellent</span>
              </div>
            </div>

            <div className="dashboard-chart">
              <div className="chart-heading">
                <strong>Digital Growth</strong>
                <small>Live overview</small>
              </div>

              <div className="chart-bars">
                {[35, 52, 42, 68, 50, 82, 62, 95, 72, 88].map(
                  (height, i) => (
                    <div
                      key={i}
                      className="chart-bar"
                      style={{ "--bar-height": `${height}%` }}
                    />
                  )
                )}
              </div>
            </div>

            <div className="dashboard-bottom">
              <span className="live-dot" />
              Systems running smoothly
            </div>
          </>
        );
    }
  };

  return (
    <section className="hero-section" id="home" ref={heroRef}>
      {/* BACKGROUND */}
      <div className="hero-bg">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
      </div>

      <div className="hero-container">
        {/* LEFT CONTENT */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            SOFTWARE · AI · DIGITAL SOLUTIONS
          </div>

          <h1 className="hero-title">
            <span>We Build</span>
            <span className="hero-title-gradient">Digital</span>
            <span className="hero-title-outline">
              Experiences.
            </span>
          </h1>

          <p className="hero-description">
            Transform your ideas into powerful digital products.
            We create modern websites, intelligent AI solutions,
            mobile applications and automation systems that
            move businesses forward.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="hero-btn-primary">
              Start a Project <ArrowUpRight size={17} />
            </a>

            <a href="#work" className="hero-btn-secondary">
              Explore Our Work <ArrowRight size={16} />
            </a>
          </div>

          <div className="hero-trust">
            <div className="trust-avatars">
              <span>A</span>
              <span>X</span>
              <span>+</span>
            </div>

            <div className="trust-text">
              <strong>Ideas into Innovation</strong>
              <small>Technology that creates impact.</small>
            </div>
          </div>
        </div>

        {/* INTERACTIVE DASHBOARD */}
        <div
          className="hero-visual"
          ref={visualRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="visual-glow" />

          <div className="hero-dashboard">
            {/* TOPBAR */}
            <div className="dashboard-topbar">
              <div className="dashboard-dots">
                <span />
                <span />
                <span />
              </div>

              <div className="dashboard-url">arextech.in</div>

              <MoreHorizontal size={17} color="#94a3b8" />
            </div>

            <div className="dashboard-body">
              {/* SIDEBAR */}
              <aside
                className={`dashboard-sidebar ${
                  mobileSidebar ? "sidebar-open" : ""
                }`}
              >
                <div className="sidebar-logo">
                  <img
                    src={LOGO}
                    alt="AREXTECH Logo"
                    className="sidebar-logo-img"
                  />
                </div>

                <div className="sidebar-nav">
                  {dashboardTabs.map((tab) => {
                    const Icon = tab.icon;

                    return (
                      <button
                        type="button"
                        key={tab.id}
                        className={`sidebar-item ${
                          activeTab === tab.id ? "active" : ""
                        }`}
                        onClick={() => changeTab(tab.id)}
                        title={tab.label}
                        aria-label={tab.label}
                        aria-current={
                          activeTab === tab.id ? "page" : undefined
                        }
                      >
                        <Icon size={19} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="sidebar-bottom">
                  <span className="sidebar-avatar">
                    <img src={LOGO} alt="AREXTECH" />
                  </span>
                </div>
              </aside>

              {/* MAIN DASHBOARD */}
              <main className="dashboard-main">
                <div className="dashboard-toolbar">
                  <button
                    type="button"
                    className="mobile-sidebar-toggle"
                    onClick={() => setMobileSidebar(!mobileSidebar)}
                    aria-label="Toggle dashboard menu"
                    aria-expanded={mobileSidebar}
                  >
                    {mobileSidebar
                      ? <X size={17} />
                      : <Menu size={17} />}
                  </button>

                  <div className="dashboard-search">
                    <Search size={12} />
                    <span>Search workspace...</span>
                  </div>

                  <Bell size={16} color="#64748b" />
                </div>

                <div
                  className="dashboard-dynamic"
                  ref={dashboardContentRef}
                >
                  {renderDashboardContent()}
                </div>
              </main>
            </div>
          </div>

          {/* FLOATING SERVICE CARDS */}
          <div className="floating-card floating-card-one">
            <div className="float-icon purple-icon">
              <Code2 size={19} />
            </div>

            <div>
              <strong>Web Development</strong>
              <small>Modern digital experiences</small>
            </div>

            <CheckCircle2 className="float-check" size={16} />
          </div>

          <div className="floating-card floating-card-two">
            <div className="float-icon blue-icon">
              <BrainCircuit size={19} />
            </div>

            <div>
              <strong>AI Solutions</strong>
              <small>Intelligent automation</small>
            </div>

            <CheckCircle2 className="float-check" size={16} />
          </div>

          <div className="floating-card floating-card-three">
            <div className="float-icon cyan-icon">
              <Smartphone size={19} />
            </div>

            <div>
              <strong>App Development</strong>
              <small>Built for the future</small>
            </div>
          </div>

          <div className="hero-floating-orb orb-one" />
          <div className="hero-floating-orb orb-two" />
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="hero-scroll">
        <span />
        SCROLL TO EXPLORE
      </div>
    </section>
  );
}

export default Hero;
