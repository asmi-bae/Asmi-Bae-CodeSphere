"use client";

import { useState, type FormEvent } from "react";
import SphereCanvas from "@/components/SphereCanvas";
import TiltCard from "@/components/TiltCard";

type Category = "all" | "web" | "llm" | "cv";

const AGE_TRACKS = [
  {
    age: "7–10 Years",
    level: "Junior Explorers",
    badge: "Beginner • 🏅 Certificate",
    duration: "8 Weeks • 2 Classes/Week",
    subjects: [
      "Block Coding & Logic (Scratch)",
      "Interactive Stories & 2D Mini-Games",
      "Creative Digital Math & Loops",
      "Guided Mini Showcase Project",
    ],
  },
  {
    age: "12–14 Years",
    level: "Young Builders",
    badge: "Foundation • 🏅 Certificate",
    duration: "10 Weeks • 2 Classes/Week",
    subjects: [
      "Python Programming Fundamentals",
      "HTML5 & CSS3 Web Design",
      "Logical Thinking & Problem Solving",
      "Personal Portfolio Page Project",
    ],
  },
  {
    age: "14–16 Years",
    level: "Teen Innovators",
    badge: "Intermediate • 🏅 Certificate",
    duration: "12 Weeks • 2 Classes/Week",
    subjects: [
      "Modern JavaScript (ES6+) & DOM",
      "React & Next.js Frontend Basics",
      "Git, GitHub & Version Control",
      "Real-World Interactive Web App",
    ],
  },
  {
    age: "18–20 Years",
    level: "Pro & University Track",
    badge: "Career & Capstone • 🏅 Certificate",
    duration: "12 Weeks • Project-Based",
    subjects: [
      "Python for AI & Machine Learning",
      "LLMs, RAG & Multi-Agent Systems",
      "FastAPI REST APIs & Docker",
      "Full-Stack Capstone & Interview Prep",
    ],
  },
];

