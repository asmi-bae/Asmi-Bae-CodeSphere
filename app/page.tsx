"use client";

import { useState, type FormEvent } from "react";
import SphereCanvas from "@/components/SphereCanvas";
import TiltCard from "@/components/TiltCard";

type Category = "all" | "llm" | "rag" | "cv";

const SERVICES = [
  {
    title: "💻 Custom Software Development",
    desc: "Full-stack web apps (Next.js, React, FastAPI), dashboards, and REST APIs built to spec.",
    tag: "Web & APIs",
  },
  {
    title: "🧠 AI, ML & LLM Solutions",
    desc: "RAG chatbots, multi-agent systems, computer vision models, and Dockerized AI deployments.",
    tag: "Applied AI",
  },
  {
    title: "🎓 Student & Capstone Projects",
    desc: "End-to-end university/semester projects with clean code, documentation, and walkthroughs.",
    tag: "Academic & Mentorship",
  },
  {
    title: "🚀 Rapid MVP & Tech Innovation",
    desc: "Turn your startup or hackathon idea into a working, demo-ready prototype fast.",
    tag: "Prototyping",
  },
];

const PROJECTS = [
  {
    category: "cv" as const,
    tag: "Computer Vision • Production API",
    title: "Bangladeshi Taka Note Detection",
    description:
      "Real-time banknote denomination detection powered by YOLOv11, served via a typed FastAPI REST API and containerized with Docker & automated tests.",
    tech: ["YOLOv11", "FastAPI", "Docker", "Pytest"],
    url: "https://github.com/asmi-bae/Deployment-of-Bangladeshi-Taka-Note-Detection-Model-Using-REST-API-Docker",
  },
  {
    category: "rag" as const,
    tag: "RAG • Multilingual NLP",
    title: "Bangla Book Knowledge Base Chatbot",
    description:
      "Grounded Q&A chatbot over Bengali Wikisource prose using multilingual MiniLM embeddings, FAISS vector search, LangChain, and strict chapter/section citations.",
    tech: ["FAISS", "LangChain", "Streamlit", "Bangla NLP"],
    url: "https://github.com/asmi-bae/Knowledge-Base-Chatbot-with-Vector-DB",
  },
  {
    category: "llm" as const,
    tag: "Multi-Tool Agent • SQL + Web",
    title: "Medical Datasets & Web AI Agent",
    description:
      "OpenAI + LangChain AgentExecutor routing statistical queries to Heart Disease, Cancer, and Diabetes SQLite tools and general health questions to Web Search.",
    tech: ["OpenAI", "SQLite", "LangChain", "Streamlit"],
    url: "https://github.com/asmi-bae/Building-a-Multi-Tool-AI-Agent-to-Interact-with-Medical-Datasets-and-Web",
  },
  {
    category: "llm" as const,
    tag: "Multi-Agent • CrewAI",
    title: "Leo — Multi-Agent AI Tutor",
    description:
      "Four collaborating AI agents (Coordinator, Explainer, Quiz Master, Evaluator) with a feedback loop for adaptive re-teaching and Pydantic-validated quizzes.",
    tech: ["CrewAI", "Gradio", "Pydantic", "Python"],
    url: "https://github.com/asmi-bae/Leo-Multi-Agent-AI-Tutor",
  },
];

