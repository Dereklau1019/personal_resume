import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Check,
  ChevronDown,
  CloudCog,
  Code2,
  Database,
  Github,
  Globe2,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MousePointer2,
  Network,
  Search,
  Send,
  ServerCog,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { projectSectors, projects } from "./data/projects";
import { otherTechnologies, skillGroups } from "./data/skills";
import aboutPhoto from "./images/about-photo.jpg";
import "./styles/Root.scss";
import "./styles/App.scss";
import "./styles/Mobile.scss";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Work", id: "work" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

const capabilities = [
  {
    number: "01",
    icon: Code2,
    title: "Frontend systems",
    description:
      "Interfaces that feel clear, quick and intentional across every screen size.",
    tags: ["React", "TypeScript", "SPFx"],
  },
  {
    number: "02",
    icon: ServerCog,
    title: "Backend thinking",
    description:
      "Reliable APIs and data flows that keep the front end useful and maintainable.",
    tags: ["C#", "ASP.NET", "REST APIs"],
  },
  {
    number: "03",
    icon: Layers3,
    title: "Product clarity",
    description:
      "I turn complex requirements into digital tools people can understand and trust.",
    tags: ["UX/UI", "Systems", "Delivery"],
  },
];

const stackItems = [
  { label: "React", icon: Code2 },
  { label: "TypeScript", icon: Braces },
  { label: "C# / .NET", icon: Terminal },
  { label: "SharePoint", icon: Layers3 },
  { label: "Azure", icon: CloudCog },
  { label: "SQL Server", icon: Database },
  { label: "REST APIs", icon: Network },
  { label: "Firebase", icon: Globe2 },
];

const timeline = [
  {
    period: "2021 - 2025",
    role: "Programmer / Full-stack developer",
    company: "Catomind",
    description:
      "Designed, developed and delivered collaboration platforms, intranet portals and website solutions for enterprise teams.",
    tags: ["SharePoint", "Azure", "React", "Project delivery"],
  },
  {
    period: "2019 - 2021",
    role: "Technician",
    company: "HKT Limited",
    description:
      "Maintained network and server hardware, monitored telecommunication systems and supported connectivity across live environments.",
    tags: ["Network support", "Infrastructure", "Troubleshooting"],
  },
  {
    period: "2019",
    role: "Technician intern",
    company: "HKITE - SmartCard Solutions",
    description:
      "Installed and tested smart card and RFID systems, configured devices and supported clients on site.",
    tags: ["Hardware", "Testing", "Technical support"],
  },
  {
    period: "2020",
    role: "Higher Diploma in Computer Engineering",
    company: "Hong Kong Institute of Vocational Education",
    description:
      "Built a practical foundation in software development, systems and engineering principles.",
    tags: ["Computer engineering", "Systems", "Development"],
  },
];

const formatLevel = (value: number) =>
  Number.isInteger(value) ? String(value) : value.toFixed(1);

