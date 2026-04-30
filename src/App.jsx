import { useEffect, useState } from "react";
import profile from "./assets/profile.jpg";
import resume from "./assets/Resume.pdf";
import { projects, skills, contact } from "./data/projects.js";
import "./App.css";

/* ---------------- Icons (inline SVG, blue-gray strokes) ---------------- */
const Icon = {
  About: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6" />
    </svg>
  ),
  Projects: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  ),
  Skills: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6z" />
    </svg>
  ),
  Chevron: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  ),
  Mail: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 7 9-7" />
    </svg>
  ),
  LinkedIn: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C21.4 8.65 22 10.85 22 14v7h-4v-6.2c0-1.48-.03-3.4-2.07-3.4-2.07 0-2.39 1.62-2.39 3.3V21h-4z" />
    </svg>
  ),
  Github: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.34-1.27-1.7-1.27-1.7-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.96.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18a10.95 10.95 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.26 5.69.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.55A11.5 11.5 0 0 0 12 .5z" />
    </svg>
  ),
  Doc: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
    </svg>
  ),
  Arrow: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  ArrowLeft: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M19 12H5M11 18l-6-6 6-6" />
    </svg>
  ),
  Globe: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  ),
  Code: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
    </svg>
  ),
  Chart: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 3v18h18" />
      <path d="M7 14l4-4 3 3 5-6" />
    </svg>
  ),
  Bars: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4" y="13" width="3" height="7" />
      <rect x="10.5" y="9" width="3" height="11" />
      <rect x="17" y="5" width="3" height="15" />
    </svg>
  ),
  Wrench: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.6-2.6z" />
    </svg>
  ),
  Layout: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  ),
  Lightbulb: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M9 18h6M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1v.2h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z" />
    </svg>
  ),
  Target: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  ),
  Pin: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  ),
  Flow: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="6" height="6" rx="1" />
      <rect x="15" y="3" width="6" height="6" rx="1" />
      <rect x="9" y="15" width="6" height="6" rx="1" />
      <path d="M6 9v3h12V9M12 12v3" />
    </svg>
  ),
  Trophy: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z" />
      <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
    </svg>
  ),
  Sparkle: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15.5 10.2 10.8 5.5 9l4.7-1.3z" />
      <path d="M19 15l.7 1.8L21.5 17l-1.8.7L19 19.5 18.3 17.7 16.5 17l1.8-.2z" />
    </svg>
  ),
};


/* ---------------- Hash-based routing ---------------- */
function parseHash(hash) {
  // Strip leading "#" and "/"
  const clean = (hash || "").replace(/^#\/?/, "");
  if (!clean) return { name: "home" };
  const parts = clean.split("/");
  if (parts[0] === "project" && parts[1]) {
    return { name: "project", id: decodeURIComponent(parts[1]) };
  }
  return { name: "home" };
}

function useHashRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  // Scroll to top on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [route]);
  return route;
}

/* ---------------- Section (accordion item) ---------------- */
function Section({ id, title, icon, isOpen, onToggle, children }) {
  return (
    <section className={`section ${isOpen ? "open" : ""}`}>
      <button
        className="section-header"
        onClick={() => onToggle(id)}
        aria-expanded={isOpen}
      >
        <span className="section-title">
          <span className="section-icon">{icon}</span>
          {title}
        </span>
        <Icon.Chevron className="chevron" />
      </button>
      <div className="section-body">
        <div className="section-body-inner">{children}</div>
      </div>
    </section>
  );
}

/* ---------------- Detail section card (label + paragraph/list) ---------------- */
function DetailSection({ id, label, paragraph, items }) {
  if (!paragraph && (!items || items.length === 0)) return null;
  return (
    <section id={id} className="detail-section">
      <header className="detail-section-head">
        <h3 className="detail-section-label">{label}</h3>
      </header>
      {paragraph && <p className="detail-paragraph">{paragraph}</p>}
      {items && items.length > 0 && (
        <ul className="detail-list">
          {items.map((it, i) => <li key={i}>{it}</li>)}
        </ul>
      )}
    </section>
  );
}

/* Detail page section config */
const DETAIL_SECTIONS = [
  { id: "problem",   label: "Problem & Opportunity", type: "paragraph", field: "problem"       },
  { id: "goals",     label: "Goals",                 type: "items",     field: "goals"         },
  { id: "role",      label: "My Role",               type: "items",     field: "contributions" },
  { id: "process",   label: "Process & Approach",    type: "items",     field: "process"       },
  { id: "outcome",   label: "Outcome & Next Steps",  type: "items",     field: "outcome"       },
  { id: "takeaways", label: "Takeaways",             type: "items",     field: "takeaways"     },
];