export default function HomePage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [filter, setFilter] = useState<Category>("all");

  // Project Request Form State
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [projectType, setProjectType] = useState("AI / ML / LLM Project");
  const [timeline, setTimeline] = useState("1–2 Weeks");
  const [projectBrief, setProjectBrief] = useState("");
  const [requestStatus, setRequestStatus] = useState("");

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const visibleProjects =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const handleRequestSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[CodeSphere Project Request] ${projectType} — ${clientName}`);
    const body = encodeURIComponent(
      `Name: ${clientName}\nEmail: ${clientEmail}\nProject Type: ${projectType}\nTimeline: ${timeline}\n\nProject Details:\n${projectBrief}`
    );
    window.open(`mailto:rahmanasmita24@gmail.com?subject=${subject}&body=${body}`, "_blank");
    setRequestStatus(
      `Thank you, ${clientName.trim()}! Your ${projectType} request is ready—we also opened your email client to send it directly to Asmita.`
    );
    setClientName("");
    setClientEmail("");
    setProjectBrief("");
  };

  return (
    <>
      <SphereCanvas />

      <header className="navbar">
        <a href="#" className="brand">
          <img src="/logo.png" alt="Asmi Bae CodeSphere Logo" className="nav-logo" />
          <span>
            Asmi Bae <strong className="cyan-accent">CodeSphere</strong>
          </span>
        </a>
        <nav className="nav-links">
          <a href="#services">Services</a>
          <a href="#projects">Work</a>
          <a href="#request">Request Project</a>
          <button onClick={toggleTheme} className="theme-btn" aria-label="Toggle theme">
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="hero" id="about">
          <div className="hero-content">
            <span className="pill">CODE • CREATE • EMPOWER</span>
            <h1>
              Turn Bold Ideas into Real Code at{" "}
              <span className="gradient-text">Asmi Bae CodeSphere</span>
            </h1>
            <p className="role-line">
              Led by <strong>Asmita Rahman</strong> (CSE Student, DIU) • Custom AI &amp; Software Studio
            </p>
            <p className="subtitle">
              Whether you are a student needing a clean semester/capstone build or a client launching
              an AI-powered product, submit your idea and let&apos;s build a smarter tomorrow together.
            </p>
            <div className="hero-actions">
              <a href="#request" className="btn btn-primary">
                Submit a Project Request
              </a>
              <a href="#projects" className="btn btn-outline">
                See Past Builds
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="stage-3d">
              <div className="orbit-ring orbit-1" />
              <div className="orbit-ring orbit-2" />
              <TiltCard maxTilt={18}>
                <div className="logo-card-3d">
                  <img src="/logo.png" alt="Asmi Bae CodeSphere Logo" className="hero-logo" />
                  <p className="dream-tag">Dream • Code • Create</p>
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="section" id="services">
          <div className="section-head">
            <h2>What We Build For You</h2>
          </div>
          <div className="skills-grid">
            {SERVICES.map((item) => (
              <TiltCard key={item.title} maxTilt={10}>
                <div className="skill-box">
                  <span className="service-tag">{item.tag}</span>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* Past Builds */}
        <section className="section" id="projects">
          <div className="section-head">
            <h2>Sample Projects We&apos;ve Built</h2>
            <div className="filter-bar" role="tablist" aria-label="Project categories">
              {(
                [
                  ["all", "All"],
                  ["llm", "LLMs & Agents"],
                  ["rag", "RAG & Vector DB"],
                  ["cv", "CV & Deployment"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  className={`filter-btn ${filter === key ? "active" : ""}`}
                  onClick={() => setFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="project-grid">
            {visibleProjects.map((project) => (
              <TiltCard key={project.title} maxTilt={10}>
                <article className="card">
                  <div className="card-tag">{project.tag}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tech-row">
                    {project.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <a
                    className="card-link"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Repository →
                  </a>
                </article>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* Project Request & Direct Contact */}
        <section className="section contact-section" id="request">
          <div className="contact-grid">
            <TiltCard maxTilt={8}>
              <div className="contact-info-card">
                <h2>Commission a Project</h2>
                <p className="muted-text">
                  Students, founders, and teams—share your requirements and get a clean, well-documented build.
                </p>
                <ol className="process-steps">
                  <li><strong>1. Share Your Idea:</strong> Fill out the request form with your topic &amp; deadline.</li>
                  <li><strong>2. Scope &amp; Plan:</strong> We confirm architecture, tech stack, and timeline.</li>
                  <li><strong>3. Build &amp; Deliver:</strong> Receive GitHub code, setup guide, and walkthrough.</li>
                </ol>
                <ul className="contact-list">
                  <li>
                    📧 <strong>Email:</strong>{" "}
                    <a href="mailto:rahmanasmita24@gmail.com">rahmanasmita24@gmail.com</a>
                  </li>
                  <li>
                    📞 <strong>Phone / WhatsApp:</strong> <a href="tel:01310455508">01310455508</a>
                  </li>
                  <li>
                    💻 <strong>GitHub:</strong>{" "}
                    <a href="https://github.com/asmi-bae" target="_blank" rel="noopener noreferrer">
                      github.com/asmi-bae
                    </a>
                  </li>
                  <li>
                    🔗 <strong>LinkedIn:</strong>{" "}
                    <a
                      href="https://www.linkedin.com/in/asmita-rahman-b89261380"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      asmita-rahman-b89261380
                    </a>
                  </li>
                </ul>
              </div>
            </TiltCard>

            <TiltCard maxTilt={8}>
              <div className="contact-card">
                <h3>Request a Custom Build</h3>
                <form onSubmit={handleRequestSubmit} className="contact-form">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    required
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    required
                  />
                  <select
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    aria-label="Project Type"
                  >
                    <option value="AI / ML / LLM Project">AI / ML / LLM Project</option>
                    <option value="Full-Stack Web Application">Full-Stack Web Application</option>
                    <option value="Student / Capstone Project">Student / Capstone Project</option>
                    <option value="Coding Mentorship / Tutoring">Coding Mentorship / Tutoring</option>
                  </select>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    aria-label="Target Timeline"
                  >
                    <option value="Urgent (3–5 Days)">Urgent (3–5 Days)</option>
                    <option value="1–2 Weeks">1–2 Weeks</option>
                    <option value="1 Month+">1 Month+</option>
                  </select>
                  <textarea
                    rows={4}
                    placeholder="Describe your project requirements, dataset, or goals..."
                    value={projectBrief}
                    onChange={(e) => setProjectBrief(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn-primary">
                    Submit Project Request
                  </button>
                  <p className="form-status" aria-live="polite">
                    {requestStatus}
                  </p>
                </form>
              </div>
            </TiltCard>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Asmi Bae CodeSphere • Asmita Rahman (CSE Student, DIU)</p>
      </footer>
    </>
  );
}
