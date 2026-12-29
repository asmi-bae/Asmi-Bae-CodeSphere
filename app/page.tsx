"use client";

import { useState, type FormEvent } from "react";
import SphereCanvas from "@/components/SphereCanvas";
import TiltCard from "@/components/TiltCard";

type Category = "all" | "web" | "llm" | "cv";
type InquiryMode = "project" | "course";

const AGE_TRACKS = [
  {
    age: "7–10 Years",
    level: "Junior Explorers",
    focus: "Visual logic, Scratch games, creative storytelling, and fun problem-solving.",
    badge: "Beginner Friendly",
  },
  {
    age: "12–14 Years",
    level: "Young Builders",
    focus: "Python fundamentals, HTML/CSS web pages, and interactive mini-projects.",
    badge: "Foundation",
  },
  {
    age: "14–16 Years",
    level: "Teen Innovators",
    focus: "JavaScript, modern React/Next.js websites, and real-world coding challenges.",
    badge: "Intermediate",
  },
  {
    age: "18–20 Years",
    level: "Pro & University Track",
    focus: "AI/ML, LLMs, RAG pipelines, FastAPI, Docker, and full-stack capstone builds.",
    badge: "Career & Capstone",
  },
];

const SERVICES = [
  {
    title: "💻 Custom Software & Web",
    desc: "Full-stack web apps (Next.js, React, FastAPI), business sites, and REST APIs built to spec.",
    tag: "Project Build",
  },
  {
    title: "🧠 AI, ML & LLM Systems",
    desc: "Multi-tool AI agents, computer vision models, and Dockerized AI deployments.",
    tag: "Project Build",
  },
  {
    title: "🎓 University & Capstone",
    desc: "End-to-end semester/capstone projects with clean code, documentation, and walkthroughs.",
    tag: "Student Build",
  },
  {
    title: "📚 Guided Coding Courses",
    desc: "Structured age-group coding tracks (7–20 yrs) with hands-on mentorship and real projects.",
    tag: "Course Enrollment",
  },
];

const PROJECTS = [
  {
    category: "web" as const,
    tag: "Capstone • Full-Stack TypeScript",
    title: "Capstone Project",
    description:
      "End-to-end full-stack capstone application engineered with TypeScript, modular architecture, and modern responsive UI.",
    tech: ["TypeScript", "Full-Stack", "Modern Web"],
    url: "https://github.com/asmi-bae/capstone",
  },
  {
    category: "web" as const,
    tag: "Interactive Web • Frontend Design",
    title: "CluckWood Cottage",
    description:
      "Custom-crafted responsive web experience featuring clean layout structure, interactive UI sections, and brand-focused styling.",
    tech: ["HTML5", "CSS3", "Responsive UI"],
    url: "https://github.com/asmi-bae/CluckWoodCottage",
  },
  {
    category: "cv" as const,
    tag: "Computer Vision • Production API",
    title: "Bangladeshi Taka Note Detection",
    description:
      "Real-time banknote denomination detection powered by YOLOv11, served via a typed FastAPI REST API and containerized with Docker.",
    tech: ["YOLOv11", "FastAPI", "Docker", "Pytest"],
    url: "https://github.com/asmi-bae/Deployment-of-Bangladeshi-Taka-Note-Detection-Model-Using-REST-API-Docker",
  },
  {
    category: "llm" as const,
    tag: "Multi-Tool Agent • SQL + Web",
    title: "Medical Datasets & Web AI Agent",
    description:
      "OpenAI + LangChain AgentExecutor routing statistical queries to Heart Disease, Cancer, and Diabetes SQLite tools and Web Search.",
    tech: ["OpenAI", "SQLite", "LangChain", "Streamlit"],
    url: "https://github.com/asmi-bae/Building-a-Multi-Tool-AI-Agent-to-Interact-with-Medical-Datasets-and-Web",
  },
];

