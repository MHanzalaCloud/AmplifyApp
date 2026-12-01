import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Mail,
  Sun,
  Moon,
  Menu,
  X,
  Printer,
  Copy,
  Check,
  ExternalLink,
  ChevronRight,
  FileText,
  Shield,
  Server,
  Code2,
  Layers,
  GraduationCap,
  Award,
  Briefcase,
  ArrowUpRight,
  Send
} from 'lucide-react';

/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION OBJECT (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * HOW TO UPDATE YOUR WEBSITE IN THE FUTURE:
 * 1. Edit any text, link, project, skill, or credential directly inside
 *    `PORTFOLIO_DATA` below. You do not need to modify the React UI code.
 * 2. Commit and push your changes to your GitHub repository (`git push`).
 * 3. AWS Amplify automatically detects the push and rebuilds your live site.
 * ============================================================================
 */
const PORTFOLIO_DATA = {
  // 1. CORE IDENTITY & CONTACT LINKS
  profile: {
    monogram: "MRH",
    fullName: "Muhammad Rizwan Hanzala",
    headline: "Cloud Infrastructure & Security Engineer | AWS Solutions Architect Track",
    subheadline:
      "Final-year Computer Science student (BSCS) specializing in AWS cloud architecture, Linux server administration, automated CI/CD pipelines, and AI privacy systems.",
    location: "Sargodha, Punjab, Pakistan",
    availabilityStatus: "Open to Cloud Engineering, DevOps & Solutions Architecture Roles",
    // Replace the placeholder handles below with your exact links before publishing
    email: "hanzala@example.com",
    githubUrl: "https://github.com/",
    linkedinUrl: "https://linkedin.com/in/"
  },

  // 2. EXECUTIVE SUMMARY (ABOUT SECTION)
  about: {
    sectionTitle: "Executive Summary",
    paragraphs: [
      "I am a 7th-semester Bachelor of Science in Computer Science (BSCS) undergraduate at the University of Sargodha (Reg. No. S046, CGPA 3.00/4.00, Class of 2027), focusing on cloud infrastructure engineering, Linux systems administration, and security-first software architecture.",
      "My practical engineering work spans deploying multi-tenant FastAPI and Flask workloads on Ubuntu 24.04 LTS instances in AWS EC2 behind Nginx and systemd, configuring passwordless GitHub Actions CI/CD pipelines using OpenID Connect (OIDC) IAM federation, and leading Final Year Project SADG-2026-01 (Sovereign Data Gateway) to protect sensitive multilingual PII prior to cloud LLM inference."
    ],
    keyFacts: [
      { label: "Academic Standing", value: "BSCS • 7th Semester (Class of 2027)" },
      { label: "Institution", value: "University of Sargodha (Reg. No. S046)" },
      { label: "Certification Track", value: "AWS Solutions Architect – Associate (SAA-C03)" },
      { label: "Current Capstone", value: "Team Lead — Sovereign Data Gateway (SADG-2026-01)" }
    ]
  },

  // 3. TECHNICAL COMPETENCIES (4-COLUMN STRUCTURED MATRIX)
  competencies: [
    {
      category: "Cloud & Infrastructure",
      icon: Server,
      items: [
        "AWS (EC2, VPC, IAM, S3, ECS, EKS, Amplify)",
        "AWS Well-Architected Framework",
        "Linux (Ubuntu 24.04 LTS)",
        "Nginx Reverse Proxy",
        "systemd Service Management",
        "UFW Firewall Hardening"
      ]
    },
    {
      category: "DevOps & Security",
      icon: Shield,
      items: [
        "GitHub Actions CI/CD",
        "OpenID Connect (OIDC) IAM Federation",
        "Docker Containerization",
        "Infrastructure as Code (IaC)",
        "PII Tokenization & Data Governance"
      ]
    },
    {
      category: "Backend & Languages",
      icon: Code2,
      items: [
        "Python 3.14",
        "FastAPI",
        "Flask",
        "C++ (MPI Parallel Computing)",
        "SQLite & MongoDB",
        "REST API Design"
      ]
    },
    {
      category: "Architecture & Frontend",
      icon: Layers,
      items: [
        "C4 Modeling",
        "Architecture Decision Records (ADRs)",
        "React",
        "JavaScript (ES6+)",
        "HTML5 & Tailwind CSS",
        "OWL / RDF & SPARQL"
      ]
    }
  ],

  // 4. SELECTED ENGINEERING PROJECTS
  projects: [
    {
      id: "SADG-2026-01",
      title: "Sovereign Data Gateway (SADG-2026-01)",
      role: "Team Lead & Security Architect",
      period: "Sep 2026 – Present",
      category: "AI Security & Privacy",
      problem:
        "Organizations and individuals adopting external cloud Large Language Models risk exposing sensitive Personally Identifiable Information (PII) across English, Urdu, and Roman Urdu prompts.",
      architecture:
        "Local-first privacy interception gateway that detects sensitive multilingual entities via hybrid NLP and regex pipelines, substitutes deterministic tokens backed by a local encrypted vault, and re-identifies model responses locally without leaking raw PII to external APIs.",
      stack: ["Python", "FastAPI", "NLP / Regex Pipelines", "Local Tokenization Vault", "C4 Modeling", "ADRs"],
      briefNotes: [
        "Designed system boundaries using C4 Context/Container diagrams and documented trade-offs via Architecture Decision Records (ADRs).",
        "Supports multilingual entity recognition covering English, Urdu script, and Roman Urdu transliterations.",
        "Ensures zero raw PII egress to third-party LLM providers while maintaining conversational coherence upon local re-identification."
      ]
    },
    {
      id: "TAG-OPS-2026",
      title: "TAG — Multi-Tenant Freight & Yard Operations System",
      role: "Full-Stack & Cloud Deployment Engineer",
      period: "2026",
      category: "Cloud & Full-Stack",
      problem:
        "Logistics operators require isolated multi-tenant tracking for container fleets, yard capacity, and precision financial ledgers without rounding discrepancies or manual document generation.",
      architecture:
        "Multi-tenant web platform implementing role-based access control (RBAC), exact Decimal-based VAT accounting, and automated PDF/Excel reporting, hosted on Ubuntu 24.04 LTS (AWS EC2) behind Nginx and systemd.",
      stack: ["FastAPI", "Uvicorn", "SQLite", "Ubuntu 24.04 LTS", "Nginx", "systemd", "AWS EC2"],
      briefNotes: [
        "Enforced strict Decimal arithmetic across all freight billing and VAT calculations to prevent floating-point drift.",
        "Configured Uvicorn workers under systemd with automatic restart policies and Nginx reverse-proxy routing on AWS EC2.",
        "Built automated generation of audit-ready PDF invoices and Excel operational manifests."
      ]
    },
    {
      id: "FINEXPERT-2026",
      title: "FinExpert AI — Domain Decision Support Engine",
      role: "Developer & Cloud Engineer",
      period: "May 2026",
      category: "Applied ML & Cloud",
      problem:
        "Users seeking structured business and finance guidance need deterministic, domain-grounded retrieval rather than unverified generative responses.",
      architecture:
        "Python expert system utilizing a TF-IDF Vector Space Model with Cosine Similarity to match financial queries against a curated domain knowledge base, served via Flask on an Ubuntu AWS EC2 instance.",
      stack: ["Python", "Flask", "scikit-learn", "NumPy", "TF-IDF / Cosine Similarity", "AWS EC2"],
      briefNotes: [
        "Engineered text preprocessing and TF-IDF vectorization pipelines in scikit-learn and NumPy for low-latency similarity scoring.",
        "Packaged and deployed the Flask inference service onto an Ubuntu server in AWS EC2."
      ]
    },
    {
      id: "LINUX-OIDC-2026",
      title: "Hardened Linux & OIDC CI/CD Infrastructure",
      role: "Cloud & DevOps Implementation",
      period: "2026",
      category: "Cloud & DevOps",
      problem:
        "Storing long-lived static AWS IAM access keys in CI/CD secrets creates credential leakage risks, while unmanaged application processes degrade production reliability.",
      architecture:
        "Production-hardened Ubuntu server architecture running dedicated non-root service accounts, systemd daemons, Nginx reverse proxy, and UFW firewall rules, paired with passwordless GitHub Actions deployments authenticated via OpenID Connect (OIDC).",
      stack: ["Ubuntu Linux", "AWS IAM OIDC", "GitHub Actions", "Nginx", "systemd", "UFW"],
      briefNotes: [
        "Eliminated static AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY secrets by configuring AWS IAM OIDC identity federation for GitHub Actions.",
        "Restricted network ingress using UFW firewall policies and isolated runtime privileges to non-root service users."
      ]
    },
    {
      id: "WEBBOT-EXT-2026",
      title: "Browser Workflow Automation Extension (Web Bot)",
      role: "Software Developer",
      period: "May 2026",
      category: "Automation",
      problem:
        "Repetitive web portal data entry and multi-step date-selection workflows consume significant manual effort and introduce input errors.",
      architecture:
        "Manifest-driven Chromium browser extension modularized across background service workers, popup controls, and DOM content scripts to automate structured form population and date-picker interactions.",
      stack: ["JavaScript (ES6+)", "Browser Extension API", "manifest.json", "HTML5", "CSS3"],
      briefNotes: [
        "Separated UI state management (`popup.js`), lifecycle orchestration (`background.js`), and DOM event dispatching (`content.js`).",
        "Handled dynamic form inputs and calendar widget selection reliably across page reloads."
      ]
    },
    {
      id: "ONTOLOGY-2026",
      title: "University Sports Gala Semantic Ontology",
      role: "Knowledge Engineering",
      period: "May – Jun 2026",
      category: "Semantic Web",
      problem:
        "Complex multi-event university tournament schedules, teams, venues, and eligibility rules require formal machine-readable semantics for automated consistency checking.",
      architecture:
        "Formal OWL/RDF domain ontology engineered in Protégé following the NeOn Methodology, accompanied by an Ontology Requirements Specification Document (ORSD) and a SPARQL competency query suite.",
      stack: ["OWL / RDF", "Protégé", "SPARQL", "NeOn Methodology", "ORSD"],
      briefNotes: [
        "Authored formal Ontology Requirements Specification Document (ORSD) defining scope, intended uses, and competency questions.",
        "Validated class hierarchies, object/data properties, and logical axioms using SPARQL queries."
      ]
    }
  ],

  // 5. EDUCATION, CERTIFICATIONS & EXPERIENCE
  education: [
    {
      degree: "Bachelor of Science in Computer Science (BSCS)",
      institution: "University of Sargodha",
      period: "2023 – 2027 (7th Semester)",
      details: "Reg. No. S046 • Current CGPA: 3.00 / 4.00 • Class of 2027"
    },
    {
      degree: "FSc Pre-Engineering",
      institution: "Federal Government (FG) College, FBISE",
      period: "Completed",
      details: "Higher Secondary School Certificate (Mathematics, Physics, Chemistry)"
    }
  ],

  certifications: [
    {
      title: "AWS Certified Solutions Architect – Associate (SAA-C03)",
      issuer: "Amazon Web Services (AWS)",
      period: "Candidate in Preparation",
      status: "In Progress"
    },
    {
      title: "PSEB IT Bootcamp: Cloud Infrastructure",
      issuer: "Tech Destination Pakistan / Ministry of IT & Telecom (MoITT)",
      period: "Completed Oct 2026",
      status: "Completed"
    },
    {
      title: "Cisco Networking Certification",
      issuer: "Cisco",
      period: "Completed",
      status: "Completed"
    }
  ],

  experience: [
    {
      role: "Team Lead — Sovereign Data Gateway (SADG-2026-01)",
      organization: "University of Sargodha",
      period: "Sep 2026 – Present",
      summary:
        "Leading system architecture, C4/ADR documentation, and local PII tokenization pipeline engineering for a multilingual privacy gateway protecting prompts sent to external cloud LLMs."
    },
    {
      role: "Academic Instructor",
      organization: "Local Academic Academy • Sargodha, Punjab, Pakistan",
      period: "Prior Instructional Role",
      summary:
        "Delivered structured instruction in foundational computer science and analytical subjects, mentoring students in problem-solving and core technical concepts."
    }
  ]
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Default to crisp, high-contrast Light mode for a classic executive resume feel
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeBriefProject, setActiveBriefProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Mailto inquiry composer state (100% static-host compatible for AWS Amplify)
  const [inquiry, setInquiry] = useState({
    senderName: "",
    subject: "",
    body: ""
  });

  // Close drawer on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveBriefProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Architecture & Projects", href: "#projects" },
    { label: "Credentials", href: "#credentials" },
    { label: "Contact", href: "#contact" }
  ];

  const categories = ["All", ...Array.from(new Set(PORTFOLIO_DATA.projects.map((p) => p.category)))];

  const visibleProjects =
    selectedCategory === "All"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === selectedCategory);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback if clipboard permissions are restricted
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const handleMailtoSubmit = (e) => {
    e.preventDefault();
    const subjectText =
      inquiry.subject.trim() ||
      `Portfolio Inquiry from ${inquiry.senderName.trim() || "Prospective Employer"}`;
    const bodyLines = [
      inquiry.senderName.trim() ? `From: ${inquiry.senderName.trim()}` : "",
      "",
      inquiry.body.trim()
    ]
      .filter((line, idx, arr) => !(line === "" && idx === 0 && arr[1] === ""))
      .join("\n");

    const mailtoHref = `mailto:${encodeURIComponent(
      PORTFOLIO_DATA.profile.email
    )}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoHref;
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-200 antialiased ${
        darkMode
          ? "bg-[#0B1120] text-slate-100 selection:bg-teal-500/30 selection:text-teal-200"
          : "bg-[#FAFAFA] text-slate-900 selection:bg-teal-700/15 selection:text-teal-900"
      }`}
    >
      {/* Print-Friendly Stylesheet so recruiters can cleanly Save as PDF */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body, html { background: #ffffff !important; color: #0f172a !important; }
          section { padding-top: 1.5rem !important; padding-bottom: 1.5rem !important; break-inside: avoid; }
          article { break-inside: avoid; box-shadow: none !important; border: 1px solid #cbd5e1 !important; }
        }
      `}</style>

      {/* ====================================================================
          TOP NAVIGATION BAR
      ==================================================================== */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors no-print ${
          darkMode
            ? "bg-[#0B1120]/90 border-slate-800/90"
            : "bg-[#FAFAFA]/90 border-slate-200/90"
        }`}
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Monogram & Name */}
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, "#top")}
            className="flex items-center gap-3 focus:outline-none group"
          >
            <span
              className={`inline-flex items-center justify-center w-8 h-8 rounded text-xs font-bold tracking-wider border transition-colors ${
                darkMode
                  ? "bg-slate-900 border-slate-700 text-teal-400 group-hover:border-teal-500/60"
                  : "bg-slate-900 border-slate-900 text-white group-hover:bg-teal-900"
              }`}
            >
              {PORTFOLIO_DATA.profile.monogram}
            </span>
            <span className="font-semibold text-sm sm:text-base tracking-tight">
              M. Rizwan Hanzala
            </span>
          </a>

          {/* Desktop Anchor Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-sm font-medium transition-colors ${
                  darkMode
                    ? "text-slate-400 hover:text-slate-100"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Actions: Print Resume + Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                darkMode
                  ? "bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800"
                  : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Printer className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              Download / Print Resume
            </button>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className={`p-2 rounded-md border transition-colors ${
                darkMode
                  ? "bg-slate-900 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800"
                  : "bg-white border-slate-300 text-slate-700 hover:text-slate-950 hover:bg-slate-100"
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className={`md:hidden p-2 rounded-md border transition-colors ${
                darkMode
                  ? "bg-slate-900 border-slate-700 text-slate-300"
                  : "bg-white border-slate-300 text-slate-700"
              }`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden border-t px-5 py-4 space-y-2 ${
              darkMode
                ? "bg-[#0B1120] border-slate-800"
                : "bg-[#FAFAFA] border-slate-200"
            }`}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`block py-2 text-sm font-medium ${
                  darkMode ? "text-slate-300 hover:text-white" : "text-slate-700 hover:text-slate-950"
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.print();
                }}
                className={`w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-md text-xs font-medium border ${
                  darkMode
                    ? "bg-slate-900 border-slate-700 text-slate-200"
                    : "bg-white border-slate-300 text-slate-800"
                }`}
              >
                <Printer className="w-3.5 h-3.5" />
                Download / Print Resume
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* ====================================================================
            HERO / EXECUTIVE HEADER SECTION
        ==================================================================== */}
        <section className="pt-14 pb-14 sm:pt-20 sm:pb-16 border-b border-slate-200 dark:border-slate-800/80">
          {/* Availability Indicator */}
          <div className="mb-6">
            <span
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${
                darkMode
                  ? "bg-slate-900/90 border-slate-800 text-teal-400"
                  : "bg-white border-slate-200 text-teal-800"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-teal-600 dark:bg-teal-400" />
              {PORTFOLIO_DATA.profile.availabilityStatus}
            </span>
          </div>

          {/* Full Name & Headline */}
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.15] mb-3">
            {PORTFOLIO_DATA.profile.fullName}
          </h1>

          <p
            className={`text-lg sm:text-xl font-medium mb-5 ${
              darkMode ? "text-teal-400" : "text-teal-800"
            }`}
          >
            {PORTFOLIO_DATA.profile.headline}
          </p>

          <p
            className={`text-base sm:text-lg leading-relaxed max-w-3xl mb-8 ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            {PORTFOLIO_DATA.profile.subheadline}
          </p>

          {/* Metadata & Direct Links Bar */}
          <div className="flex flex-wrap items-center gap-y-3 gap-x-6 text-sm">
            <span
              className={`inline-flex items-center gap-1.5 ${
                darkMode ? "text-slate-300" : "text-slate-700"
              }`}
            >
              <MapPin className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
              {PORTFOLIO_DATA.profile.location}
            </span>

            <a
              href={PORTFOLIO_DATA.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline ${
                darkMode ? "text-slate-300 hover:text-white" : "text-slate-700 hover:text-slate-950"
              }`}
            >
              GitHub
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={PORTFOLIO_DATA.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline ${
                darkMode ? "text-slate-300 hover:text-white" : "text-slate-700 hover:text-slate-950"
              }`}
            >
              LinkedIn
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className={`inline-flex items-center gap-1.5 font-medium ${
                darkMode ? "text-teal-400 hover:text-teal-300" : "text-teal-800 hover:text-teal-950"
              }`}
            >
              <Mail className="w-4 h-4" />
              {PORTFOLIO_DATA.profile.email}
            </a>
          </div>
        </section>

        {/* ====================================================================
            EXECUTIVE SUMMARY & TECHNICAL COMPETENCIES MATRIX
        ==================================================================== */}
        <section
          id="about"
          className="py-14 sm:py-16 border-b border-slate-200 dark:border-slate-800/80"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-4">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-teal-800 dark:text-teal-400 mb-2">
                Profile
              </h2>
              <h3 className="text-2xl font-bold tracking-tight">
                {PORTFOLIO_DATA.about.sectionTitle}
              </h3>
            </div>

            <div className="lg:col-span-8 space-y-5">
              {PORTFOLIO_DATA.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`text-base leading-relaxed ${
                    darkMode ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  {paragraph}
                </p>
              ))}

              {/* Verified Key Facts Grid */}
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 mt-4 border-t ${
                  darkMode ? "border-slate-800" : "border-slate-200"
                }`}
              >
                {PORTFOLIO_DATA.about.keyFacts.map((fact) => (
                  <div key={fact.label}>
                    <div
                      className={`text-xs uppercase tracking-wider font-medium ${
                        darkMode ? "text-slate-500" : "text-slate-500"
                      }`}
                    >
                      {fact.label}
                    </div>
                    <div
                      className={`text-sm font-semibold mt-0.5 ${
                        darkMode ? "text-slate-200" : "text-slate-900"
                      }`}
                    >
                      {fact.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4-Column Technical Competencies Matrix */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-teal-800 dark:text-teal-400 mb-5">
              Technical Competencies
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PORTFOLIO_DATA.competencies.map((group) => {
                const Icon = group.icon;
                return (
                  <div
                    key={group.category}
                    className={`p-5 rounded-lg border ${
                      darkMode
                        ? "bg-slate-900/50 border-slate-800"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-3.5 pb-2.5 border-b border-slate-200 dark:border-slate-800">
                      <Icon className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                      <h4 className="text-sm font-semibold tracking-tight">{group.category}</h4>
                    </div>
                    <ul className="space-y-2">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className={`text-xs sm:text-sm leading-snug ${
                            darkMode ? "text-slate-300" : "text-slate-700"
                          }`}
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
            ARCHITECTURE & SELECTED ENGINEERING PROJECTS
        ==================================================================== */}
        <section
          id="projects"
          className="py-14 sm:py-16 border-b border-slate-200 dark:border-slate-800/80"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-teal-800 dark:text-teal-400 mb-2">
                Systems & Implementations
              </h2>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Architecture & Selected Projects
              </h3>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 no-print">
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 rounded text-xs font-medium border transition-colors ${
                      active
                        ? darkMode
                          ? "bg-teal-950/70 border-teal-700 text-teal-300"
                          : "bg-slate-900 border-slate-900 text-white"
                        : darkMode
                        ? "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200"
                        : "bg-white border-slate-200 text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Project Cards Stack */}
          <div className="space-y-6">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className={`p-6 sm:p-7 rounded-lg border transition-colors ${
                  darkMode
                    ? "bg-slate-900/40 border-slate-800 hover:border-slate-700"
                    : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1">
                      <span
                        className={`text-[11px] font-mono uppercase px-2 py-0.5 rounded border ${
                          darkMode
                            ? "bg-slate-950 border-slate-800 text-teal-400"
                            : "bg-slate-50 border-slate-200 text-teal-800"
                        }`}
                      >
                        {project.category}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          darkMode ? "text-slate-400" : "text-slate-600"
                        }`}
                      >
                        {project.role}
                      </span>
                    </div>
                    <h4 className="text-lg sm:text-xl font-bold tracking-tight">
                      {project.title}
                    </h4>
                  </div>

                  <span
                    className={`text-xs font-mono shrink-0 ${
                      darkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {project.period}
                  </span>
                </div>

                {/* Problem & Architecture Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4 text-sm leading-relaxed">
                  <div
                    className={`p-3.5 rounded border ${
                      darkMode
                        ? "bg-slate-950/60 border-slate-800/80"
                        : "bg-slate-50/80 border-slate-200/70"
                    }`}
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                      Problem Statement
                    </div>
                    <p className={darkMode ? "text-slate-300" : "text-slate-700"}>
                      {project.problem}
                    </p>
                  </div>

                  <div
                    className={`p-3.5 rounded border ${
                      darkMode
                        ? "bg-slate-950/60 border-slate-800/80"
                        : "bg-slate-50/80 border-slate-200/70"
                    }`}
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-teal-800 dark:text-teal-400 mb-1">
                      System Architecture
                    </div>
                    <p className={darkMode ? "text-slate-300" : "text-slate-700"}>
                      {project.architecture}
                    </p>
                  </div>
                </div>

                {/* Bottom Bar: Tech Stack + Architecture Brief Trigger */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-slate-200/80 dark:border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`text-xs font-mono px-2.5 py-0.5 rounded border ${
                          darkMode
                            ? "bg-slate-900 border-slate-800 text-slate-300"
                            : "bg-slate-50 border-slate-200 text-slate-700"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveBriefProject(project)}
                    className={`no-print inline-flex items-center gap-1.5 text-xs font-semibold shrink-0 transition-colors ${
                      darkMode
                        ? "text-teal-400 hover:text-teal-300"
                        : "text-teal-800 hover:text-teal-950"
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Technical Architecture Brief
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ====================================================================
            EDUCATION, CERTIFICATIONS & EXPERIENCE
        ==================================================================== */}
        <section
          id="credentials"
          className="py-14 sm:py-16 border-b border-slate-200 dark:border-slate-800/80"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Education & Certifications */}
            <div className="lg:col-span-6 space-y-10">
              {/* Education */}
              <div>
                <div className="flex items-center gap-2 mb-5">
                  <GraduationCap className="w-4 h-4 text-teal-800 dark:text-teal-400" />
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-teal-800 dark:text-teal-400">
                    Education
                  </h2>
                </div>

                <div className="space-y-4">
                  {PORTFOLIO_DATA.education.map((edu, index) => (
                    <div
                      key={index}
                      className={`p-5 rounded-lg border ${
                        darkMode
                          ? "bg-slate-900/40 border-slate-800"
                          : "bg-white border-slate-200"
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                        <h3 className="text-base font-bold">{edu.degree}</h3>
                        <span
                          className={`text-xs font-mono ${
                            darkMode ? "text-slate-400" : "text-slate-500"
                          }`}
                        >
                          {edu.period}
                        </span>
                      </div>
                      <div
                        className={`text-sm font-medium mb-1.5 ${
                          darkMode ? "text-teal-400" : "text-teal-800"
                        }`}
                      >
                        {edu.institution}
                      </div>
                      <p
                        className={`text-xs sm:text-sm ${
                          darkMode ? "text-slate-400" : "text-slate-600"
                        }`}
                      >
                        {edu.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications & Training */}
              <div>
                <div className="flex items-center gap-2 mb-5">
                  <Award className="w-4 h-4 text-teal-800 dark:text-teal-400" />
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-teal-800 dark:text-teal-400">
                    Certifications & Training
                  </h2>
                </div>

                <div className="space-y-3">
                  {PORTFOLIO_DATA.certifications.map((cert, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                        darkMode
                          ? "bg-slate-900/40 border-slate-800"
                          : "bg-white border-slate-200"
                      }`}
                    >
                      <div>
                        <h3 className="text-sm font-bold">{cert.title}</h3>
                        <p
                          className={`text-xs mt-0.5 ${
                            darkMode ? "text-slate-400" : "text-slate-600"
                          }`}
                        >
                          {cert.issuer}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-mono px-2.5 py-1 rounded border self-start sm:self-center shrink-0 ${
                          cert.status === "In Progress"
                            ? darkMode
                              ? "bg-amber-950/40 border-amber-800/60 text-amber-300"
                              : "bg-amber-50 border-amber-200 text-amber-800"
                            : darkMode
                            ? "bg-slate-950 border-slate-800 text-teal-400"
                            : "bg-slate-50 border-slate-200 text-teal-800"
                        }`}
                      >
                        {cert.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Leadership & Experience */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 mb-5">
                <Briefcase className="w-4 h-4 text-teal-800 dark:text-teal-400" />
                <h2 className="text-xs font-semibold uppercase tracking-widest text-teal-800 dark:text-teal-400">
                  Experience & Leadership
                </h2>
              </div>

              <div className="space-y-4">
                {PORTFOLIO_DATA.experience.map((exp, index) => (
                  <div
                    key={index}
                    className={`p-5 rounded-lg border ${
                      darkMode
                        ? "bg-slate-900/40 border-slate-800"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <h3 className="text-base font-bold">{exp.role}</h3>
                      <span
                        className={`text-xs font-mono ${
                          darkMode ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {exp.period}
                      </span>
                    </div>
                    <div
                      className={`text-sm font-medium mb-2.5 ${
                        darkMode ? "text-teal-400" : "text-teal-800"
                      }`}
                    >
                      {exp.organization}
                    </div>
                    <p
                      className={`text-sm leading-relaxed ${
                        darkMode ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {exp.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            CONTACT SECTION (STATIC-HOST RELIABLE)
        ==================================================================== */}
        <section id="contact" className="py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Direct Contact Details */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-teal-800 dark:text-teal-400 mb-2">
                  Contact
                </h2>
                <h3 className="text-2xl font-bold tracking-tight">Direct Inquiries</h3>
              </div>

              <p
                className={`text-sm sm:text-base leading-relaxed ${
                  darkMode ? "text-slate-400" : "text-slate-600"
                }`}
              >
                Available for Cloud Engineering, DevOps, Linux Infrastructure, and Solutions Architecture opportunities.
              </p>

              <div
                className={`p-4 rounded-lg border space-y-3 text-sm ${
                  darkMode ? "bg-slate-900/40 border-slate-800" : "bg-white border-slate-200"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 truncate">
                    <Mail className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                    <span className="font-mono text-xs sm:text-sm truncate">
                      {PORTFOLIO_DATA.profile.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`no-print inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium border transition-colors shrink-0 ${
                      darkMode
                        ? "bg-slate-950 border-slate-700 text-slate-300 hover:text-white"
                        : "bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-teal-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <MapPin className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                  <span>{PORTFOLIO_DATA.profile.location}</span>
                </div>

                <div className="flex items-center gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <a
                    href={PORTFOLIO_DATA.profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 dark:text-teal-400 hover:underline"
                  >
                    GitHub Profile
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={PORTFOLIO_DATA.profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 dark:text-teal-400 hover:underline"
                  >
                    LinkedIn Profile
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Static Mailto Composer */}
            <div className="lg:col-span-7 no-print">
              <form
                onSubmit={handleMailtoSubmit}
                className={`p-6 rounded-lg border space-y-4 ${
                  darkMode ? "bg-slate-900/40 border-slate-800" : "bg-white border-slate-200"
                }`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="senderName"
                      className={`block text-xs font-medium mb-1.5 ${
                        darkMode ? "text-slate-300" : "text-slate-700"
                      }`}
                    >
                      Your Name
                    </label>
                    <input
                      id="senderName"
                      type="text"
                      required
                      placeholder="Recruiter or Hiring Manager Name"
                      value={inquiry.senderName}
                      onChange={(e) => setInquiry({ ...inquiry, senderName: e.target.value })}
                      className={`w-full px-3.5 py-2 rounded-md text-sm border outline-none transition-colors ${
                        darkMode
                          ? "bg-slate-950 border-slate-800 text-slate-100 placeholder-slate-500 focus:border-teal-500"
                          : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-teal-700 focus:bg-white"
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className={`block text-xs font-medium mb-1.5 ${
                        darkMode ? "text-slate-300" : "text-slate-700"
                      }`}
                    >
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      required
                      placeholder="Role / Cloud Architecture Inquiry"
                      value={inquiry.subject}
                      onChange={(e) => setInquiry({ ...inquiry, subject: e.target.value })}
                      className={`w-full px-3.5 py-2 rounded-md text-sm border outline-none transition-colors ${
                        darkMode
                          ? "bg-slate-950 border-slate-800 text-slate-100 placeholder-slate-500 focus:border-teal-500"
                          : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-teal-700 focus:bg-white"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="body"
                    className={`block text-xs font-medium mb-1.5 ${
                      darkMode ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    Message
                  </label>
                  <textarea
                    id="body"
                    rows={4}
                    required
                    placeholder="Write your message..."
                    value={inquiry.body}
                    onChange={(e) => setInquiry({ ...inquiry, body: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-md text-sm border outline-none transition-colors resize-none ${
                      darkMode
                        ? "bg-slate-950 border-slate-800 text-slate-100 placeholder-slate-500 focus:border-teal-500"
                        : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-teal-700 focus:bg-white"
                    }`}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-slate-500">
                    Opens your default email client pre-addressed to {PORTFOLIO_DATA.profile.email}
                  </span>
                  <button
                    type="submit"
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                      darkMode
                        ? "bg-teal-600 hover:bg-teal-500 text-white"
                        : "bg-slate-900 hover:bg-slate-800 text-white"
                    }`}
                  >
                    <Send className="w-3.5 h-3.5" />
                    Compose Email
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          MINIMAL FOOTER
      ==================================================================== */}
      <footer
        className={`border-t py-8 text-xs ${
          darkMode
            ? "border-slate-800/80 text-slate-500"
            : "border-slate-200 text-slate-500"
        }`}
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.profile.fullName}
          </span>
          <span>{PORTFOLIO_DATA.profile.location}</span>
        </div>
      </footer>

      {/* ====================================================================
          TECHNICAL ARCHITECTURE BRIEF MODAL / DRAWER
      ==================================================================== */}
      {activeBriefProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs no-print"
          onClick={() => setActiveBriefProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-2xl rounded-lg border p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto ${
              darkMode
                ? "bg-[#0F172A] border-slate-700 text-slate-100"
                : "bg-white border-slate-300 text-slate-900"
            }`}
          >
            <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-xs font-mono uppercase text-teal-800 dark:text-teal-400 mb-1">
                  {activeBriefProject.id} • {activeBriefProject.category}
                </div>
                <h3 className="text-xl font-bold">{activeBriefProject.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {activeBriefProject.role} ({activeBriefProject.period})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveBriefProject(null)}
                aria-label="Close Architecture Brief"
                className={`p-1.5 rounded border ${
                  darkMode
                    ? "bg-slate-900 border-slate-700 text-slate-300 hover:text-white"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-950"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-5 text-sm leading-relaxed">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Problem Context
                </h4>
                <p className={darkMode ? "text-slate-300" : "text-slate-700"}>
                  {activeBriefProject.problem}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-teal-800 dark:text-teal-400 mb-1.5">
                  Architecture & Implementation Design
                </h4>
                <p className={darkMode ? "text-slate-300" : "text-slate-700"}>
                  {activeBriefProject.architecture}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Key Engineering Decisions
                </h4>
                <ul className="space-y-2 list-disc pl-5">
                  {activeBriefProject.briefNotes.map((note, idx) => (
                    <li key={idx} className={darkMode ? "text-slate-300" : "text-slate-700"}>
                      {note}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeBriefProject.stack.map((item) => (
                    <span
                      key={item}
                      className={`text-xs font-mono px-2.5 py-1 rounded border ${
                        darkMode
                          ? "bg-slate-900 border-slate-800 text-slate-300"
                          : "bg-slate-50 border-slate-200 text-slate-700"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveBriefProject(null)}
                className={`px-4 py-2 rounded text-xs font-semibold ${
                  darkMode
                    ? "bg-slate-800 hover:bg-slate-700 text-white"
                    : "bg-slate-900 hover:bg-slate-800 text-white"
                }`}
              >
                Close Brief
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}