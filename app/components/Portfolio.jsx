"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
  Menu,
  X,
  ChevronDown,
  Award,
  Copy,
  Check,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────── */

const PROJECTS = [
  {
    id: "deepstack",
    category: "Artificial Intelligence & Machine Learning",
    accentVar: "var(--teal)",
    title: "DeepStack",
    subtitle: "Autonomous Crypto Portfolio Management",
    summary:
      "A DQN agent trading four assets at once, tuned to cut drawdown without giving up returns.",
    tech: ["Python", "PyTorch", "OpenAI Gym", "Streamlit"],
    metrics: [
      { label: "Return", value: "+5.50%" },
      { label: "Sharpe Ratio", value: "1.14" },
      { label: "Max Drawdown", value: "-3.47%" },
    ],
    details:
      "Developed a multi-asset Deep Q-Network trading agent for cryptocurrency portfolio management across BTC, ETH, ADA, and MATIC. Built a multi-page Streamlit dashboard to visualize training progress, portfolio performance, and trading metrics.",
    github: "https://github.com/balaji-tammireddy/DeepStack",
  },
  {
    id: "concrete",
    category: "Artificial Intelligence & Machine Learning",
    accentVar: "var(--teal)",
    title: "Concrete Strength",
    subtitle: "Compressive Strength Regression",
    summary:
      "Predicting how strong concrete will be before it's poured, from its material mix alone.",
    tech: ["Python", "TensorFlow", "Scikit-learn"],
    metrics: [],
    details:
      "Built a Gradient Boosting regression model to predict concrete compressive strength from material composition. Improved model performance through feature engineering, data preprocessing, and 5-fold cross-validation.",
    github:
      "https://github.com/balaji-tammireddy/Predicting-Compressive-Strength-of-Concrete",
  },
  {
    id: "vibes",
    category: "Full-Stack Web Development",
    accentVar: "var(--amber)",
    title: "Vibes",
    subtitle: "Social Media Platform",
    summary:
      "A full social app — auth, posts, comments, likes — with the backend tuned for speed.",
    tech: ["Next.js", "React.js", "MongoDB"],
    metrics: [],
    details:
      "Built a full-stack social media platform featuring user authentication, profile management, posts, comments, likes, and social interactions. Optimized MongoDB queries and indexing, reducing API response latency by 40%.",
    github: "https://github.com/balaji-tammireddy/vibes",
    live: "https://vibes-balaji.vercel.app/",
  },
  {
    id: "portify",
    category: "Full-Stack Web Development",
    accentVar: "var(--amber)",
    title: "Portify",
    subtitle: "Portfolio Builder Platform",
    summary:
      "Lets anyone spin up a personal portfolio site without touching a line of code.",
    tech: ["Next.js", "TypeScript", "MongoDB"],
    metrics: [],
    details:
      "A portfolio-maker web application built with Next.js, TypeScript, and MongoDB, letting users create and manage a personal portfolio site through a guided interface.",
    github: "https://github.com/balaji-tammireddy/portify",
    live: "https://portify-balaji.vercel.app/",
  },
];

const VIT_COURSEWORK = [
  "Machine Learning",
  "Deep Learning",
  "Artificial Intelligence",
  "Natural Language Processing",
  "Reinforcement Learning",
  "Data Structures & Algorithms",
  "Database Management Systems",
  "Operating Systems",
  "Computer Networks",
  "Software Engineering",
];

const JOURNEY = [
  {
    id: "vit",
    year: "2022",
    type: "Education",
    title: "VIT-AP University",
    subtitle: "B.Tech Computer Science — AI & ML",
    period: "2022 – 2026",
    details:
      "Began my B.Tech in Computer Science with a specialization in Artificial Intelligence and Machine Learning, building a foundation in programming, algorithms, and modern AI.",
    accent: "var(--teal)",
  },
  {
    id: "movate",
    year: "Jun 2024",
    type: "Internship",
    title: "Movate Technologies",
    subtitle: "Data Science Intern",
    period: "Jun 2024 – Sep 2024",
    details:
      "During my internship at Movate Technologies, I developed an end-to-end NLP pipeline for sentiment-based movie rating prediction. The project involved automating data collection through web scraping, preprocessing large volumes of text, engineering features with TF-IDF, and training a Linear Regression model that achieved an R² score of 0.898.",
    accent: "var(--teal)",
  },
  {
    id: "tensorgo",
    year: "Dec 2025",
    type: "Internship",
    title: "TensorGo",
    subtitle: "Full-Stack Developer Intern",
    period: "Dec 2025 – Mar 2026",
    details:
      "Contributed to the development of a role-based HR Management System using the MERN stack. Implemented employee management, role-based access control, and timesheet and bugsheet modules, then deployed the application on a Virtual Machine with a custom production domain.",
    accent: "var(--teal)",
  },
  {
    id: "vocalis-pub",
    year: "2026",
    type: "Research",
    title: "VOCALIS",
    subtitle: "Research Publication Milestone",
    period: "2026",
    details:
      "Authored VOCALIS, a lightweight 462K-parameter neural adapter for synthetic-to-natural speaker embedding adaptation. Published the research on Zenodo, demonstrating improved speaker similarity over Mean Shift and Deep CORAL baselines while generalizing to an unseen TTS system.",
    accent: "var(--amber)",
  },
  {
    id: "graduation",
    year: "2026",
    type: "Milestone",
    title: "Graduation",
    subtitle: "B.Tech CS (AI & ML) — VIT-AP University",
    period: "2026",
    details:
      "Graduated with a B.Tech in Computer Science specializing in Artificial Intelligence and Machine Learning, with a strong foundation built through AI/ML research, software engineering, and hands-on projects. Currently exploring opportunities in AI/ML engineering and graduate studies.",
    cgpa: "8.36",
    coursework: VIT_COURSEWORK,
    accent: "var(--amber)",
  },
];

const PUBLICATION = {
  title: "VOCALIS",
  tagline: "A lightweight neural adapter that bridges the gap between synthetic and natural speaker embeddings.",
  venue: "Zenodo, 2026",
  summary:
    "A lightweight neural adapter that bridges the gap between synthetic and natural speaker embeddings.",
  before: 0.0081,
  after: 0.3239,
  details:
    "Developed a 462K-parameter neural adapter for synthetic-to-natural speaker embedding adaptation. The proposed approach outperformed Mean Shift and Deep CORAL baselines while generalizing to an unseen TTS system. Published on Zenodo.",
  doi: "https://doi.org/10.5281/zenodo.21232806",
  github: "https://github.com/balaji-tammireddy/vocalis",
};