const slugify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">(
    "idle",
  );
  const [projectQuery, setProjectQuery] = useState("");
  const [activeSector, setActiveSector] = useState("All");
  const [openProject, setOpenProject] = useState<string | null>(null);
  const [openSkills, setOpenSkills] = useState<string[]>([
    skillGroups[0]?.name ?? "Frontend Technologies",
  ]);

  useEffect(() => {
    document.title = "Derek Lau | Full-stack developer";

    const sections = document.querySelectorAll<HTMLElement>("[data-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (current) {
          setActiveSection(current.target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    document
      .querySelectorAll<HTMLElement>(".reveal")
      .forEach((element) => revealObserver.observe(element));

    return () => {
      observer.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormState("sending");
    window.setTimeout(() => setFormState("sent"), 650);
  };

  const normalizedQuery = projectQuery.trim().toLowerCase();
  const visibleProjects = useMemo(
    () =>
      projects.filter((project) => {
        if (activeSector !== "All" && project.sector !== activeSector) {
          return false;
        }

        if (!normalizedQuery) {
          return true;
        }

        return [
          project.shortName,
          project.fullName,
          project.nameZh,
          project.category,
          project.sector,
          project.summary,
          ...project.highlights,
          ...project.technologies,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      }),
    [activeSector, normalizedQuery],
  );
  const expandedProject = visibleProjects.some(
    (project) => project.shortName === openProject,
  )
    ? openProject
    : null;
  const filtersActive = Boolean(projectQuery.trim()) || activeSector !== "All";

  return (
    <div className="site-shell">
      <header className={`site-header ${isMenuOpen ? "is-open" : ""}`}>
        <a
          className="brand"
          href="#home"
          onClick={() => setIsMenuOpen(false)}
          aria-label="Derek Lau home"
        >
          <span className="brand-mark">DL</span>
          <span className="brand-name">
            Derek Lau<span>.</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              className={activeSection === item.id ? "is-active" : ""}
              href={`#${item.id}`}
              key={item.id}
            >
              <span>{item.label}</span>
              {activeSection === item.id && (
                <span className="nav-dot" aria-hidden="true" />
              )}
            </a>
          ))}
        </nav>

        <a className="header-cta" href="#contact">
          <span>Let's talk</span>
          <ArrowUpRight size={16} strokeWidth={2.2} />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav
          className="mobile-nav"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => (
            <a
              href={`#${item.id}`}
              key={item.id}
              onClick={() => setIsMenuOpen(false)}
            >
              <span>{item.label}</span>
              <ArrowUpRight size={17} />
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero section-frame" id="home" data-section>
          <div className="hero-grid">
            <div className="hero-copy reveal">
              <div className="eyebrow">
                <span className="status-dot" />
                Available for selected projects
              </div>
              <h1>
                I build <em>digital</em>
                <br />
                products that <span>move.</span>
              </h1>
              <p className="hero-intro">
                Full-stack developer focused on thoughtful interfaces,
                dependable systems and the space where technology meets real
                people.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  <span>Explore my work</span>
                  <ArrowDown size={17} />
                </a>
                <a
                  className="text-link"
                  href="mailto:lauchunleung1997@yahoo.com.hk"
                >
                  <span>Get in touch</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="hero-footnote">
                <span>Based in</span>
                <strong>
                  Hong Kong <MapPin size={14} />
                </strong>
              </div>
            </div>

            <div className="hero-visual reveal reveal-delay-1">
              <div className="visual-grid" aria-hidden="true" />
              <div className="portrait-wrap">
                <img src={aboutPhoto} alt="Derek Lau working on a project" />
                <div className="portrait-label">
                  <span>01</span>
                  <span>Build with intent</span>
                </div>
              </div>
              <div className="code-card">
                <div className="code-card-top">
                  <span>developer.ts</span>
                  <span className="code-dots">● ● ●</span>
                </div>
                <pre>
                  <code>
                    <span className="code-keyword">const</span>{" "}
                    <span className="code-name">derek</span> = &#123;{"\n"}{" "}
                    focus: <span className="code-string">"useful things"</span>,
                    {"\n"} stack:{" "}
                    <span className="code-string">"full-stack"</span>,{"\n"}{" "}
                    location: <span className="code-string">"HK"</span>
                    {"\n"}&#125;
                  </code>
                </pre>
              </div>
              <div className="visual-note">
                <Sparkles size={15} />
                <span>Curious by default</span>
              </div>
            </div>
          </div>
          <div className="hero-scroll">
            <MousePointer2 size={15} />
            <span>Scroll to discover</span>
            <span className="scroll-line" />
          </div>
        </section>

        <section className="ticker" aria-label="Areas of expertise">
          <div className="ticker-track">
            {[
              "FULL-STACK DEVELOPMENT",
              "DIGITAL PRODUCTS",
              "ENTERPRISE SYSTEMS",
              "HUMAN-CENTERED UI",
            ].map((item, index) => (
              <span key={`${item}-${index}`}>
                <i />
                {item}
              </span>
            ))}
          </div>
        </section>

        <section
          className="section section-frame about-section"
          id="about"
          data-section
        >
          <div className="section-heading reveal">
            <div className="section-label">
              <span>01</span> About me
            </div>
            <div>
              <h2>
                A developer with
                <br />
                <em>a product mindset.</em>
              </h2>
              <p className="heading-copy">
                From hardware and networks to full-stack products, my work has
                always been about making complicated things feel simple.
              </p>
            </div>
          </div>

          <div className="about-layout">
            <div className="about-story reveal">
              <p className="lead-copy">
                I am Derek, a full-stack developer from Hong Kong. I care about
                the details people feel: a clear flow, a fast response, a system
                that makes sense six months after launch.
              </p>
              <p>
                After starting in technical infrastructure, I moved into product
                development and enterprise collaboration. That blend of hands-on
                systems knowledge and frontend craft helps me connect the dots
                from brief to build.
              </p>
              <a className="text-link" href="#contact">
                <span>Let's work together</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="about-aside reveal reveal-delay-1">
              <div className="stat-row">
                <strong>
                  06<span>+</span>
                </strong>
                <span>
                  years building
                  <br />
                  digital solutions
                </span>
              </div>
              <div className="stat-row">
                <strong>13</strong>
                <span>
                  enterprise teams
                  <br />
                  supported
                </span>
              </div>
              <div className="stat-row">
                <strong>01</strong>
                <span>
                  mindset: make
                  <br />
                  it useful
                </span>
              </div>
            </div>
          </div>

          <div className="capability-grid">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <article
                  className={`capability-card reveal reveal-delay-${index + 1}`}
                  key={capability.number}
                >
                  <div className="card-topline">
                    <span>{capability.number}</span>
                    <Icon size={21} strokeWidth={1.7} />
                  </div>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                  <div className="tag-list">
                    {capability.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          className="section section-frame stack-section"
          id="stack"
          data-section
        >
          <div className="section-heading compact-heading reveal">
            <div className="section-label">
              <span>02</span> Tools I use
            </div>
            <div>
              <h2>
                The stack behind
                <br />
                <em>the work.</em>
              </h2>
            </div>
          </div>
          <div className="stack-layout">
            <div className="stack-intro reveal">
              <p>
                My toolkit is broad enough to move across the stack, but focused
                enough to keep decisions grounded in the problem at hand.
              </p>
              <div className="stack-signal">
                <span className="signal-icon">
                  <Check size={15} />
                </span>
                <span>Always learning. Always shipping.</span>
              </div>
            </div>
            <div className="stack-grid reveal reveal-delay-1">
              {stackItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div className="stack-item" key={item.label}>
                    <Icon size={19} />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="skill-accordion-list reveal">
            {skillGroups.map((group) => {
              const isOpen = openSkills.includes(group.name);
              const panelId = `skill-panel-${slugify(group.name)}`;
              const preview = group.skillArr
                .slice(0, 3)
                .map((skill) => skill.name)
                .join(" / ");

              return (
                <div
                  className={`skill-accordion ${isOpen ? "is-open" : ""}`}
                  key={group.name}
                >
                  <button
                    className="skill-toggle"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenSkills((current) =>
                        current.includes(group.name)
                          ? current.filter((name) => name !== group.name)
                          : [...current, group.name],
                      )
                    }
                  >
                    <span className="skill-toggle-title">{group.name}</span>
                    <span className="skill-toggle-meta">
                      <span className="skill-preview">{preview}</span>
                      <span>{group.skillArr.length} skills</span>
                      <ChevronDown size={16} aria-hidden="true" />
                    </span>
                  </button>
                  <div
                    className={`accordion-panel ${isOpen ? "is-open" : ""}`}
                    id={panelId}
                  >
                    <div className="accordion-panel-inner">
                      <div className="skill-panel-body" aria-hidden={!isOpen}>
                        {group.skillArr.map((skill) => (
                          <div className="skill-meter" key={skill.name}>
                            <div className="skill-meter-label">
                              <span>{skill.name}</span>
                              <span>{formatLevel(skill.value)}/10</span>
                            </div>
                            <div
                              className="skill-meter-track"
                              role="meter"
                              aria-valuemin={0}
                              aria-valuemax={10}
                              aria-valuenow={skill.value}
                              aria-label={`${skill.name} proficiency`}
                            >
                              <span style={{ width: `${skill.value * 10}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="other-tools">
            <span>Also comfortable with</span>
            {otherTechnologies.slice(0, 6).map((technology) => (
              <span className="tool-chip" key={technology.name}>
                {technology.name}
              </span>
            ))}
          </div>
        </section>

        <section
          className="section section-frame work-section"
          id="work"
          data-section
        >
          <div className="section-heading reveal">
            <div className="section-label">
              <span>03</span> Experience
            </div>
            <div>
              <h2>
                Built from the
                <br />
                <em>ground up.</em>
              </h2>
              <p className="heading-copy">
                A career shaped by curiosity, responsibility and a lot of
                learning in the real world.
              </p>
            </div>
          </div>
          <div className="timeline">
            {timeline.map((item, index) => (
              <article
                className="timeline-item reveal"
                key={`${item.company}-${item.period}`}
              >
                <div className="timeline-marker">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="timeline-period">{item.period}</div>
                <div className="timeline-content">
                  <p className="timeline-company">{item.company}</p>
                  <h3>{item.role}</h3>
                  <p>{item.description}</p>
                  <div className="tag-list">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="section section-frame projects-section"
          id="projects"
          data-section
        >
          <div className="section-heading project-heading reveal">
            <div className="section-label">
              <span>04</span> Selected work
            </div>
            <div>
              <h2>
                Work that makes
                <br />
                <em>an impact.</em>
              </h2>
              <p className="heading-copy">
                Organisations and systems I have helped shape. Search or filter
                the list, then open one for the focus and stack.
              </p>
            </div>
          </div>

          <div className="project-toolbar reveal">
            <label className="project-search">
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                value={projectQuery}
                onChange={(event) => setProjectQuery(event.target.value)}
                placeholder="Search by name, tool or sector"
                aria-label="Search organisations"
              />
              {projectQuery && (
                <button
                  type="button"
                  onClick={() => setProjectQuery("")}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </label>

            <div
              className="sector-filters"
              role="toolbar"
              aria-label="Filter organisations by sector"
            >
              {["All", ...projectSectors].map((sector) => {
                const count =
                  sector === "All"
                    ? projects.length
                    : projects.filter((project) => project.sector === sector)
                        .length;
                return (
                  <button
                    className={activeSector === sector ? "is-active" : ""}
                    type="button"
                    aria-pressed={activeSector === sector}
                    key={sector}
                    onClick={() => setActiveSector(sector)}
                  >
                    {sector}
                    <span>{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="project-status">
              <p className="project-count" aria-live="polite">
                Showing {visibleProjects.length} of {projects.length}
              </p>
              {filtersActive && (
                <button
                  className="filter-reset"
                  type="button"
                  onClick={() => {
                    setProjectQuery("");
                    setActiveSector("All");
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          <div className="project-list">
            {visibleProjects.map((project) => {
              const isOpen = expandedProject === project.shortName;
              const panelId = `project-panel-${slugify(project.shortName)}`;
              const catalogueIndex = projects.findIndex(
                (item) => item.shortName === project.shortName,
              );

              return (
                <article
                  className={`project-accordion ${isOpen ? "is-open" : ""}`}
                  key={project.shortName}
                >
                  <button
                    className="project-toggle"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenProject((current) =>
                        current === project.shortName
                          ? null
                          : project.shortName,
                      )
                    }
                  >
                    <span className="project-index">
                      {String(catalogueIndex + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`project-logo ${project.logoSurface === "ink" ? "is-ink" : ""}`}
                    >
                      <img src={project.logoUrl} alt="" />
                    </span>
                    <span className="project-copy">
                      <span className="project-meta">
                        <span>{project.category}</span>
                        <span>{project.sector}</span>
                      </span>
                      <h3>{project.shortName}</h3>
                      <p className="project-names">
                        {project.fullName} · {project.nameZh}
                      </p>
                      <p className="project-summary">{project.summary}</p>
                    </span>
                    <span className="project-chevron" aria-hidden="true">
                      <ChevronDown size={18} />
                    </span>
                  </button>
                  <div
                    className={`accordion-panel ${isOpen ? "is-open" : ""}`}
                    id={panelId}
                  >
                    <div className="accordion-panel-inner">
                      <div className="project-detail" aria-hidden={!isOpen}>
                        <div className="project-detail-body">
                          <ul className="project-highlights">
                            {project.highlights.map((highlight) => (
                              <li key={highlight}>{highlight}</li>
                            ))}
                          </ul>
                          <div className="tag-list">
                            {project.technologies.map((technology) => (
                              <span key={technology}>{technology}</span>
                            ))}
                          </div>
                          <a
                            className="project-link"
                            href={project.officialWebsite}
                            target="_blank"
                            rel="noreferrer"
                            tabIndex={isOpen ? undefined : -1}
                          >
                            Visit organisation <ArrowUpRight size={15} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {visibleProjects.length === 0 && (
            <div className="project-empty">
              <p>No organisations match that search.</p>
              <button
                className="filter-reset"
                type="button"
                onClick={() => {
                  setProjectQuery("");
                  setActiveSector("All");
                }}
              >
                Show all organisations
              </button>
            </div>
          )}
        </section>

        <section
          className="contact-section section-frame"
          id="contact"
          data-section
        >
          <div className="contact-grid">
            <div className="contact-copy reveal">
              <div className="section-label">
                <span>05</span> Start a conversation
              </div>
              <h2>
                Have a good
                <br />
                <em>idea?</em>
              </h2>
              <p>
                Tell me what you are building, fixing or figuring out. I am
                always open to thoughtful conversations and well-scoped work.
              </p>
              <div className="contact-details">
                <a href="mailto:lauchunleung1997@yahoo.com.hk">
                  <Mail size={18} />
                  <span>lauchunleung1997@yahoo.com.hk</span>
                </a>
                <span>
                  <MapPin size={18} />
                  <span>Hong Kong, New Territories</span>
                </span>
              </div>
              <div className="social-links">
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="mailto:lauchunleung1997@yahoo.com.hk"
                  aria-label="Email Derek"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
            <form
              className="contact-form reveal reveal-delay-1"
              onSubmit={handleSubmit}
            >
              <div className="form-row">
                <label htmlFor="name">Your name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Jane Smith"
                  required
                />
              </div>
              <div className="form-row">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="jane@company.com"
                  required
                />
              </div>
              <div className="form-row">
                <label htmlFor="message">Tell me a little about it</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="A new product, an old problem..."
                  required
                />
              </div>
              <button
                className="button button-primary form-button"
                type="submit"
                disabled={formState === "sending" || formState === "sent"}
              >
                {formState === "sent" ? (
                  <>
                    <Check size={17} />
                    <span>Message ready to send</span>
                  </>
                ) : formState === "sending" ? (
                  <>
                    <span>Preparing...</span>
                  </>
                ) : (
                  <>
                    <span>Send message</span>
                    <Send size={16} />{" "}
                  </>
                )}
              </button>
              <p className="form-status" aria-live="polite">
                {formState === "sent"
                  ? "Thanks. Please use the email link above to complete the conversation."
                  : "I usually reply within 1-2 working days."}
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer section-frame">
        <a className="brand" href="#home">
          <span className="brand-mark">DL</span>
          <span className="brand-name">
            Derek Lau<span>.</span>
          </span>
        </a>
        <a className="back-top" href="#home" aria-label="Back to top">
          <ArrowDown size={17} />
        </a>
      </footer>
    </div>
  );
}

export default App;