export default function HomePage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [filter, setFilter] = useState<Category>("all");
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>("project");

  // Shared Form State
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [projectType, setProjectType] = useState("AI / ML / LLM Project");
  const [ageGroup, setAgeGroup] = useState("18–20 Years (Pro & University Track)");
  const [timeline, setTimeline] = useState("1–2 Weeks");
  const [schedule, setSchedule] = useState("Weekend Batch");
  const [details, setDetails] = useState("");
  const [requestStatus, setRequestStatus] = useState("");

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const enrollInTrack = (age: string, level: string) => {
    setInquiryMode("course");
    setAgeGroup(`${age} (${level})`);
    setRequestStatus("");
    document.getElementById("request")?.scrollIntoView({ behavior: "smooth" });
  };

  const visibleProjects =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const isCourse = inquiryMode === "course";
    const subjectText = isCourse
      ? `[CodeSphere Course Enrollment] ${ageGroup} — ${clientName}`
      : `[CodeSphere Project Request] ${projectType} — ${clientName}`;
    const bodyText = isCourse
      ? `Name: ${clientName}\nEmail: ${clientEmail}\nAge Track: ${ageGroup}\nPreferred Schedule: ${schedule}\n\nLearning Goals:\n${details}`
      : `Name: ${clientName}\nEmail: ${clientEmail}\nProject Type: ${projectType}\nTimeline: ${timeline}\n\nProject Details:\n${details}`;

    window.open(
      `mailto:rahmanasmita24@gmail.com?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`,
      "_blank"
    );
    setRequestStatus(
      isCourse
        ? `Thanks, ${clientName.trim()}! Your enrollment request for ${ageGroup} is ready to send.`
        : `Thanks, ${clientName.trim()}! Your ${projectType} request is ready to send.`
    );
    setClientName("");
    setClientEmail("");
    setDetails("");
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
          <a href="#tracks">Courses</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#request">Get Started</a>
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
              Led by <strong>Asmita Rahman</strong> (CSE Student, DIU) • Project Studio &amp; Coding Academy
            </p>
            <p className="subtitle">
              Need a custom AI, web, or capstone project built—or want to enroll in our
              age-tailored coding courses? Choose your path and connect with us today.
            </p>
            <div className="hero-actions">
              <a
                href="#request"
                onClick={() => setInquiryMode("project")}
                className="btn btn-primary"
              >
                Request a Project
              </a>
              <a
                href="#tracks"
                onClick={() => setInquiryMode("course")}
                className="btn btn-outline"
              >
                Enroll in a Course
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

        {/* Age-Segmented Coding Courses */}
        <section className="section" id="tracks">
          <div className="section-head">
            <h2>Coding Courses by Age Group</h2>
          </div>
          <div className="skills-grid">
            {AGE_TRACKS.map((track) => (
              <TiltCard key={track.age} maxTilt={10}>
                <div className="skill-box track-box">
                  <span className="service-tag">{track.badge}</span>
                  <h4>
                    {track.age} — {track.level}
                  </h4>
                  <p>{track.focus}</p>
                  <button
                    type="button"
                    className="track-select-btn"
                    onClick={() => enrollInTrack(track.age, track.level)}
                  >
                    Enroll ({track.age}) →
                  </button>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* Services */}
        <section className="section" id="services">
          <div className="section-head">
            <h2>Projects &amp; Training Services</h2>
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

        {/* Featured Projects */}
        <section className="section" id="projects">
          <div className="section-head">
            <h2>Featured Projects</h2>
            <div className="filter-bar" role="tablist" aria-label="Project categories">
              {(
                [
                  ["all", "All"],
                  ["web", "Capstone & Web"],
                  ["llm", "LLMs & Agents"],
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

        {/* Dual Action Hub: Project Request OR Course Enrollment */}
        <section className="section contact-section" id="request">
          <div className="contact-grid">
            <TiltCard maxTilt={8}>
              <div className="contact-info-card">
                <h2>Work or Learn with Us</h2>
                <p className="muted-text">
                  Commission a custom project or enroll in an age-guided coding course with direct mentorship.
                </p>
                <ol className="process-steps">
                  <li>
                    <strong>1. Choose Your Goal:</strong> Select &ldquo;Request a Project&rdquo; or &ldquo;Enroll in a Course&rdquo;.
                  </li>
                  <li>
                    <strong>2. Share Details:</strong> Pick your project type or age group (7–10, 12–14, 14–16, 18–20).
                  </li>
                  <li>
                    <strong>3. Start Building:</strong> Get a clear roadmap, GitHub deliverables, or live sessions.
                  </li>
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
                <div className="mode-tabs" role="tablist">
                  <button
                    type="button"
                    className={`mode-tab ${inquiryMode === "project" ? "active" : ""}`}
                    onClick={() => setInquiryMode("project")}
                  >
                    🛠️ Request a Project
                  </button>
                  <button
                    type="button"
                    className={`mode-tab ${inquiryMode === "course" ? "active" : ""}`}
                    onClick={() => setInquiryMode("course")}
                  >
                    🎓 Enroll in a Course
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="contact-form">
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

                  {inquiryMode === "project" ? (
                    <>
                      <select
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        aria-label="Project Type"
                      >
                        <option value="AI / ML / LLM Project">AI / ML / LLM Project</option>
                        <option value="Full-Stack Web Application">Full-Stack Web Application</option>
                        <option value="University / Capstone Project">University / Capstone Project</option>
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
                    </>
                  ) : (
                    <>
                      <select
                        value={ageGroup}
                        onChange={(e) => setAgeGroup(e.target.value)}
                        aria-label="Age Group"
                      >
                        <option value="7–10 Years (Junior Explorers)">7–10 Years (Junior Explorers)</option>
                        <option value="12–14 Years (Young Builders)">12–14 Years (Young Builders)</option>
                        <option value="14–16 Years (Teen Innovators)">14–16 Years (Teen Innovators)</option>
                        <option value="18–20 Years (Pro & University Track)">18–20 Years (Pro & University Track)</option>
                      </select>
                      <select
                        value={schedule}
                        onChange={(e) => setSchedule(e.target.value)}
                        aria-label="Preferred Schedule"
                      >
                        <option value="Weekend Batch">Weekend Batch</option>
                        <option value="Weekday Evening">Weekday Evening</option>
                        <option value="1-on-1 Mentorship">1-on-1 Mentorship</option>
                      </select>
                    </>
                  )}

                  <textarea
                    rows={4}
                    placeholder={
                      inquiryMode === "project"
                        ? "Describe your project requirements, dataset, or deadline..."
                        : "Share student's current level, interests, or questions..."
                    }
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn-primary">
                    {inquiryMode === "project" ? "Submit Project Request" : "Submit Course Enrollment"}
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