const SKILLS = [
  { group: "Languages", items: ["Python", "SQL", "Java", "JavaScript", "TypeScript"] },
  {
    group: "Machine Learning",
    items: ["Machine Learning", "Deep Learning", "Reinforcement Learning", "NLP", "TensorFlow", "Gradient Boosting"],
  },
  {
    group: "Generative AI",
    items: ["LangChain", "LangGraph", "RAG", "Vectorless RAG", "Deep Agents", "Guardrails", "LLM Evaluation"],
  },
  {
    group: "Data & Tools",
    items: ["Pandas", "NumPy", "Scikit-learn", "PyTorch", "EDA", "Power BI", "OpenAI Gym", "Streamlit", "Git", "Selenium", "BeautifulSoup"],
  },
  {
    group: "Web Development",
    items: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "PostgreSQL"],
  },
];

const AWARDS = [
  { title: "National Semi-Finalist", org: "Flipkart Grid 7.0", cert: "https://drive.google.com/file/d/1bcFH5JWJAwFCzvhL1ABw1-PVHxP_tMvt/view?usp=drive_link" },
  { title: "Oracle Certified Generative AI Professional", org: "Oracle", cert: "https://drive.google.com/file/d/1A1mAzZwXh9kxELpkDy9kQ4rOhBkKvENa/view?usp=drive_link" }, 
  { title: "MongoDB Associate Database Administrator", org: "MongoDB", cert: "https://drive.google.com/file/d/1gmeGLpTcp7-6KDghy8YcquDNe-jZ3pVL/view?usp=drive_link" },   
];

const CONTACT = {
  email: "tammireddybalaji@gmail.com",
  phone: "+91 7420868177",
  github: "https://github.com/balaji-tammireddy",
  linkedin: "https://linkedin.com/in/balaji-ganesh-tammireddy",
};

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "publication", label: "Publication" },
  { id: "skills", label: "Skills" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
];

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

/* ─────────────────────────────────────────────────────────────
   HOOKS
───────────────────────────────────────────────────────────── */

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, className = "", delay = 0 }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.85s cubic-bezier(0.25, 1, 0.5, 1) ${delay}ms, transform 0.85s cubic-bezier(0.25, 1, 0.5, 1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const handler = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return progress;
}

function useScrolled(threshold = 320) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [threshold]);
  return scrolled;
}

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observers = SECTION_IDS.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      return obs;
    }).filter(Boolean);
    return () => observers.forEach((o) => o.disconnect());
  }, []);
  return active;
}

/* ─────────────────────────────────────────────────────────────
   SIGNATURE LINE  (hero waveform — unchanged)
───────────────────────────────────────────────────────────── */