/* ---------------- Project preview card (links to project page) ---------------- */
function ProjectPreview({ project }) {
  return (
    <a className="project project-link" href={`#/project/${project.id}`}>
      <div className="project-header">
        <div className="project-header-text">
          <h3 className="project-title">{project.title}</h3>
          <p className="project-meta">
            {project.period}
            {project.role ? ` · ${project.role}` : ""}
          </p>
          {project.tags?.length > 0 && (
            <div className="tag-row tag-row-inline">
              {project.tags.map((t) => (
                <span key={t} className="tag tag-soft">{t}</span>
              ))}
            </div>
          )}
          <p className="project-summary">{project.summary}</p>
        </div>
      </div>
    </a>
  );
}

/* ---------------- Full project detail content ---------------- */
function ProjectDetail({ project }) {
  const hasLinks =
    project.links && Object.values(project.links).some(Boolean);

  // Decide which sections actually have content
  const has = (id) => {
    const cfg = DETAIL_SECTIONS.find((s) => s.id === id);
    if (!cfg) return false;
    const v = project[cfg.field];
    if (cfg.type === "paragraph") return Boolean(v);
    return Array.isArray(v) && v.length > 0;
  };

  // Helper to render one section by config id
  const renderSection = (id) => {
    const cfg = DETAIL_SECTIONS.find((s) => s.id === id);
    if (!cfg) return null;
    return (
      <DetailSection
        key={cfg.id}
        id={cfg.id}
        label={cfg.label}
        paragraph={cfg.type === "paragraph" ? project[cfg.field] : undefined}
        items={cfg.type === "items" ? project[cfg.field] : undefined}
      />
    );
  };

  // Build a 2-col row only when both sides exist
  const twoColRow = (leftId, rightId) => {
    const left = has(leftId);
    const right = has(rightId);
    if (!left && !right) return null;
    if (left && right) {
      return (
        <div className="detail-row" key={`${leftId}-${rightId}`}>
          {renderSection(leftId)}
          {renderSection(rightId)}
        </div>
      );
    }
    return left ? renderSection(leftId) : renderSection(rightId);
  };

  return (
    <article className="project-detail">
      <header className="project-detail-header">
        <h1 className="project-detail-title">{project.title}</h1>
        <p className="project-detail-meta">
          {project.period}
          {project.role ? ` · ${project.role}` : ""}
        </p>
        {project.tags?.length > 0 && (
          <div className="tag-row tag-row-inline">
            {project.tags.map((t) => (
              <span key={t} className="tag tag-soft">{t}</span>
            ))}
          </div>
        )}
        <p className="project-detail-summary">{project.summary}</p>
      </header>

      {project.cover && (
        <div className="project-cover">
          <img src={project.cover} alt={`${project.title} cover`} />
        </div>
      )}

      <div className="detail-body">
        {has("problem") && renderSection("problem")}
        {twoColRow("goals", "role")}
        {has("process") && renderSection("process")}
        {twoColRow("outcome", "takeaways")}
      </div>

      {project.tech?.length > 0 && (
        <section id="tech" className="detail-section">
          <header className="detail-section-head">
            <h3 className="detail-section-label">Tech & Tools</h3>
          </header>
          <div className="tag-row">
            {project.tech.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </section>
      )}

      {project.gallery?.length > 0 && (
        <section id="screens" className="detail-section">
          <header className="detail-section-head">
            <h3 className="detail-section-label">Screens</h3>
          </header>
          <div className={`project-gallery ${project.galleryLayout === "mobile" ? "mobile" : ""}`}>
            {project.gallery.map((g, i) => (
              <figure key={i} className="gallery-item">
                <img src={g.src} alt={g.caption || `Screen ${i + 1}`} />
                {g.caption && <figcaption>{g.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      {hasLinks && (
        <div className="project-links">
          {project.links.demo && (
            <a href={project.links.demo} target="_blank" rel="noreferrer">
              Live demo →
            </a>
          )}
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noreferrer">
              GitHub →
            </a>
          )}
          {project.links.figma && (
            <a href={project.links.figma} target="_blank" rel="noreferrer">
              Figma →
            </a>
          )}
        </div>
      )}
    </article>
  );
}

/* ---------------- Project page (back button + detail) ---------------- */
function ProjectPage({ project }) {
  // Find sibling navigation
  const idx = projects.findIndex((p) => p.id === project.id);
  const prev = idx > 0 ? projects[idx - 1] : null;
  const next = idx < projects.length - 1 ? projects[idx + 1] : null;

  return (
    <div className="right">
      <a href="#/" className="back-link">
        <Icon.ArrowLeft width="18" height="18" />
        Back to portfolio
      </a>
      <ProjectDetail project={project} />

      <nav className="project-pager">
        {prev ? (
          <a className="project-pager-link" href={`#/project/${prev.id}`}>
            <span className="project-pager-label">← Previous</span>
            <span className="project-pager-title">{prev.title}</span>
          </a>
        ) : <span />}
        {next ? (
          <a className="project-pager-link right-align" href={`#/project/${next.id}`}>
            <span className="project-pager-label">Next →</span>
            <span className="project-pager-title">{next.title}</span>
          </a>
        ) : <span />}
      </nav>

      <footer className="footer">
        © {new Date().getFullYear()} Yifan Ji
      </footer>
    </div>
  );
}

/* ---------------- Home (accordion) ---------------- */
function HomeView() {
  const [openSection, setOpenSection] = useState("about");
  const toggleSection = (id) =>
    setOpenSection((cur) => (cur === id ? null : id));

  return (
    <div className="right">
      <Section
        id="about"
        title="About Me"
        icon={<Icon.About width="20" height="20" />}
        isOpen={openSection === "about"}
        onToggle={toggleSection}
      >
        <h3 className="about-heading">Hi, I'm Yifan!</h3>
        <p className="about-lead">
          a senior studying Informatics at the University of Washington,
          focused on data science and project management.
        </p>
        <p>
          I enjoy using data and information technology to tackle real-world
          problems. Much of my work sits at the intersection of data,
          creative design, and product thinking.
        </p>
        <p>
          When I'm not working on projects, you'll find me at the gym, at a
          musical theatre show, or baking in the kitchen.
        </p>
      </Section>

      <Section
        id="projects"
        title="Projects"
        icon={<Icon.Projects width="20" height="20" />}
        isOpen={openSection === "projects"}
        onToggle={toggleSection}
      >
        <div className="project-list">
          {projects.map((p) => (
            <ProjectPreview key={p.id} project={p} />
          ))}
        </div>
      </Section>

      <Section
        id="skills"
        title="Skills"
        icon={<Icon.Skills width="20" height="20" />}
        isOpen={openSection === "skills"}
        onToggle={toggleSection}
      >
        <div className="skills-grid">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="skill-group">
              <div className="skill-group-head">
                <h4>{group}</h4>
              </div>
              <div className="tag-row">
                {items.map((s) => (
                  <span key={s} className="tag">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="contact"
        title="Contact"
        icon={<Icon.Mail width="20" height="20" />}
        isOpen={openSection === "contact"}
        onToggle={toggleSection}
      >
        <ul className="contact-list">
          <li>
            <Icon.Mail width="16" height="16" />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </li>
          <li>
            <Icon.LinkedIn width="16" height="16" />
            <a href={contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <Icon.Github width="16" height="16" />
            <a href={contact.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <Icon.Doc width="16" height="16" />
            <a href={resume} target="_blank" rel="noreferrer">Resume</a>
          </li>
        </ul>
      </Section>

      <footer className="footer">
        © {new Date().getFullYear()} Yifan Ji
      </footer>
    </div>
  );
}

/* ---------------- App ---------------- */
function App() {
  const route = useHashRoute();

  // Project detail uses its own full-width layout (no profile sidebar)
  if (route.name === "project") {
    const project = projects.find((p) => p.id === route.id);
    return (
      <main className="container container--project">
        {project ? (
          <ProjectPage project={project} />
        ) : (
          <div className="right">
            <a href="#/" className="back-link">
              <Icon.ArrowLeft width="18" height="18" />
              Back to portfolio
            </a>
            <div className="not-found">
              <h2>Project not found</h2>
              <p>The project you're looking for doesn't exist.</p>
            </div>
          </div>
        )}
      </main>
    );
  }

  // Home: profile aside + accordion
  return (
    <main className="container">
      {/* LEFT — profile */}
      <aside className="left">
        <div className="profile-card">
          <div className="profile-img-wrap">
            <a href="#/" aria-label="Home">
              <img src={profile} alt="Yifan Ji" />
            </a>
          </div>
          <h1 className="name">
            <a href="#/" className="name-link">Yifan Ji</a>
          </h1>
          <p className="tagline">
            Informatics @ University of Washington
          </p>
          <p className="sub-tagline">
            Data science · Project management
          </p>

          <a
            href={resume}
            target="_blank"
            rel="noreferrer"
            className="resume-cta"
          >
            <Icon.Doc width="18" height="18" />
            View Resume
          </a>

          <div className="quick-links">
            <a href={`mailto:${contact.email}`} aria-label="Email">
              <Icon.Mail width="20" height="20" />
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Icon.LinkedIn width="20" height="20" />
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Icon.Github width="20" height="20" />
            </a>
          </div>
        </div>
      </aside>

      <HomeView />
    </main>
  );
}

export default App;