const SERVICES = [
  {
    title: "💻 Custom Web & Software",
    desc: "Full-stack web apps (Next.js, React, FastAPI), business sites, and REST APIs built to spec.",
    tag: "Custom Build",
  },
  {
    title: "🧠 AI, ML & LLM Systems",
    desc: "Multi-tool AI agents, computer vision models, and Dockerized AI deployments.",
    tag: "Applied AI",
  },
  {
    title: "🎓 University & Capstone",
    desc: "End-to-end semester/capstone projects with clean code, documentation, and walkthroughs.",
    tag: "Academic Build",
  },
  {
    title: "🚀 Rapid MVP Prototypes",
    desc: "Turn startup or hackathon ideas into working, demo-ready applications fast.",
    tag: "Prototyping",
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

  // 1. Separate Project Request Form State
  const [projName, setProjName] = useState("");
  const [projEmail, setProjEmail] = useState("");
  const [projectType, setProjectType] = useState("AI / ML / LLM Project");
  const [timeline, setTimeline] = useState("1–2 Weeks");
  const [projDetails, setProjDetails] = useState("");
  const [projStatus, setProjStatus] = useState("");

  // 2. Separate Course Enrollment Form State
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [ageGroup, setAgeGroup] = useState("18–20 Years (Pro & University Track)");
  const [schedule, setSchedule] = useState("Weekend Batch");
  const [learningGoal, setLearningGoal] = useState("");
  const [courseStatus, setCourseStatus] = useState("");

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const enrollInTrack = (age: string, level: string) => {
    setAgeGroup(`${age} (${level})`);
    setCourseStatus("");
    document.getElementById("enroll-course")?.scrollIntoView({ behavior: "smooth" });
  };

  const visibleProjects =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const handleProjectSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `[CodeSphere Project Request] ${projectType} — ${projName}`;
    const body = `Name: ${projName}\nEmail: ${projEmail}\nProject Type: ${projectType}\nTimeline: ${timeline}\n\nProject Details:\n${projDetails}`;
    window.open(
      `mailto:rahmanasmita24@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      "_blank"
    );
    setProjStatus(`Thanks, ${projName.trim()}! Your ${projectType} request is ready to send.`);
    setProjName("");
    setProjEmail("");
    setProjDetails("");
  };

  const handleCourseSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `[CodeSphere Course Enrollment] ${ageGroup} — ${studentName}`;
    const body = `Student / Parent Name: ${studentName}\nEmail: ${studentEmail}\nAge Group: ${ageGroup}\nPreferred Schedule: ${schedule}\n\nLearning Goals:\n${learningGoal}`;
    window.open(
      `mailto:rahmanasmita24@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      "_blank"
    );
    setCourseStatus(`Thanks, ${studentName.trim()}! Your enrollment for ${ageGroup} is ready to send.`);
    setStudentName("");
    setStudentEmail("");
    setLearningGoal("");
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
          <a href="#training">Training</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#request-project">Order Project</a>
          <a href="#enroll-course">Enroll Course</a>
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
              age-tailored coding courses? Choose your path below.
            </p>
            <div className="hero-actions">
              <a href="#request-project" className="btn btn-primary">
                Request a Project
              </a>
              <a href="#enroll-course" className="btn btn-outline">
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

        {/* 1. Training / Coding Courses by Age Group */}
        <section className="section" id="training">
          <div className="section-head">
            <div>
              <span className="section-kicker">01 • Junior Code Wizards — Kids Programming Bootcamp</span>
              <h2>Training Programs by Age Group</h2>
            </div>
            <div className="cert-pill">🏅 Verified Certificate on Completion</div>
          </div>
          <div className="tracks-grid">
            {AGE_TRACKS.map((track) => (
              <TiltCard key={track.age} maxTilt={10}>
                <div className="skill-box track-box">
                  <span className="service-tag">{track.badge}</span>
                  <h4>
                    {track.age} — {track.level}
                  </h4>
                  <p className="track-duration">{track.duration}</p>
                  <ul className="subject-list">
                    {track.subjects.map((subj) => (
                      <li key={subj}>✓ {subj}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="track-select-btn"
                    onClick={() => enrollInTrack(track.age, track.level)}
                  >
                    Enroll in {track.age} →
                  </button>
                </div>
              </TiltCard>
            ))}
          </div>
          <div className="cert-banner">
            <strong>🏅 Official Course Completion Certificate:</strong> Every student who completes their
            age-group modules and final project receives a verified <strong>Asmi Bae CodeSphere</strong>{" "}
            certificate to showcase on LinkedIn, GitHub, and academic portfolios.
          </div>
        </section>

        {/* 2. Project Building Services */}
        <section className="section" id="services">
          <div className="section-head">
            <div>
              <span className="section-kicker">02 • Custom Development</span>
              <h2>Project Building Services</h2>
            </div>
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

        {/* 3. Featured Projects */}
        <section className="section" id="projects">
          <div className="section-head">
            <div>
              <span className="section-kicker">03 • Portfolio</span>
              <h2>Featured Projects</h2>
            </div>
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

        {/* 4A. Separate Section: Request a Custom Project */}
        <section className="section" id="request-project">
          <div className="section-head">
            <div>
              <span className="section-kicker">04 • For Clients &amp; Students</span>
              <h2>Commission a Custom Project</h2>
            </div>
          </div>
          <div className="contact-grid">
            <TiltCard maxTilt={8}>
              <div className="contact-info-card">
                <h3>🛠️ Have a Project Idea?</h3>
                <p className="muted-text">
                  Whether it&apos;s a university capstone, AI/ML model, or full-stack web app, we build clean, documented, demo-ready software for you.
                </p>
                <ol className="process-steps">
                  <li>
                    <strong>1. Submit Requirements:</strong> Tell us your topic, tech stack, and deadline.
                  </li>
                  <li>
                    <strong>2. Architecture &amp; Quote:</strong> We confirm the scope and timeline.
                  </li>
                  <li>
                    <strong>3. Build &amp; Walkthrough:</strong> Receive GitHub code + full explanation.
                  </li>
                </ol>
              </div>
            </TiltCard>

            <TiltCard maxTilt={8}>
              <div className="contact-card">
                <h3>Project Request Form</h3>
                <form onSubmit={handleProjectSubmit} className="contact-form">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={projName}
                    onChange={(e) => setProjName(e.target.value)}
                    required
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={projEmail}
                    onChange={(e) => setProjEmail(e.target.value)}
                    required
                  />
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
                  <textarea
                    rows={3}
                    placeholder="Describe your project requirements, dataset, or deadline..."
                    value={projDetails}
                    onChange={(e) => setProjDetails(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn-primary">
                    Submit Project Request
                  </button>
                  <p className="form-status" aria-live="polite">
                    {projStatus}
                  </p>
                </form>
              </div>
            </TiltCard>
          </div>
        </section>

        {/* 4B. Separate Section: Enroll in a Coding Course */}
        <section className="section" id="enroll-course">
          <div className="section-head">
            <div>
              <span className="section-kicker">05 • Coding Enrollment</span>
              <h2>Enroll in a Coding Course</h2>
            </div>
          </div>
          <div className="contact-grid">
            <TiltCard maxTilt={8}>
              <div className="contact-info-card">
                <h3>🎓 Learn Step-by-Step</h3>
                <p className="muted-text">
                  Structured, age-tailored coding classes for school, college, and university learners—from Scratch &amp; Python to Next.js &amp; AI.
                </p>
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
                <h3>Course Enrollment Form</h3>
                <form onSubmit={handleCourseSubmit} className="contact-form">
                  <input
                    type="text"
                    placeholder="Student / Parent Name"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    required
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    required
                  />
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
                  <textarea
                    rows={3}
                    placeholder="Share student's current level, interests, or questions..."
                    value={learningGoal}
                    onChange={(e) => setLearningGoal(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn-primary">
                    Submit Course Enrollment
                  </button>
                  <p className="form-status" aria-live="polite">
                    {courseStatus}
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