function SignatureLine() {
  const pathRef = useRef(null);
  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const len = el.getTotalLength();
    el.style.strokeDasharray = `${len}`;
    el.style.strokeDashoffset = `${len}`;
    requestAnimationFrame(() => {
      el.style.transition = "stroke-dashoffset 2.4s cubic-bezier(.16,.8,.28,1)";
      el.style.strokeDashoffset = "0";
    });
  }, []);
  return (
    <svg
      viewBox="0 0 900 160"
      className="w-full h-auto"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sigGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3ED9C4" />
          <stop offset="55%" stopColor="#3ED9C4" />
          <stop offset="100%" stopColor="#F2A93B" />
        </linearGradient>
      </defs>
      {[560, 600, 640, 680, 720, 760, 800, 840].map((x, i) => {
        const h = 14 + ((i * 37) % 30);
        const up = i % 3 !== 0;
        return (
          <rect
            key={x}
            x={x}
            y={80 - h / 2}
            width="6"
            height={h}
            fill={up ? "#3ED9C4" : "#F2A93B"}
            opacity="0.55"
          />
        );
      })}
      <path
        ref={pathRef}
        d="M0,80 C20,40 40,120 60,80 C80,40 100,120 120,80 C140,45 155,115 170,80 C190,50 205,110 220,80 C240,55 255,105 270,80 C290,60 300,100 320,80 C345,65 360,95 380,80 C410,68 430,92 460,80 C480,74 500,86 520,80 L900,80"
        fill="none"
        stroke="url(#sigGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   COSINE VIZ  (unchanged)
───────────────────────────────────────────────────────────── */

function CosineViz({ before, after }) {
  const [ref, visible] = useReveal();
  const maxH = 130;
  const beforeH = Math.max(4, (before / after) * maxH * 0.3);
  const afterH = maxH;
  return (
    <div className="cos-viz" ref={ref}>
      <div className="cos-label">Cosine Similarity to Real Voice</div>
      <div className="cos-bars">
        <div className="cos-bar-col">
          <div className="cos-val">{before.toFixed(4)}</div>
          <div
            className="cos-bar"
            style={{ height: visible ? beforeH : 0, background: "var(--muted)" }}
          />
          <div className="cos-tag">Baseline</div>
        </div>
        <span className="cos-arrow">→</span>
        <div className="cos-bar-col">
          <div className="cos-val">{after.toFixed(4)}</div>
          <div
            className="cos-bar"
            style={{ height: visible ? afterH : 0, background: "var(--teal)" }}
          />
          <div className="cos-tag">VOCALIS</div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   PROJECT COMPONENTS
───────────────────────────────────────────────────────────── */

function MetricCard({ label, value, accent }) {
  return (
    <div className="metric-card">
      <div className="metric-value" style={{ color: accent }}>
        {value}
      </div>
      <div className="metric-label">{label}</div>
    </div>
  );
}

function ExpandedProject({ project, onMinimize, fadeState }) {
  const isDeepStack = project.id === "deepstack";
  return (
    <div className={`md-exp-content-wrapper fade-${fadeState}`}>
      <div className="md-exp-header">
        <div className="md-exp-eyebrow" style={{ color: project.accentVar }}>
          {project.category}
        </div>
        <button
          className="md-exp-close"
          onClick={onMinimize}
          aria-label="Back to grid"
        >
          <X size={18} />
        </button>
      </div>
      <h3 className="md-exp-title">{project.title}</h3>
      <p className="md-exp-subtitle">{project.subtitle}</p>

      {isDeepStack ? (
        <div className="md-exp-content-split">
          <div className="md-exp-details-col">
            <p className="md-exp-details">{project.details}</p>
            
            <div className="md-tech-row-horizontal">
              <div className="side-col-label-inline">Tech Stack:</div>
              <div className="md-tech-chips-inline">
                {project.tech.map((t) => (
                  <span className="tech-chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="md-exp-side-col">
            <div className="expanded-metrics-box">
              <div className="side-col-label">Results &amp; Metrics</div>
              <div className="metrics-vertical-list">
                {project.metrics.map((m) => (
                  <MetricCard
                    key={m.label}
                    label={m.label}
                    value={m.value}
                    accent={project.accentVar}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="md-exp-content-single">
          <p className="md-exp-details">{project.details}</p>
          
          <div className="md-tech-row-horizontal">
            <div className="side-col-label-inline">Tech Stack:</div>
            <div className="md-tech-chips-inline">
              {project.tech.map((t) => (
                <span className="tech-chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Action buttons shifted to the very bottom */}
      <div className="md-actions-bottom">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-card"
          >
            <Github size={15} /> View Code
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-card"
          >
            <ExternalLink size={15} /> Live Site
          </a>
        )}
      </div>
    </div>
  );
}

function MiniCard({ project, onClick, isSidebar }) {
  return (
    <button
      className={`md-mini ${isSidebar ? "md-mini-sidebar" : ""}`}
      onClick={onClick}
      style={{ "--mini-acc": project.accentVar }}
      aria-label={`Expand ${project.title}`}
    >
      <div className="md-mini-head">
        <span
          className="md-mini-eyebrow"
          style={{ color: project.accentVar }}
        >
          {project.category}
        </span>
        <span className="md-mini-arrow">→</span>
      </div>
      <div className="md-mini-title">{project.title}</div>
      <div className="md-mini-summary">{project.summary}</div>
      
      {!isSidebar && project.subtitle && (
        <div className="md-mini-subtitle">{project.subtitle}</div>
      )}

      <div className="md-mini-chips">
        {project.tech.slice(0, isSidebar ? 3 : 5).map((t) => (
          <span className="tech-chip-sm" key={t}>
            {t}
          </span>
        ))}
      </div>
    </button>
  );
}
function ProjectMasterDetail({ projects }) {
  const [expandedId, setExpandedId] = useState(null);
  
  const [activeProject, setActiveProject] = useState(null);
  const [fadeState, setFadeState] = useState("in");

  useEffect(() => {
    if (expandedId) {
      const nextProject = projects.find((p) => p.id === expandedId);
      if (!activeProject) {
        setActiveProject(nextProject);
        setFadeState("in");
      } else {
        setFadeState("out");
        const timer = setTimeout(() => {
          setActiveProject(nextProject);
          setFadeState("in");
        }, 320);
        return () => clearTimeout(timer);
      }
    } else {
      setFadeState("out");
      const timer = setTimeout(() => {
        setActiveProject(null);
      }, 320);
      return () => clearTimeout(timer);
    }
  }, [expandedId, projects, activeProject]);

  const handleMinimize = (e) => {
    e.stopPropagation();
    setExpandedId(null);
  };

  const handleExpand = (id) => {
    setExpandedId(id);
  };

  const minis = projects.filter((p) => p.id !== expandedId);

  return (
    <>
      {/* Desktop master-detail / 2x2 grid */}
      <div className={`md-layout-container ${expandedId ? "is-split" : "is-grid-2x2"}`}>
        {!expandedId ? (
          <div className="projects-grid grid-2x2">
            {projects.map((p, i) => (
              <Reveal key={p.id} delay={i * 50}>
                <MiniCard
                  project={p}
                  onClick={() => handleExpand(p.id)}
                  isSidebar={false}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="projects-grid grid-split">
            <div
              className="md-exp-panel"
              style={{ borderColor: activeProject?.accentVar || "var(--teal)" }}
            >
              {activeProject && (
                <ExpandedProject
                  project={activeProject}
                  onMinimize={handleMinimize}
                  fadeState={fadeState}
                />
              )}
            </div>
            <div className="md-stack">
              {minis.map((p) => (
                <MiniCard
                  key={p.id}
                  project={p}
                  onClick={() => handleExpand(p.id)}
                  isSidebar={true}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile stacked accordions */}
      <div className="md-mobile">
        {projects.map((p, i) => (
          <MobileProjectCard key={p.id} project={p} defaultOpen={i === 0} />
        ))}
      </div>
    </>
  );
}

function MobileProjectCard({ project, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const isDeepStack = project.id === "deepstack";
  
  return (
    <div
      className={`mob-card ${open ? "mob-card-open" : ""}`}
      style={{ "--mob-acc": project.accentVar }}
    >
      <button
        className="mob-card-head"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <div>
          <div className="mob-eyebrow" style={{ color: project.accentVar }}>
            {project.category}
          </div>
          <div className="mob-title">{project.title}</div>
          <div className="mob-summary">{project.summary}</div>
        </div>
        <ChevronDown
          className={`mob-chevron ${open ? "mob-chevron-open" : ""}`}
          size={18}
        />
      </button>
      <div className="mob-body-wrap">
        <div className="mob-body">
          <div className="mob-body-inner">
            <p className="mob-details">{project.details}</p>
            
            <div className="mob-split-content">
              {isDeepStack && project.metrics && project.metrics.length > 0 && (
                <div className="metrics-row" style={{ marginBottom: 16 }}>
                  {project.metrics.map((m) => (
                    <MetricCard
                      key={m.label}
                      label={m.label}
                      value={m.value}
                      accent={project.accentVar}
                    />
                  ))}
                </div>
              )}
              
              <div className="md-tech-row-horizontal" style={{ marginBottom: 20 }}>
                <div className="side-col-label-inline">Tech Stack:</div>
                <div className="md-tech-chips-inline">
                  {project.tech.map((t) => (
                    <span className="tech-chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="md-actions-bottom" style={{ marginTop: 12 }}>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-card"
                >
                  <Github size={15} /> View Code
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-card"
                >
                  <ExternalLink size={15} /> Live Site
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   JOURNEY NODE
───────────────────────────────────────────────────────────── */

function JourneyNode({ node, index, isOpen, onToggle }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      className="journey-item"
      role="listitem"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: `opacity 0.6s ease ${index * 90}ms, transform 0.6s ease ${index * 90}ms`,
      }}
    >
      <div
        className="journey-dot"
        style={{ borderColor: node.accent }}
        aria-hidden="true"
      />
      <div className="journey-year-label">{node.year}</div>
      <div
        className={`journey-card ${isOpen ? "journey-card-open" : ""}`}
        role="button"
        tabIndex={0}
        onClick={onToggle}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onToggle()}
        aria-expanded={isOpen}
        style={{ "--jacc": node.accent }}
      >
        <div className="journey-card-head">
          <div className="journey-card-info">
            <div className="journey-type">{node.type}</div>
            <div className="journey-title">{node.title}</div>
            <div className="journey-subtitle">{node.subtitle}</div>
            <div className="journey-period">{node.period}</div>
          </div>
          <ChevronDown
            className="journey-chevron"
            size={16}
            style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
          />
        </div>
        <div className="journey-body-wrap">
          <div className="journey-body">
            <div className="journey-detail-wrap">
              <p className="journey-detail">{node.details}</p>
              {node.cgpa && (
                <div className="journey-cgpa-row">
                  <span className="journey-cgpa-label">CGPA</span>
                  <span className="journey-cgpa-value">{node.cgpa} / 10</span>
                </div>
              )}
              {node.coursework && node.coursework.length > 0 && (
                <div className="journey-coursework">
                  <div className="journey-cw-label">Relevant Coursework</div>
                  <div className="journey-cw-chips">
                    {node.coursework.map((c) => (
                      <span className="tech-chip" key={c}>{c}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   STICKY HEADER COMPONENT
───────────────────────────────────────────────────────────── */
function StickyHeader({ num, title, accent }) {
  // Extract number from inputs like "01 //"
  const cleanNum = num.replace(/\s*\/\/\s*/g, '');
  return (
    <div className="section-sticky" style={{ "--sticky-acc": accent }} aria-hidden="true">
      <div className="wrap sticky-content">
        <div className="sticky-badge">
          <span className="sticky-dot" />
          <span className="sticky-num">{cleanNum}</span>
        </div>
        <span className="sticky-title">{title}</span>
      </div>
      <div className="sticky-bar" />
    </div>
  );
}
/* ─────────────────────────────────────────────────────────────
   MAIN PORTFOLIO
───────────────────────────────────────────────────────────── */

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [expandedJourneyId, setExpandedJourneyId] = useState(null);
  const scrollProgress = useScrollProgress();
  const scrolled = useScrolled();
  const activeSection = useActiveSection();

  const copyToClipboard = (text, field) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const navH = 57;
      const top = el.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="site">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

        :root {
          --ink:     #0B0F14;
          --panel:   #121821;
          --panel-2: #171F2A;
          --line:    #232B36;
          --text:    #E8ECEF;
          --muted:   #8592A3;
          --amber:   #F2A93B;
          --teal:    #3ED9C4;
          --nav-h:   57px;
        }

        *, *::before, *::after { box-sizing: border-box; }

        .site {
          background: var(--ink);
          color: var(--text);
          font-family: 'Inter', sans-serif;
          min-height: 100vh;
          -webkit-font-smoothing: antialiased;
        }
        .site h1, .site h2, .site h3 { font-family: 'Space Grotesk', sans-serif; }
        .wrap { max-width: 1100px; margin: 0 auto; padding: 0 24px; }

        /* ── SCROLL PROGRESS BAR ── */
        .scroll-progress {
          position: fixed; top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, var(--teal) 0%, var(--amber) 100%);
          box-shadow: 0 1px 8px rgba(62, 217, 196, 0.45);
          z-index: 100;
          transform-origin: left; will-change: transform; pointer-events: none;
        }

        /* ── BACK TO TOP ── */
        .back-to-top {
          position: fixed; bottom: 28px; right: 28px; z-index: 60;
          width: 40px; height: 40px; border-radius: 50%;
          background: var(--panel); border: 1px solid var(--line);
          color: var(--muted); font-size: 18px;
          cursor: pointer; opacity: 0; pointer-events: none;
          transition: opacity 0.3s, border-color 0.2s, color 0.2s, transform 0.2s;
          display: flex; align-items: center; justify-content: center;
        }
        .btt-visible { opacity: 1; pointer-events: auto; }
        .back-to-top:hover { border-color: var(--teal); color: var(--teal); transform: translateY(-2px); }

        /* ── NAV ── */
        .nav {
          position: sticky; top: 0; z-index: 50;
          backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
          background: rgba(11,15,20,0.82);
          border-bottom: 1px solid var(--line);
        }
        .nav-inner {
          display: flex; align-items: center; justify-content: space-between;
          padding: 16px 24px; max-width: 1100px; margin: 0 auto;
        }
        .brand {
          font-family: 'Space Grotesk', sans-serif; font-weight: 700;
          font-size: 18px; letter-spacing: 0.5px; color: var(--text); text-decoration: none;
        }
        .brand span { color: var(--teal); }
        .nav-links { display: flex; gap: 28px; }
        .nav-link {
          background: none; border: none; color: var(--muted);
          font-family: 'IBM Plex Mono', monospace; font-size: 13px;
          letter-spacing: 0.5px; cursor: pointer; text-transform: uppercase;
          transition: color 0.25s ease; padding: 6px 0;
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--teal);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .nav-link:hover { color: var(--text); }
        .nav-link-active { color: var(--teal) !important; }
        .nav-link-active::after { transform: scaleX(1); }

        .nav-toggle {
          display: none; background: none; border: none;
          color: var(--text); cursor: pointer; padding: 0;
        }

        @media (max-width: 760px) {
          .nav-links { display: none; }
          .nav-toggle { display: block; }
          .nav-links.mobile-open {
            display: flex; flex-direction: column; gap: 0;
            position: absolute; top: 100%; left: 0; right: 0;
            background: var(--panel); border-bottom: 1px solid var(--line);
          }
          .nav-links.mobile-open .nav-link {
            padding: 16px 24px; text-align: left; border-top: 1px solid var(--line);
          }
          .nav-links.mobile-open .nav-link::after { display: none; }
        }

        /* ── HERO ── */
        .hero { padding: 96px 0 40px; position: relative; overflow: hidden; }
        .hero-eyebrow {
          font-family: 'IBM Plex Mono', monospace; color: var(--teal);
          font-size: 13px; letter-spacing: 2px; text-transform: uppercase;
          margin-bottom: 18px; display: block;
        }
        .hero h1 {
          font-size: clamp(40px,7vw,72px); font-weight: 700;
          line-height: 1.05; margin: 0 0 18px;
        }
        .hero h1 .accent { color: var(--amber); }
        .hero-desc {
          color: var(--muted); font-size: 18px; max-width: 560px;
          line-height: 1.6; margin: 0;
        }
        .hero-tags {
          color: var(--teal); font-size: 15px; font-weight: 600;
          margin: 12px 0 36px; letter-spacing: 0.2px;
        }
        .hero-ctas { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 56px; }
        .hero-sig { opacity: 0.9; }

        /* ── BUTTONS ── */
        .btn-primary {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--teal); color: #08130F; font-weight: 600;
          padding: 12px 22px; border-radius: 4px; text-decoration: none;
          font-size: 14px; border: none; cursor: pointer;
          font-family: 'Inter', sans-serif;
          transition: transform 0.18s, box-shadow 0.18s;
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(62,217,196,0.25); }

        .btn-ghost {
          display: inline-flex; align-items: center; gap: 8px;
          border: 1px solid var(--line); color: var(--text); background: transparent;
          padding: 11px 20px; border-radius: 4px; text-decoration: none;
          font-size: 14px; transition: border-color 0.18s, color 0.18s;
        }
        .btn-ghost:hover { border-color: var(--teal); color: var(--teal); }

        .btn-card {
          display: inline-flex; align-items: center; gap: 7px;
          background: var(--panel-2); border: 1px solid var(--line);
          color: var(--text); padding: 10px 18px; border-radius: 4px;
          text-decoration: none; font-size: 13.5px; font-family: 'Inter', sans-serif;
          transition: border-color 0.2s, color 0.2s, background 0.2s; cursor: pointer;
        }
        .btn-card:hover {
          border-color: var(--teal); color: var(--teal);
          background: rgba(62,217,196,0.06);
        }

        /* ── SECTION ── */
        .section { padding: 88px 0; border-top: 1px solid var(--line); }
        .section-has-sticky { padding-top: 0; }
        .section-intro {
          color: var(--muted); font-size: 16px; max-width: 600px;
          line-height: 1.65; margin-bottom: 40px;
        }

        /* ── STICKY SECTION HEADER ── */
        .section-sticky {
          position: sticky; top: var(--nav-h, 57px); z-index: 40;
          backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
          background: rgba(11, 15, 20, 0.80);
          margin-bottom: 48px;
          border-bottom: 1px solid rgba(35, 43, 54, 0.5);
        }
        .sticky-content {
          display: flex;
          align-items: center;
          gap: 16px;
          padding-top: 16px;
          padding-bottom: 16px;
        }
        .sticky-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 4px 12px;
          border-radius: 100px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          font-weight: 500;
          color: var(--sticky-acc, var(--teal));
          box-shadow: inset 0 1px 1px rgba(255,255,255,0.05);
          position: relative;
        }
        .sticky-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--sticky-acc, var(--teal));
          box-shadow: 0 0 8px var(--sticky-acc, var(--teal));
          display: inline-block;
        }
        .sticky-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: var(--text);
          text-transform: uppercase;
          letter-spacing: 2px;
          margin: 0;
          background: linear-gradient(180deg, #FFFFFF 0%, #C4CDD5 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .sticky-bar {
          height: 2px;
          background: linear-gradient(90deg, var(--sticky-acc, var(--teal)) 0%, rgba(255, 255, 255, 0) 80%);
          width: 100%;
          opacity: 0.85;
          position: absolute;
          bottom: -1px;
          left: 0;
        }

        /* ── ABOUT ── */
        .about-text {
          color: var(--muted); font-size: 17px; line-height: 1.75; max-width: 640px;
        }
        .about-text strong { color: var(--text); font-weight: 600; }

        /* ── PROJECTS MASTER-DETAIL ── */
        .md-layout-container {
          min-height: 520px;
          transition: all 0.55s cubic-bezier(0.25, 1, 0.5, 1);
        }
        /* Ensure 2x2 grid cards have equal height */
        .grid-2x2 > * {
          display: flex;
          flex-direction: column;
        }
        .grid-2x2 > * > .md-mini {
          flex: 1;
          height: 100%;
        }
        .projects-grid {
          display: grid;
          gap: 18px;
          transition: all 0.55s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .grid-2x2 {
          grid-template-columns: 1fr 1fr;
        }
        .grid-split {
          grid-template-columns: 65fr 35fr;
          align-items: stretch;
        }
        .md-exp-panel {
          background: var(--panel); border: 2px solid var(--teal);
          border-radius: 6px; padding: 28px 32px;
          transition: border-color 0.4s ease;
          display: flex; flex-direction: column;
          min-height: 500px;
          animation: panelFadeIn 0.55s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }
        .md-exp-content-wrapper {
          transition: opacity 0.38s cubic-bezier(0.25, 1, 0.5, 1), transform 0.38s cubic-bezier(0.25, 1, 0.5, 1);
          display: flex;
          flex-direction: column;
          height: 100%;
          flex: 1;
          will-change: opacity, transform;
        }
        .md-exp-content-wrapper.fade-in {
          opacity: 1; transform: translateY(0);
        }
        .md-exp-content-wrapper.fade-out {
          opacity: 0; transform: translateY(10px);
        }
        @keyframes panelFadeIn {
          from { opacity: 0; transform: scale(0.97) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes mdFadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .md-exp-header {
          display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;
        }
        .md-exp-eyebrow {
          font-family: 'IBM Plex Mono', monospace; font-size: 11px;
          letter-spacing: 1.5px; text-transform: uppercase;
        }
        .md-exp-close {
          background: none; border: none; color: var(--muted); cursor: pointer; padding: 4px; transition: color 0.2s;
          display: flex; align-items: center; justify-content: center;
        }
        .md-exp-close:hover { color: var(--teal); }
        .md-exp-title { font-size: 26px; font-weight: 700; margin: 0 0 4px; }
        .md-exp-subtitle { color: var(--muted); font-size: 14px; margin: 0 0 18px; }
        
        .md-exp-content-split { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 24px; flex: 1; align-items: start; }
        @media (max-width: 900px) {
          .md-exp-content-split { grid-template-columns: 1fr; gap: 20px; }
        }
        .md-exp-content-single {
          flex: 1;
        }
        .md-exp-details {
          color: var(--muted); font-size: 14.5px; line-height: 1.7;
          margin: 0;
        }
        .md-tech-row-horizontal {
          margin-top: 18px;
          margin-bottom: 8px;
        }
        .side-col-label-inline {
          font-family: 'IBM Plex Mono', monospace; font-size: 11px;
          letter-spacing: 1px; text-transform: uppercase; color: var(--muted);
          margin-bottom: 10px;
        }
        .md-tech-chips-inline {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .side-col-label {
          font-family: 'IBM Plex Mono', monospace; font-size: 11px;
          letter-spacing: 1px; text-transform: uppercase; color: var(--muted);
          margin-bottom: 14px; border-bottom: 1px solid var(--line); padding-bottom: 6px;
        }
        .metrics-vertical-list { display: flex; flex-direction: column; gap: 10px; }
        .vertical-tech-box { background: var(--panel-2); border: 1px solid var(--line); border-radius: 6px; padding: 16px 20px; }
        .vertical-tech-list { display: flex; flex-direction: column; gap: 8px; }
        .vertical-tech-item { display: flex; align-items: center; gap: 10px; }
        .tech-dot { width: 6px; height: 6px; border-radius: 50%; }
        .tech-name { font-size: 13.5px; color: var(--text); }

        /* Metric cards */
        .metrics-row { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 18px; }
        .metric-card {
          background: var(--panel-2); border: 1px solid var(--line);
          border-radius: 6px; padding: 13px 17px; min-width: 88px;
          flex: 1;
        }
        .metric-value {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 19px; font-weight: 600;
        }
        .metric-label {
          font-size: 10.5px; text-transform: uppercase;
          letter-spacing: 1px; color: var(--muted); margin-top: 4px;
        }

        .md-tech-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
        
        .md-actions-bottom {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: auto;
          padding-top: 16px;
          border-top: 1px solid var(--line);
        }

        /* Mini cards stack */
        .md-stack { display: flex; flex-direction: column; gap: 12px; }
        .md-stack > button {
          animation: mdFadeIn 0.35s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }
        .md-mini {
          background: var(--panel); border: 1px solid var(--line);
          border-radius: 6px; padding: 16px 18px;
          cursor: pointer; text-align: left; color: var(--text);
          transition: border-color 0.2s, transform 0.2s, background 0.2s;
          display: flex; flex-direction: column; gap: 6px; width: 100%;
          box-sizing: border-box;
        }
        .md-mini:hover {
          border-color: var(--mini-acc, var(--teal));
          transform: translateY(-2px); background: var(--panel-2);
        }
        .md-mini-sidebar {
          flex: 1; min-height: 0;
        }
        .md-mini-sidebar:hover {
          transform: translateX(3px) translateY(0);
        }
        .md-mini-head { display: flex; justify-content: space-between; align-items: center; }
        .md-mini-eyebrow {
          font-family: 'IBM Plex Mono', monospace; font-size: 10px;
          letter-spacing: 1.5px; text-transform: uppercase;
        }
        .md-mini-arrow { color: var(--muted); font-size: 13px; transition: transform 0.2s; }
        .md-mini:hover .md-mini-arrow { transform: translateX(3px); }
        .md-mini-title { font-size: 15px; font-weight: 600; }
        .md-mini-subtitle { font-size: 12px; color: var(--muted); }
        .md-mini-summary { color: var(--muted); font-size: 12.5px; line-height: 1.45; }
        .md-mini-chips { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 4px; }
        .tech-chip-sm {
          font-family: 'IBM Plex Mono', monospace; font-size: 10px;
          color: var(--muted); border: 1px solid var(--line);
          padding: 3px 7px; border-radius: 3px;
        }

        /* Mobile project layout */
        .md-mobile { display: none; flex-direction: column; gap: 12px; }
        @media (max-width: 760px) {
          .md-layout-container { display: none; }
          .md-mobile { display: flex; }
        }

        .mob-card {
          background: var(--panel); border: 1px solid var(--line);
          border-radius: 6px; overflow: hidden; transition: border-color 0.2s;
        }
        .mob-card-open { border-color: var(--mob-acc, var(--teal)); }
        .mob-card-head {
          width: 100%; text-align: left; background: none; border: none;
          padding: 20px; cursor: pointer;
          display: flex; justify-content: space-between; align-items: flex-start;
          gap: 12px; color: inherit;
        }
        .mob-eyebrow {
          font-family: 'IBM Plex Mono', monospace; font-size: 10px;
          letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 6px;
        }
        .mob-title { font-size: 18px; font-weight: 600; margin-bottom: 4px; }
        .mob-summary { color: var(--muted); font-size: 13.5px; line-height: 1.5; }
        .mob-chevron {
          color: var(--muted); flex-shrink: 0; margin-top: 4px;
          transition: transform 0.3s, color 0.2s;
        }
        .mob-chevron-open { transform: rotate(180deg) !important; color: var(--mob-acc, var(--teal)); }
        .mob-body-wrap { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.38s ease; }
        .mob-card-open .mob-body-wrap { grid-template-rows: 1fr; }
        .mob-body { overflow: hidden; }
        .mob-body-inner { border-top: 1px solid var(--line); padding: 16px 20px 20px; }
        .mob-details { color: var(--muted); font-size: 14px; line-height: 1.7; margin: 0 0 14px; }
        .mob-split-content { width: 100%; }

        /* ── TECH CHIPS ── */
        .tech-chip {
          font-family: 'IBM Plex Mono', monospace; font-size: 11.5px;
          color: var(--muted); border: 1px solid var(--line);
          padding: 6px 12px; border-radius: 3px; display: inline-block;
          transition: border-color 0.18s, color 0.18s;
        }
        .tech-chip:hover { border-color: var(--teal); color: var(--teal); }

        /* ── JOURNEY TIMELINE ── */
        .journey-track { position: relative; padding-left: 44px; margin-top: 8px; }
        .journey-track::before {
          content: ''; position: absolute; left: 14px; top: 20px; bottom: 20px;
          width: 2px; background: var(--line);
        }
        .journey-item { position: relative; margin-bottom: 24px; }
        .journey-item:last-child { margin-bottom: 0; }
        .journey-dot {
          position: absolute; left: -36px; top: 22px;
          width: 14px; height: 14px; border-radius: 50%;
          background: var(--ink); border: 2px solid var(--teal); z-index: 1;
        }
        .journey-year-label {
          font-family: 'IBM Plex Mono', monospace; font-size: 11px;
          color: var(--amber); letter-spacing: 1px; text-transform: uppercase;
          margin-bottom: 7px;
        }
        .journey-card {
          background: var(--panel); border: 1px solid var(--line);
          border-radius: 6px; padding: 18px 22px;
          cursor: pointer; transition: border-color 0.2s; outline: none;
        }
        .journey-card:hover { border-color: var(--jacc, var(--teal)); }
        .journey-card-open { border-color: var(--jacc, var(--teal)) !important; }
        .journey-card:focus-visible { outline: 2px solid var(--teal); outline-offset: 2px; }
        .journey-card-head {
          display: flex; justify-content: space-between;
          align-items: flex-start; gap: 12px;
        }
        .journey-card-info { flex: 1; }
        .journey-type {
          font-family: 'IBM Plex Mono', monospace; font-size: 10px;
          letter-spacing: 1.5px; text-transform: uppercase;
          color: var(--jacc, var(--teal)); margin-bottom: 4px;
        }
        .journey-title { font-size: 17px; font-weight: 600; margin-bottom: 2px; }
        .journey-subtitle { color: var(--muted); font-size: 13.5px; margin-bottom: 4px; }
        .journey-period {
          font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--muted);
        }
        .journey-chevron {
          color: var(--muted); flex-shrink: 0; margin-top: 2px;
          transition: transform 0.3s ease, color 0.2s;
        }
        .journey-card-open .journey-chevron { color: var(--jacc, var(--teal)); }
        .journey-body-wrap {
          display: grid; grid-template-rows: 0fr;
          transition: grid-template-rows 0.35s ease;
        }
        .journey-card-open .journey-body-wrap { grid-template-rows: 1fr; }
        .journey-body { overflow: hidden; }
        .journey-detail-wrap {
          padding-top: 14px;
          border-top: 1px solid var(--line);
          margin-top: 14px;
        }
        .journey-detail {
          color: var(--muted); font-size: 14px; line-height: 1.7; margin: 0 0 14px;
        }
        .journey-cgpa-row {
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 16px;
        }
        .journey-cgpa-label {
          font-family: 'IBM Plex Mono', monospace; font-size: 11px;
          letter-spacing: 1px; text-transform: uppercase; color: var(--muted);
        }
        .journey-cgpa-value {
          font-family: 'IBM Plex Mono', monospace; font-size: 15px;
          font-weight: 600; color: var(--teal);
        }
        .journey-coursework { margin-bottom: 6px; }
        .journey-cw-label {
          font-family: 'IBM Plex Mono', monospace; font-size: 11px;
          letter-spacing: 1px; text-transform: uppercase; color: var(--muted);
          margin-bottom: 10px;
        }
        .journey-cw-chips { display: flex; flex-wrap: wrap; gap: 8px; }

        @media (max-width: 760px) {
          .journey-track { padding-left: 32px; }
          .journey-dot { left: -26px; width: 12px; height: 12px; top: 20px; }
          .journey-track::before { left: 10px; }
        }

        /* ── PUBLICATION ── */
        .pub-card {
          background: linear-gradient(135deg, var(--panel) 0%, var(--panel-2) 100%);
          border: 1px solid var(--line); border-radius: 6px; padding: 40px;
          display: grid; grid-template-columns: 1.3fr 1fr; gap: 40px; align-items: center;
        }
        @media (max-width: 760px) { .pub-card { grid-template-columns: 1fr; padding: 24px; gap: 24px; } }
        .pub-venue {
          font-family: 'IBM Plex Mono', monospace; font-size: 12px;
          letter-spacing: 1.5px; text-transform: uppercase; color: var(--amber);
        }
        .pub-title { font-size: 32px; font-weight: 700; margin: 10px 0 8px; }
        .pub-subtitle { color: var(--muted); font-size: 15px; line-height: 1.5; margin-bottom: 16px; }
        .pub-summary { color: var(--text); font-size: 15px; line-height: 1.65; margin-bottom: 24px; }
        .pub-details { color: var(--muted); font-size: 14px; line-height: 1.7; margin-bottom: 24px; }
        .pub-actions { display: flex; gap: 12px; flex-wrap: wrap; }

        .cos-viz { text-align: center; }
        .cos-label {
          font-family: 'IBM Plex Mono', monospace; font-size: 11px;
          color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 18px;
        }
        .cos-bars {
          display: flex; align-items: flex-end; justify-content: center;
          gap: 36px; height: 160px;
        }
        .cos-bar-col {
          display: flex; flex-direction: column; align-items: center;
          justify-content: flex-end; height: 100%;
        }
        .cos-bar { width: 44px; border-radius: 2px 2px 0 0; transition: height 1.4s cubic-bezier(.16,.8,.28,1); }
        .cos-val { font-family: 'IBM Plex Mono', monospace; font-size: 13px; margin-bottom: 8px; color: var(--text); }
        .cos-tag { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--muted); margin-top: 10px; }
        .cos-arrow { color: var(--muted); font-size: 22px; align-self: center; margin-bottom: 22px; }

        /* ── SKILLS ── */
        .skills-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 36px; }
        @media (max-width: 760px) { .skills-grid { grid-template-columns: 1fr; } }
        .skill-group-name {
          font-family: 'IBM Plex Mono', monospace; font-size: 12px;
          letter-spacing: 1.5px; text-transform: uppercase;
          color: var(--amber); margin-bottom: 14px;
        }
        .skill-chips { display: flex; flex-wrap: wrap; gap: 8px; }
        .skill-chip {
          font-size: 13.5px; color: var(--text); background: var(--panel);
          border: 1px solid var(--line); padding: 7px 14px; border-radius: 3px;
          transition: border-color 0.18s, color 0.18s;
        }
        .skill-chip:hover { border-color: var(--teal); color: var(--teal); }

        /* ── AWARDS ── */
        .awards-strip {
          display: grid; grid-template-columns: repeat(3,1fr);
          gap: 18px; align-items: stretch;
        }
        @media (max-width: 760px) { .awards-strip { grid-template-columns: 1fr; } }
        .award-card {
          border: 1px solid var(--line); background: var(--panel);
          border-radius: 6px; padding: 22px;
          display: flex; flex-direction: column; gap: 14px;
          height: 100%; transition: border-color 0.2s, transform 0.2s;
        }
        .award-card:hover { border-color: var(--amber); transform: translateY(-2px); }
        .award-card-top { display: flex; gap: 14px; align-items: flex-start; }
        .award-icon { color: var(--amber); flex-shrink: 0; margin-top: 2px; }
        .award-title { font-size: 14.5px; font-weight: 600; margin: 0 0 4px; }
        .award-org { color: var(--muted); font-size: 13px; margin: 0; }
        .award-cert-btn {
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--panel-2); border: 1px solid var(--line); color: var(--muted);
          width: 32px; height: 32px; border-radius: 50%;
          cursor: pointer; transition: border-color 0.2s, color 0.2s, background 0.2s;
          flex-shrink: 0; margin-left: 12px;
          text-decoration: none;
        }
        .award-cert-btn:hover { border-color: var(--amber); color: var(--amber); background: rgba(242, 169, 59, 0.08); }

        /* ── CONTACT ── */
        .contact-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 14px; }
        @media (max-width: 760px) { .contact-grid { grid-template-columns: 1fr; } }
        .contact-item {
          display: flex; align-items: center; gap: 14px;
          border: 1px solid var(--line); background: var(--panel);
          padding: 20px; border-radius: 6px; text-decoration: none;
          color: var(--text); transition: border-color 0.18s, transform 0.18s;
          cursor: pointer; width: 100%; text-align: left;
        }
        .contact-item:hover { border-color: var(--teal); transform: translateY(-1px); }
        .contact-icon { color: var(--teal); flex-shrink: 0; }
        .contact-label {
          font-size: 11px; text-transform: uppercase; letter-spacing: 1px;
          color: var(--muted); font-family: 'IBM Plex Mono', monospace;
        }
        .contact-value { font-size: 14.5px; margin-top: 2px; }
        .copy-btn { margin-left: auto; background: none; border: none; color: var(--muted); cursor: pointer; flex-shrink: 0; }
        .copy-btn:hover { color: var(--teal); }
        .copy-btn-copied { color: var(--teal) !important; }

        /* ── FOOTER ── */
        .site-footer {
          border-top: 1px solid var(--line); padding: 40px 0;
          text-align: center;
        }
        .footer-by {
          color: var(--muted); font-size: 12px;
          font-family: 'IBM Plex Mono', monospace; margin: 0 0 6px; letter-spacing: 0.5px;
        }
        .footer-name {
          color: var(--text); font-size: 16px; font-weight: 600;
          font-family: 'Space Grotesk', sans-serif; margin: 0 0 8px;
        }
        .footer-year {
          color: var(--muted); font-size: 12px;
          font-family: 'IBM Plex Mono', monospace; margin: 0;
        }
      `}</style>

      {/* ── SCROLL PROGRESS ── */}
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      {/* ── BACK TO TOP ── */}
      <button
        className={`back-to-top ${scrolled ? "btt-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        ↑
      </button>

      {/* ── NAV ── */}
      <nav className="nav" role="navigation" aria-label="Main navigation">
        <div className="nav-inner">
          <a
            href="#"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Balaji<span>.</span>
          </a>
          <div className={`nav-links ${menuOpen ? "mobile-open" : ""}`}>
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                className={`nav-link ${activeSection === l.id ? "nav-link-active" : ""}`}
                onClick={() => scrollTo(l.id)}
              >
                {l.label}
              </button>
            ))}
          </div>
          <button
            className="nav-toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <header className="hero" role="banner">
        <div className="wrap">
          <Reveal>
            <span className="hero-eyebrow">AI & Machine Learning Engineer</span>
            <h1>
              Balaji Ganesh
              <br />
              <span className="accent">Tammireddy</span>
            </h1>
            <p className="hero-desc">
              I build intelligent software that solves meaningful problems through thoughtful engineering and artificial intelligence.
            </p>
            <p className="hero-tags">
              Machine Learning | Generative AI | Natural Language Processing | Reinforcement Learning
            </p>
            <div className="hero-ctas">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                View Resume
              </a>
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="hero-sig">
              <SignatureLine />
            </div>
          </Reveal>
        </div>
      </header>

      {/* ── ABOUT ── */}
      <section className="section section-has-sticky" id="about" aria-labelledby="about-heading">
        <StickyHeader num="01 //" title="About" accent="var(--teal)" />
        <div className="wrap">
          <Reveal>
            <p className="about-text">
              I'm a Computer Science (AI &amp; ML) graduate who likes taking projects past
              the notebook stage—
              <strong>{" "}refining them into applications that others can explore and use.</strong>{" "}
              My work spans AI, machine learning, and software development, with projects
              in reinforcement learning, speech AI, and full-stack web development.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section
        className="section section-has-sticky"
        id="projects"
        aria-labelledby="projects-heading"
      >
        <StickyHeader num="02 //" title="Projects" accent="var(--teal)" />
        <div className="wrap">
          <ProjectMasterDetail projects={PROJECTS} />
        </div>
      </section>

      {/* ── JOURNEY ── */}
      <section
        className="section section-has-sticky"
        id="journey"
        aria-labelledby="journey-heading"
      >
        <StickyHeader num="03 //" title="Journey" accent="var(--amber)" />
        <div className="wrap">
          <div className="journey-track" role="list">
            {JOURNEY.map((node, i) => (
              <JourneyNode
                key={node.id}
                node={node}
                index={i}
                isOpen={expandedJourneyId === node.id}
                onToggle={() => setExpandedJourneyId(expandedJourneyId === node.id ? null : node.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── PUBLICATION ── */}
      <section
        className="section section-has-sticky"
        id="publication"
        aria-labelledby="pub-heading"
      >
        <StickyHeader num="04 //" title="Publication" accent="var(--amber)" />
        <div className="wrap">
          <Reveal delay={100}>
            <div className="pub-card">
              <div>
                <span className="pub-venue">{PUBLICATION.venue}</span>
                <h3 className="pub-title">{PUBLICATION.title}</h3>
                <p className="pub-subtitle">{PUBLICATION.subtitle}</p>
                <p className="pub-summary" style={{ fontStyle: "italic", color: "var(--muted)" }}>{PUBLICATION.tagline}</p>
                <p className="pub-details">{PUBLICATION.details}</p>
                <div className="pub-actions">
                  <a
                    href={PUBLICATION.doi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <ExternalLink size={16} /> View DOI
                  </a>
                  <a
                    href={PUBLICATION.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    <Github size={16} /> View Code
                  </a>
                </div>
              </div>
              <CosineViz before={PUBLICATION.before} after={PUBLICATION.after} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section
        className="section section-has-sticky"
        id="skills"
        aria-labelledby="skills-heading"
      >
        <StickyHeader num="05 //" title="Skills" accent="var(--teal)" />
        <div className="wrap">
          <div className="skills-grid">
            {SKILLS.map((g, i) => (
              <Reveal key={g.group} delay={i * 60}>
                <div>
                  <div className="skill-group-name">{g.group}</div>
                  <div className="skill-chips">
                    {g.items.map((s) => (
                      <span className="skill-chip" key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── AWARDS ── */}
      <section
        className="section section-has-sticky"
        id="awards"
        aria-labelledby="awards-heading"
      >
        <StickyHeader num="06 //" title="Awards" accent="var(--amber)" />
        <div className="wrap">
          <div className="awards-strip">
            {AWARDS.map((a, i) => (
              <Reveal key={a.title} delay={i * 60}>
                <div className="award-card">
                  <div className="award-card-top" style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                      <Award className="award-icon" size={20} aria-hidden="true" />
                      <div>
                        <p className="award-title">{a.title}</p>
                        <p className="award-org">{a.org}</p>
                      </div>
                    </div>
                    {a.cert && (
                      <a
                        href={a.cert}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="award-cert-btn"
                        onClick={(e) => e.stopPropagation()}
                        title="View Certificate"
                        aria-label={`View Certificate for ${a.title}`}
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section
        className="section section-has-sticky"
        id="contact"
        aria-labelledby="contact-heading"
      >
        <StickyHeader num="07 //" title="Contact" accent="var(--teal)" />
        <div className="wrap">
          <Reveal delay={100}>
            <div className="contact-grid">
              <button
                className="contact-item"
                onClick={() => copyToClipboard(CONTACT.email, "email")}
                aria-label="Copy email address"
              >
                <Mail className="contact-icon" size={20} aria-hidden="true" />
                <div>
                  <div className="contact-label">Email</div>
                  <div className="contact-value">{CONTACT.email}</div>
                </div>
                <span className={`copy-btn ${copiedField === "email" ? "copy-btn-copied" : ""}`} aria-hidden="true">
                  {copiedField === "email" ? <Check size={16} /> : <Copy size={16} />}
                </span>
              </button>
              <button
                className="contact-item"
                onClick={() => copyToClipboard(CONTACT.phone, "phone")}
                aria-label="Copy phone number"
              >
                <Phone className="contact-icon" size={20} aria-hidden="true" />
                <div>
                  <div className="contact-label">Phone</div>
                  <div className="contact-value">{CONTACT.phone}</div>
                </div>
                <span className={`copy-btn ${copiedField === "phone" ? "copy-btn-copied" : ""}`} aria-hidden="true">
                  {copiedField === "phone" ? <Check size={16} /> : <Copy size={16} />}
                </span>
              </button>
              <button
                className="contact-item"
                onClick={() => copyToClipboard(CONTACT.github, "github")}
                aria-label="Copy GitHub URL"
              >
                <Github className="contact-icon" size={20} aria-hidden="true" />
                <div>
                  <div className="contact-label">GitHub</div>
                  <div className="contact-value">github.com/balaji-tammireddy</div>
                </div>
                <span className={`copy-btn ${copiedField === "github" ? "copy-btn-copied" : ""}`} aria-hidden="true">
                  {copiedField === "github" ? <Check size={16} /> : <Copy size={16} />}
                </span>
              </button>
              <button
                className="contact-item"
                onClick={() => copyToClipboard(CONTACT.linkedin, "linkedin")}
                aria-label="Copy LinkedIn URL"
              >
                <Linkedin className="contact-icon" size={20} aria-hidden="true" />
                <div>
                  <div className="contact-label">LinkedIn</div>
                  <div className="contact-value">in/balaji-ganesh-tammireddy</div>
                </div>
                <span className={`copy-btn ${copiedField === "linkedin" ? "copy-btn-copied" : ""}`} aria-hidden="true">
                  {copiedField === "linkedin" ? <Check size={16} /> : <Copy size={16} />}
                </span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="site-footer" role="contentinfo">
        <p className="footer-by">Designed &amp; Developed by</p>
        <p className="footer-name">Balaji Ganesh Tammireddy</p>
        <p className="footer-year">© 2026</p>
      </footer>
    </div>
  );
}
