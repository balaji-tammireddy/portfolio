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
      { label: "Max Drawdown", value: "-18.23% → -3.47%" },
    ],
    details:
      "Developed a multi-asset Deep Q-Network trading agent for cryptocurrency portfolio management across BTC, ETH, ADA, and MATIC. Built a multi-page Streamlit dashboard to visualize training progress, portfolio performance, and trading metrics.",
    github: "https://github.com/balaji-tammireddy/DeepStack",
  },
  {
    id: "papertrail",
    category: "Generative AI & Agentic Systems",
    accentVar: "var(--teal)",
    title: "PaperTrail",
    subtitle: "Citation-Grounded Research Assistant",
    summary:
      "A multi-agent research assistant that reads papers structurally instead of chunking them, so every answer cites a real section.",
    tech: ["Python", "LangChain", "LangGraph", "Streamlit", "PageIndex"],
    metrics: [],
    details:
      "Built a multi-agent research assistant with three core tools — Ask, Discover, and Synthesize — using LangGraph orchestrator-worker pipelines to coordinate document analysis across multiple papers. Implemented vectorless retrieval that parses PDFs into structured section trees instead of embedding-based chunks, letting the LLM search section IDs directly for citation-grounded, hallucination-free answers. Added an LLM-powered arXiv discovery agent with relevance filtering and a bounded retry mechanism, plus an automated literature-review generator that exports a structured, multi-section review to PDF. Designed with a Bring-Your-Own-Key architecture — no documents or API keys are stored server-side.",
    github:
      "https://github.com/balaji-tammireddy/Research-Assistant-Intelligent-System",
    live: "https://papertrails.streamlit.app/",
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
    metrics: [
      { label: "R² Score", value: "0.943" },
    ],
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
    metrics: [
      { label: "API Latency", value: "-40%" },
    ],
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

const EXPERIENCE = [
  {
    id: "movate",
    category: "Data Science",
    accentVar: "var(--teal)",
    title: "Movate Technologies",
    subtitle: "Data Science Intern",
    period: "Jun 2024 – Sep 2024",
    duration: "4 months",
    summary:
      "Built an end-to-end NLP pipeline for sentiment-based movie rating prediction with web scraping, TF-IDF features, and a Linear Regression model.",
    tech: ["Python", "Scikit-learn", "NLP", "TF-IDF", "Selenium", "BeautifulSoup"],
    metrics: [
      { label: "R² Score", value: "0.898" },
    ],
    details:
      "During my internship at Movate Technologies, I developed an end-to-end NLP pipeline for sentiment-based movie rating prediction. The project involved automating data collection through web scraping, preprocessing large volumes of text, engineering features with TF-IDF, and training a Linear Regression model that achieved an R² score of 0.898.",
    logo: "/logos/movate.png",
    blackBg: true,
  },
  {
    id: "tensorgo",
    category: "Full-Stack Web Development",
    accentVar: "var(--teal)",
    title: "TensorGo",
    subtitle: "Full-Stack Developer Intern",
    period: "Dec 2025 – Mar 2026",
    duration: "3 months",
    summary:
      "Contributed to a role-based HR Management System using the MERN stack with employee management, RBAC, and timesheet/bugsheet modules.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "MERN"],
    metrics: [],
    details:
      "Contributed to the development of a role-based HR Management System using the MERN stack. Implemented employee management, role-based access control, and timesheet and bugsheet modules, then deployed the application on a Virtual Machine with a custom production domain.",
    logo: "/logos/tensorgo.png",
    blackBg: true,
  },
];

const EDUCATION = {
  id: "vitap",
  title: "VIT-AP University",
  degree: "B.Tech Computer Science — AI & ML",
  period: "2022 – 2026",
  cgpa: 8.36,
  cgpaMax: 10,
  coursework: VIT_COURSEWORK,
  logo: "/logos/vitap.png",
  blackBg: false,
  accentVar: "var(--amber)",
};

// Lightweight horizontal journey milestones — no detail, just reference
const HORIZONTAL_JOURNEY = [
  {
    id: "vit-start",
    year: "2022",
    label: "Started B.Tech at VIT-AP",
    icon: "🎓",
    accentVar: "var(--teal)",
    side: "top",
  },
  {
    id: "movate-j",
    year: "Jun 2024",
    label: "Movate Technologies Intern",
    icon: "💼",
    accentVar: "var(--teal)",
    side: "bottom",
  },
  {
    id: "tensorgo-j",
    year: "Dec 2025",
    label: "TensorGo Intern",
    icon: "💼",
    accentVar: "var(--teal)",
    side: "top",
  },
  {
    id: "vocalis-j",
    year: "2026",
    label: "VOCALIS Published",
    icon: "📄",
    accentVar: "var(--amber)",
    side: "bottom",
  },
  {
    id: "graduation-j",
    year: "2026",
    label: "Graduated VIT-AP",
    icon: "🏆",
    accentVar: "var(--amber)",
    side: "top",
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
  { id: "about",       label: "About" },
  { id: "experience",  label: "Experience" },
  { id: "projects",    label: "Projects" },
  { id: "education",   label: "Education" },
  { id: "journey",     label: "Journey" },
  { id: "publication", label: "Publication" },
  { id: "skills",      label: "Skills" },
  { id: "awards",      label: "Awards" },
  { id: "contact",     label: "Contact" },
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
   LOGO BADGE
   - Renders logo with optional white-bg badge for dark logos
   - Falls back to monogram badge if logo fails or is null
───────────────────────────────────────────────────────────── */

function LogoBadge({ logo, blackBg, accentVar, monogram, size = "md" }) {
  const [failed, setFailed] = useState(false);

  const dim = size === "sm" ? 28 : size === "xl" ? 72 : size === "lg" ? 48 : 36;
  const fontSize = size === "sm" ? 11 : size === "xl" ? 26 : size === "lg" ? 18 : 14;

  if (!logo || failed) {
    // Monogram fallback
    return (
      <div
        className="logo-monogram"
        style={{
          width: dim,
          height: dim,
          fontSize: fontSize,
          background: accentVar,
          color: "#0B0F14",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700,
          flexShrink: 0,
        }}
        aria-hidden="true"
      >
        {monogram || "?"}
      </div>
    );
  }

  const imgEl = (
    <img
      src={logo}
      alt=""
      aria-hidden="true"
      onError={() => setFailed(true)}
      style={{
        width: dim,
        height: dim,
        objectFit: "contain",
        display: "block",
      }}
    />
  );

  if (blackBg) {
    return (
      <div
        className="logo-badge-bg"
        style={{
          width: dim + 10,
          height: dim + 10,
          background: "#FFFFFF",
          borderRadius: 6,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          padding: 5,
        }}
        aria-hidden="true"
      >
        {imgEl}
      </div>
    );
  }

  return (
    <div
      style={{ width: dim, height: dim, flexShrink: 0 }}
      aria-hidden="true"
    >
      {imgEl}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   CGPA GAUGE  (radial SVG arc)
───────────────────────────────────────────────────────────── */

function CgpaGauge({ value, max = 10, accentVar = "var(--amber)" }) {
  const [ref, visible] = useReveal();
  const r = 52;
  const cx = 68;
  const cy = 68;
  const circumference = 2 * Math.PI * r;
  const ratio = value / max;
  // Only draw 270° of arc (leaving a 90° gap at the bottom)
  const arcLength = circumference * 0.75;
  const filled = visible ? arcLength * ratio : 0;
  // Rotate so gap is at the bottom (start at 135°)
  const rotation = 135;

  return (
    <div className="cgpa-gauge-wrap" ref={ref}>
      <svg
        width="136"
        height="136"
        viewBox="0 0 136 136"
        className="cgpa-gauge-svg"
        aria-hidden="true"
      >
        {/* Track */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="var(--line)"
          strokeWidth="8"
          strokeDasharray={`${arcLength} ${circumference}`}
          strokeDashoffset={0}
          strokeLinecap="round"
          transform={`rotate(${rotation} ${cx} ${cy})`}
        />
        {/* Fill */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={accentVar}
          strokeWidth="8"
          strokeDasharray={`${filled} ${circumference}`}
          strokeDashoffset={0}
          strokeLinecap="round"
          transform={`rotate(${rotation} ${cx} ${cy})`}
          style={{
            transition: "stroke-dasharray 1.4s cubic-bezier(.16,.8,.28,1)",
            filter: `drop-shadow(0 0 6px ${accentVar})`,
          }}
        />
        {/* Center text */}
        <text
          x={cx}
          y={cy - 6}
          textAnchor="middle"
          fill="var(--text)"
          fontFamily="'IBM Plex Mono', monospace"
          fontWeight="600"
          fontSize="20"
        >
          {value}
        </text>
        <text
          x={cx}
          y={cy + 14}
          textAnchor="middle"
          fill="var(--muted)"
          fontFamily="'IBM Plex Mono', monospace"
          fontSize="11"
        >
          / {max}
        </text>
        <text
          x={cx}
          y={cy + 30}
          textAnchor="middle"
          fill="var(--muted)"
          fontFamily="'IBM Plex Mono', monospace"
          fontSize="9"
          letterSpacing="1"
        >
          CGPA
        </text>
      </svg>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   METRIC CARD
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

/* ─────────────────────────────────────────────────────────────
   EXPANDED CARD  (generalized — no hardcoded project id check)
───────────────────────────────────────────────────────────── */

function ExpandedCard({ item, onMinimize, fadeState, showPeriod = false }) {
  const hasMetrics = item.metrics && item.metrics.length > 0;

  return (
    <div className={`md-exp-content-wrapper fade-${fadeState}`}>
      <div className="md-exp-header">
        <div className="md-exp-eyebrow" style={{ color: item.accentVar }}>
          {item.category}
        </div>
        <div className="md-exp-header-right">
          {/* Logo top-right in expanded view */}
          <LogoBadge
            logo={item.logo}
            blackBg={item.blackBg}
            accentVar={item.accentVar}
            monogram={item.title ? item.title[0] : "?"}
            size="lg"
          />
          <button
            className="md-exp-close"
            onClick={onMinimize}
            aria-label="Back to grid"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <h3 className="md-exp-title">{item.title}</h3>
      <p className="md-exp-subtitle">{item.subtitle}</p>

      {/* Period + duration for experience items */}
      {showPeriod && item.period && (
        <div className="md-exp-period-row">
          <span className="md-exp-period">{item.period}</span>
          {item.duration && (
            <span className="duration-chip">{item.duration}</span>
          )}
        </div>
      )}

      {hasMetrics ? (
        <div className="md-exp-content-split">
          <div className="md-exp-details-col">
            <p className="md-exp-details">{item.details}</p>

            <div className="md-tech-row-horizontal">
              <div className="side-col-label-inline">Tech Stack:</div>
              <div className="md-tech-chips-inline">
                {item.tech.map((t) => (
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
                {item.metrics.map((m) => (
                  <MetricCard
                    key={m.label}
                    label={m.label}
                    value={m.value}
                    accent={item.accentVar}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="md-exp-content-single">
          <p className="md-exp-details">{item.details}</p>

          <div className="md-tech-row-horizontal">
            <div className="side-col-label-inline">Tech Stack:</div>
            <div className="md-tech-chips-inline">
              {item.tech.map((t) => (
                <span className="tech-chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div className="md-actions-bottom">
        {item.github && (
          <a
            href={item.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-card"
          >
            <Github size={15} /> View Code
          </a>
        )}
        {item.live && (
          <a
            href={item.live}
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

/* ─────────────────────────────────────────────────────────────
   MINI CARD  (collapsed card — generalized)
───────────────────────────────────────────────────────────── */

function MiniCard({ item, onClick, isSidebar, showPeriod = false }) {
  return (
    <button
      className={`md-mini ${isSidebar ? "md-mini-sidebar" : ""}`}
      onClick={onClick}
      style={{ "--mini-acc": item.accentVar }}
      aria-label={`Expand ${item.title}`}
    >
      <div className="md-mini-head">
        <span
          className="md-mini-eyebrow"
          style={{ color: item.accentVar }}
        >
          {item.category}
        </span>
        <div className="md-mini-head-right">
          {/* Logo center-right on collapsed card */}
          {item.logo !== undefined && (
            <LogoBadge
              logo={item.logo}
              blackBg={item.blackBg}
              accentVar={item.accentVar}
              monogram={item.title ? item.title[0] : "?"}
              size="sm"
            />
          )}
          <span className="md-mini-arrow">→</span>
        </div>
      </div>
      <div className="md-mini-title">{item.title}</div>
      <div className="md-mini-summary">{item.summary}</div>

      {!isSidebar && item.subtitle && (
        <div className="md-mini-subtitle">{item.subtitle}</div>
      )}

      {/* Period + duration chip for experience items */}
      {showPeriod && item.period && (
        <div className="md-mini-period-row">
          <span className="md-mini-period">{item.period}</span>
          {item.duration && (
            <span className="duration-chip duration-chip-sm">{item.duration}</span>
          )}
        </div>
      )}

      <div className="md-mini-chips">
        {item.tech.slice(0, isSidebar ? 3 : 5).map((t) => (
          <span className="tech-chip-sm" key={t}>
            {t}
          </span>
        ))}
      </div>
    </button>
  );
}

/* ─────────────────────────────────────────────────────────────
   MASTER DETAIL
   layoutMode:
     "sidebar"   — expanded left 65%, siblings stacked right 35% (Projects)
     "row-below" — expanded full width top, siblings share row below (Experience)
───────────────────────────────────────────────────────────── */

function MasterDetail({ items, layoutMode = "sidebar", showPeriod = false }) {
  const [expandedId, setExpandedId] = useState(null);
  const [activeItem, setActiveItem] = useState(null);
  const [fadeState, setFadeState] = useState("in");

  useEffect(() => {
    if (expandedId) {
      const next = items.find((p) => p.id === expandedId);
      if (!activeItem) {
        setActiveItem(next);
        setFadeState("in");
      } else {
        setFadeState("out");
        const timer = setTimeout(() => {
          setActiveItem(next);
          setFadeState("in");
        }, 320);
        return () => clearTimeout(timer);
      }
    } else {
      setFadeState("out");
      const timer = setTimeout(() => {
        setActiveItem(null);
      }, 320);
      return () => clearTimeout(timer);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expandedId]);

  const handleMinimize = (e) => {
    e.stopPropagation();
    setExpandedId(null);
  };

  const handleExpand = (id) => {
    setExpandedId(id);
  };

  const minis = items.filter((p) => p.id !== expandedId);

  const isRowBelow = layoutMode === "row-below";

  // ── DESKTOP LAYOUT ──────────────────────────────────────────

  const desktopLayout = isRowBelow ? (
    <div className={`md-row-below-layout ${expandedId ? "has-expanded" : "all-collapsed"}`}>
      <div
        className="md-exp-panel-wrapper"
        style={{
          maxHeight: expandedId ? "1000px" : "0px",
          opacity: expandedId ? 1 : 0,
          marginBottom: expandedId ? "18px" : "0px",
          transition: "max-height 0.6s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.45s cubic-bezier(0.25, 1, 0.5, 1), margin-bottom 0.45s cubic-bezier(0.25, 1, 0.5, 1)",
          overflow: "hidden"
        }}
      >
        <div
          className="md-exp-panel"
          style={{ borderColor: activeItem?.accentVar || "var(--teal)" }}
        >
          {activeItem && (
            <ExpandedCard
              item={activeItem}
              onMinimize={handleMinimize}
              fadeState={fadeState}
              showPeriod={showPeriod}
            />
          )}
        </div>
      </div>
      <div
        className={`md-row-below-siblings ${minis.length === 0 ? "md-row-below-empty" : ""}`}
        style={{
          "--sibling-count": minis.length || 1
        }}
      >
        {minis.map((p) => (
          <MiniCard
            key={p.id}
            item={p}
            onClick={() => handleExpand(p.id)}
            isSidebar={false}
            showPeriod={showPeriod}
          />
        ))}
      </div>
    </div>
  ) : !expandedId ? (
    // Grid view: 2-column grid
    <div className="projects-grid grid-2x2">
      {items.map((p, i) => (
        <Reveal key={p.id} delay={i * 50}>
          <MiniCard
            item={p}
            onClick={() => handleExpand(p.id)}
            isSidebar={false}
            showPeriod={showPeriod}
          />
        </Reveal>
      ))}
    </div>
  ) : layoutMode === "sidebar" ? (
    // SIDEBAR mode: expanded left, narrow stack right (Projects)
    <div className="projects-grid grid-split">
      <div
        className="md-exp-panel"
        style={{ borderColor: activeItem?.accentVar || "var(--teal)" }}
      >
        {activeItem && (
          <ExpandedCard
            item={activeItem}
            onMinimize={handleMinimize}
            fadeState={fadeState}
            showPeriod={showPeriod}
          />
        )}
      </div>
      <div className="md-stack">
        {minis.map((p) => (
          <MiniCard
            key={p.id}
            item={p}
            onClick={() => handleExpand(p.id)}
            isSidebar={true}
            showPeriod={showPeriod}
          />
        ))}
      </div>
    </div>
  ) : null;

  return (
    <>
      {/* Desktop */}
      <div className={`md-layout-container ${expandedId ? "is-split" : "is-grid-2x2"}`}>
        {desktopLayout}
      </div>

      {/* Mobile stacked accordions */}
      <div className="md-mobile">
        {items.map((p, i) => (
          <MobileAccordionCard
            key={p.id}
            item={p}
            defaultOpen={i === 0}
            showPeriod={showPeriod}
          />
        ))}
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────
   MOBILE ACCORDION CARD  (generalized for Projects + Experience)
───────────────────────────────────────────────────────────── */

function MobileAccordionCard({ item, defaultOpen, showPeriod = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const hasMetrics = item.metrics && item.metrics.length > 0;

  return (
    <div
      className={`mob-card ${open ? "mob-card-open" : ""}`}
      style={{ "--mob-acc": item.accentVar }}
    >
      <button
        className="mob-card-head"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <div className="mob-card-head-info">
          <div className="mob-eyebrow" style={{ color: item.accentVar }}>
            {item.category}
          </div>
          <div className="mob-title">{item.title}</div>
          <div className="mob-summary">{item.summary}</div>
          {showPeriod && item.period && (
            <div className="mob-period-row">
              <span className="mob-period">{item.period}</span>
              {item.duration && (
                <span className="duration-chip duration-chip-sm">{item.duration}</span>
              )}
            </div>
          )}
        </div>
        <div className="mob-card-head-aside">
          {item.logo !== undefined && (
            <LogoBadge
              logo={item.logo}
              blackBg={item.blackBg}
              accentVar={item.accentVar}
              monogram={item.title ? item.title[0] : "?"}
              size="sm"
            />
          )}
          <ChevronDown
            className={`mob-chevron ${open ? "mob-chevron-open" : ""}`}
            size={18}
          />
        </div>
      </button>
      <div className="mob-body-wrap">
        <div className="mob-body">
          <div className="mob-body-inner">
            <p className="mob-details">{item.details}</p>

            <div className="mob-split-content">
              {/* Generalized metrics: any item with non-empty metrics array */}
              {hasMetrics && (
                <div className="metrics-row" style={{ marginBottom: 16 }}>
                  {item.metrics.map((m) => (
                    <MetricCard
                      key={m.label}
                      label={m.label}
                      value={m.value}
                      accent={item.accentVar}
                    />
                  ))}
                </div>
              )}

              <div className="md-tech-row-horizontal" style={{ marginBottom: 20 }}>
                <div className="side-col-label-inline">Tech Stack:</div>
                <div className="md-tech-chips-inline">
                  {item.tech.map((t) => (
                    <span className="tech-chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="md-actions-bottom" style={{ marginTop: 12 }}>
              {item.github && (
                <a
                  href={item.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-card"
                >
                  <Github size={15} /> View Code
                </a>
              )}
              {item.live && (
                <a
                  href={item.live}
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
   EDUCATION CARD  (static — no expand/collapse)
───────────────────────────────────────────────────────────── */

function EducationCard({ edu }) {
  return (
    <div className="edu-card">
      <div className="edu-card-text">
        <div className="edu-eyebrow">Education</div>
        <h3 className="edu-title">{edu.title}</h3>
        <p className="edu-degree">{edu.degree}</p>
        <div className="edu-period-row">
          <span className="edu-period">{edu.period}</span>
        </div>
      </div>
      
      <div className="edu-card-logo-center">
        <LogoBadge
          logo={edu.logo}
          blackBg={edu.blackBg}
          accentVar={edu.accentVar}
          monogram={edu.title ? edu.title[0] : "V"}
          size="xl"
        />
      </div>

      <div className="edu-card-gauge">
        <CgpaGauge value={edu.cgpa} max={edu.cgpaMax} accentVar={edu.accentVar} />
      </div>

      <div className="edu-coursework-bottom">
        <div className="edu-cw-label">Relevant Coursework</div>
        <div className="edu-cw-chips">
          {edu.coursework.map((c) => (
            <span className="tech-chip" key={c}>{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   JOURNEY STRIP  (alternating vertical timeline)
───────────────────────────────────────────────────────────── */

function JourneyStrip({ milestones }) {
  return (
    <div className="jstrip-outer" role="list" aria-label="Career journey milestones">
      <div className="jstrip-track">
        {/* Central vertical spine */}
        <div className="jstrip-spine" aria-hidden="true" />
        {milestones.map((m, i) => (
          <div
            key={m.id}
            className={`jstrip-item jstrip-item-${m.side}`}
            role="listitem"
            style={{ animationDelay: `${i * 120}ms` }}
          >
            <div className={`jstrip-content jstrip-content-${m.side}`}>
              <div className="jstrip-year" style={{ color: m.accentVar }}>
                {m.year}
              </div>
              <div className="jstrip-label">{m.label}</div>
            </div>
            <div
              className="jstrip-node"
              style={{ borderColor: m.accentVar, boxShadow: `0 0 14px ${m.accentVar}55` }}
            >
              <span className="jstrip-icon">{m.icon}</span>
            </div>
            <div className={`jstrip-connector jstrip-connector-${m.side}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   STICKY HEADER  (aria-labelledby fix: real visible h2)
───────────────────────────────────────────────────────────── */

function StickyHeader({ num, title, accent, headingId }) {
  const cleanNum = num.replace(/\s*\/\/\s*/g, "");
  return (
    <div className="section-sticky" style={{ "--sticky-acc": accent }}>
      <div className="wrap sticky-content">
        <div className="sticky-badge" aria-hidden="true">
          <span className="sticky-dot" />
          <span className="sticky-num">{cleanNum}</span>
        </div>
        <h2 id={headingId} className="sticky-title">
          {title}
        </h2>
      </div>
      <div className="sticky-bar" aria-hidden="true" />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   MAIN PORTFOLIO
───────────────────────────────────────────────────────────── */

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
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
        .nav-links { display: flex; gap: 22px; }
        .nav-link {
          background: none; border: none; color: var(--muted);
          font-family: 'IBM Plex Mono', monospace; font-size: 12px;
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
            z-index: 49;
          }
          .nav-links.mobile-open .nav-link {
            padding: 14px 24px; text-align: left; border-top: 1px solid var(--line);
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

        @media (max-width: 760px) {
          .hero { padding: 64px 0 32px; }
          .hero-tags { font-size: 13px; }
        }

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
        }
        .sticky-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--sticky-acc, var(--teal));
          box-shadow: 0 0 8px var(--sticky-acc, var(--teal));
          display: inline-block;
        }
        .sticky-num { font-family: 'IBM Plex Mono', monospace; font-size: 11px; }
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

        /* ── PROJECTS / EXPERIENCE MASTER-DETAIL ── */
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
        /* SIDEBAR mode (Projects): 65/35 split */
        .grid-split {
          grid-template-columns: 65fr 35fr;
          align-items: stretch;
        }
        /* ROW-BELOW mode (Experience): expanded full-width, siblings below */
        .md-row-below-layout {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .md-row-below-siblings {
          display: grid;
          gap: 18px;
          grid-template-columns: repeat(var(--sibling-count, 1), 1fr);
          transition: grid-template-columns 0.5s cubic-bezier(0.25, 1, 0.5, 1), max-height 0.55s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.4s ease, gap 0.4s ease;
          overflow: hidden;
          max-height: 2000px;
          opacity: 1;
        }
        .md-row-below-empty {
          max-height: 0;
          opacity: 0;
          gap: 0;
          pointer-events: none;
        }
        .md-exp-panel {
          background: var(--panel); border: 2px solid var(--teal);
          border-radius: 6px; padding: 28px 32px;
          border-color: var(--teal);
          display: flex; flex-direction: column;
          min-height: 500px;
          overflow: hidden;
          /* Smooth expansion */
          max-height: 0;
          opacity: 0;
          padding-top: 0;
          padding-bottom: 0;
          transition:
            max-height 0.6s cubic-bezier(0.25, 1, 0.5, 1),
            opacity 0.45s cubic-bezier(0.25, 1, 0.5, 1),
            border-color 0.4s ease,
            padding 0.4s ease;
        }
        /* When an item is expanded */
        .is-split .md-exp-panel {
          max-height: 2000px;
          opacity: 1;
          padding: 28px 32px;
        }
        .md-row-below-layout .md-exp-panel {
          max-height: 2000px;
          opacity: 1;
          padding: 28px 32px;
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
          display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px;
        }
        .md-exp-header-right {
          display: flex; align-items: center; gap: 10px; flex-shrink: 0;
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
        .md-exp-subtitle { color: var(--muted); font-size: 14px; margin: 0 0 8px; }

        .md-exp-period-row {
          display: flex; align-items: center; gap: 8px; margin-bottom: 14px;
        }
        .md-exp-period {
          font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--muted);
        }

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

        .md-actions-bottom {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: auto;
          padding-top: 16px;
          border-top: 1px solid var(--line);
        }

        /* Mini cards stack (sidebar) */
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
        .md-mini-head {
          display: flex; justify-content: space-between; align-items: center;
        }
        .md-mini-head-right {
          display: flex; align-items: center; gap: 8px;
        }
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
        .md-mini-period-row {
          display: flex; align-items: center; gap: 6px; margin-top: 2px;
        }
        .md-mini-period {
          font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; color: var(--muted);
        }

        /* Duration chip */
        .duration-chip {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10.5px; color: var(--teal);
          border: 1px solid rgba(62, 217, 196, 0.35);
          background: rgba(62, 217, 196, 0.06);
          padding: 2px 8px; border-radius: 100px;
          letter-spacing: 0.3px;
        }
        .duration-chip-sm { font-size: 9.5px; padding: 1px 6px; }

        /* Mobile project/experience layout */
        .md-mobile { display: none; flex-direction: column; gap: 12px; }
        @media (max-width: 760px) {
          .md-layout-container { display: none; }
          .md-mobile { display: flex; }
          .grid-2x2 { grid-template-columns: 1fr; }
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
        .mob-card-head-info { flex: 1; min-width: 0; }
        .mob-card-head-aside {
          display: flex; align-items: center; gap: 8px; flex-shrink: 0; margin-top: 2px;
        }
        .mob-eyebrow {
          font-family: 'IBM Plex Mono', monospace; font-size: 10px;
          letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 6px;
        }
        .mob-title { font-size: 18px; font-weight: 600; margin-bottom: 4px; }
        .mob-summary { color: var(--muted); font-size: 13.5px; line-height: 1.5; }
        .mob-period-row {
          display: flex; align-items: center; gap: 6px; margin-top: 6px;
        }
        .mob-period {
          font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; color: var(--muted);
        }
        .mob-chevron {
          color: var(--muted); flex-shrink: 0;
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

        /* ── EDUCATION CARD ── */
        .edu-card {
          background: linear-gradient(135deg, var(--panel) 0%, var(--panel-2) 100%);
          border: 1px solid var(--line); border-radius: 6px;
          padding: 36px 40px;
          display: grid;
          grid-template-columns: 1fr auto auto;
          gap: 40px;
          align-items: center;
        }
        @media (max-width: 760px) {
          .edu-card {
            grid-template-columns: 1fr;
            padding: 24px;
            gap: 24px;
          }
          .edu-card-logo-center {
            justify-content: center;
            margin: 12px 0;
          }
          .edu-card-gauge { display: flex; justify-content: center; }
          .edu-coursework-bottom {
            margin-top: 0;
          }
        }
        .edu-card-text { flex: 1; }
        .edu-card-logo-center {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 0 10px;
        }
        .edu-eyebrow {
          font-family: 'IBM Plex Mono', monospace; font-size: 10px;
          letter-spacing: 1.5px; text-transform: uppercase; color: var(--amber);
          margin-bottom: 8px;
        }
        .edu-title { font-size: 26px; font-weight: 700; margin: 0 0 6px; }
        .edu-degree { color: var(--muted); font-size: 15px; margin: 0 0 10px; }
        .edu-period-row { display: flex; align-items: center; gap: 10px; margin-bottom: 6px; }
        .edu-period {
          font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--muted);
        }
        .edu-coursework-bottom { grid-column: 1 / -1; margin-top: 12px; }
        .edu-cw-label {
          font-family: 'IBM Plex Mono', monospace; font-size: 11px;
          letter-spacing: 1px; text-transform: uppercase; color: var(--muted);
          margin-bottom: 12px;
        }
        .edu-cw-chips { display: flex; flex-wrap: wrap; gap: 8px; }
        .edu-card-gauge { display: flex; flex-direction: column; align-items: center; gap: 4px; }

        /* CGPA gauge */
        .cgpa-gauge-wrap { display: flex; justify-content: center; }
        .cgpa-gauge-svg { display: block; }

        /* ── JOURNEY STRIP (alternating vertical timeline) ── */
        .jstrip-outer {
          padding: 20px 0 40px;
          position: relative;
        }
        .jstrip-track {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 0;
          max-width: 700px;
          margin: 0 auto;
        }
        /* Central vertical spine */
        .jstrip-spine {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 2px;
          background: linear-gradient(180deg, var(--teal) 0%, var(--line) 50%, var(--amber) 100%);
          z-index: 0;
        }
        .jstrip-item {
          position: relative;
          display: flex;
          align-items: center;
          z-index: 1;
          margin-bottom: 48px;
          animation: jstripFadeIn 0.6s cubic-bezier(0.25,1,0.5,1) both;
        }
        .jstrip-item:last-child { margin-bottom: 0; }
        /* Top side: content right, node left of center */
        .jstrip-item-top {
          flex-direction: row;
          justify-content: flex-end;
          padding-right: calc(50% + 36px);
        }
        /* Bottom side: node right of center, content left */
        .jstrip-item-bottom {
          flex-direction: row-reverse;
          justify-content: flex-end;
          padding-left: calc(50% + 36px);
        }
        .jstrip-content {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 4px;
          max-width: 220px;
        }
        .jstrip-content-bottom {
          align-items: flex-start;
        }
        .jstrip-node {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: var(--panel-2);
          border: 2px solid var(--teal);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          z-index: 2;
          cursor: default;
        }
        .jstrip-item:hover .jstrip-node {
          transform: translateX(-50%) scale(1.15);
        }
        .jstrip-icon {
          font-size: 22px;
          line-height: 1;
        }
        .jstrip-connector {
          position: absolute;
          top: 50%;
          height: 2px;
          width: calc(50% - 26px);
          background: linear-gradient(90deg, var(--line), transparent);
          transform: translateY(-50%);
          z-index: 1;
        }
        .jstrip-connector-top {
          right: calc(50% + 26px);
          background: linear-gradient(to left, var(--line) 0%, transparent 100%);
        }
        .jstrip-connector-bottom {
          left: calc(50% + 26px);
          background: linear-gradient(to right, var(--line) 0%, transparent 100%);
        }
        .jstrip-year {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          font-weight: 700;
        }
        .jstrip-label {
          font-size: 13.5px;
          color: var(--muted);
          line-height: 1.4;
          font-weight: 500;
        }
        @keyframes jstripFadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 600px) {
          .jstrip-spine { left: 28px; }
          .jstrip-item-top, .jstrip-item-bottom {
            flex-direction: row;
            padding-right: 0;
            padding-left: 72px;
          }
          .jstrip-content, .jstrip-content-bottom {
            align-items: flex-start;
            max-width: 100%;
          }
          .jstrip-node { left: 28px; }
          .jstrip-connector-top, .jstrip-connector-bottom {
            display: none;
          }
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

        /* ── RESPONSIVE: tablet ── */
        @media (max-width: 900px) {
          .edu-card { padding: 28px; gap: 24px; }
          .pub-card { gap: 28px; padding: 28px; }
        }

        /* ── RESPONSIVE: mobile small ── */
        @media (max-width: 480px) {
          .wrap { padding: 0 16px; }
          .hero h1 { font-size: clamp(32px, 9vw, 48px); }
          .hero-desc { font-size: 15px; }
          .hero-ctas { gap: 10px; }
          .btn-primary, .btn-ghost { padding: 10px 16px; font-size: 13px; }
          .md-exp-title { font-size: 20px; }
          .pub-title { font-size: 24px; }
          .awards-strip { grid-template-columns: 1fr; }
          .contact-grid { grid-template-columns: 1fr; }
          .jstrip-item { width: 130px; }
          .metric-value { font-size: 16px; }
          .mob-title { font-size: 16px; }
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
            <span className="hero-eyebrow">AI &amp; Machine Learning Engineer</span>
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

      {/* ── 01 // ABOUT ── */}
      <section className="section section-has-sticky" id="about" aria-labelledby="about-heading">
        <StickyHeader num="01 //" title="About" accent="var(--teal)" headingId="about-heading" />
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

      {/* ── 02 // EXPERIENCE ── */}
      <section
        className="section section-has-sticky"
        id="experience"
        aria-labelledby="experience-heading"
      >
        <StickyHeader num="02 //" title="Experience" accent="var(--teal)" headingId="experience-heading" />
        <div className="wrap">
          <MasterDetail items={EXPERIENCE} layoutMode="row-below" showPeriod={true} />
        </div>
      </section>

      {/* ── 03 // PROJECTS ── */}
      <section
        className="section section-has-sticky"
        id="projects"
        aria-labelledby="projects-heading"
      >
        <StickyHeader num="03 //" title="Projects" accent="var(--teal)" headingId="projects-heading" />
        <div className="wrap">
          <MasterDetail items={PROJECTS} layoutMode="sidebar" showPeriod={false} />
        </div>
      </section>

      {/* ── 04 // EDUCATION ── */}
      <section
        className="section section-has-sticky"
        id="education"
        aria-labelledby="education-heading"
      >
        <StickyHeader num="04 //" title="Education" accent="var(--amber)" headingId="education-heading" />
        <div className="wrap">
          <Reveal>
            <EducationCard edu={EDUCATION} />
          </Reveal>
        </div>
      </section>

      {/* ── 05 // JOURNEY (lightweight horizontal strip) ── */}
      <section
        className="section section-has-sticky"
        id="journey"
        aria-labelledby="journey-heading"
      >
        <StickyHeader num="05 //" title="Journey" accent="var(--amber)" headingId="journey-heading" />
        <div className="wrap">
          <Reveal>
            <JourneyStrip milestones={HORIZONTAL_JOURNEY} />
          </Reveal>
        </div>
      </section>

      {/* ── 06 // PUBLICATION ── */}
      <section
        className="section section-has-sticky"
        id="publication"
        aria-labelledby="publication-heading"
      >
        <StickyHeader num="06 //" title="Publication" accent="var(--amber)" headingId="publication-heading" />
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

      {/* ── 07 // SKILLS ── */}
      <section
        className="section section-has-sticky"
        id="skills"
        aria-labelledby="skills-heading"
      >
        <StickyHeader num="07 //" title="Skills" accent="var(--teal)" headingId="skills-heading" />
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

      {/* ── 08 // AWARDS ── */}
      <section
        className="section section-has-sticky"
        id="awards"
        aria-labelledby="awards-heading"
      >
        <StickyHeader num="08 //" title="Awards" accent="var(--amber)" headingId="awards-heading" />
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

      {/* ── 09 // CONTACT ── */}
      <section
        className="section section-has-sticky"
        id="contact"
        aria-labelledby="contact-heading"
      >
        <StickyHeader num="09 //" title="Contact" accent="var(--teal)" headingId="contact-heading" />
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