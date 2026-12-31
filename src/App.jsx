import { useState } from "react";
import "./App.css";
import profileImage from "./assets/ashim-profile.png";

const affiliations = [
  {
    number: "01",
    category: "Current Role",
    title: "Software Engineer",
    organization: "NGM Group",
    dates: "August 2025 — Present",
  },
  {
    number: "02",
    category: "Education",
    title: "Master of IT",
    organization: "King's Own Institute",
    dates: "Graduated",
  },
  {
    number: "03",
    category: "Leadership",
    title: "Associate Team Lead",
    organization: "Info Developers Pvt. Ltd.",
    dates: "August 2022 — February 2023",
  },
  {
    number: "04",
    category: "Engineering",
    title: "Senior Software Engineer",
    organization: "Info Developers Pvt. Ltd.",
    dates: "August 2020 — August 2022",
  },
  {
    number: "05",
    category: "Engineering",
    title: "Software Engineer",
    organization: "Sarvanam Software Pvt. Ltd.",
    dates: "July 2017 — December 2020",
  },
  {
    number: "06",
    category: "Community",
    title: "Microsoft Student Partner",
    organization: "Microsoft Innovation Center Nepal",
    dates: "July 2015 — June 2016",
  },
  {
    number: "07",
    category: "Freelance",
    title: "Web Developer",
    organization: "Freelancer",
    dates: "October 2013 onwards",
  },
];

const skills = [
  { name: ".NET Core", level: 80, badge: ".N", category: "Backend" },
  { name: "ReactJs", level: 80, badge: "R", category: "Frontend" },
  { name: "ASP.NET MVC", level: 70, badge: "M", category: "Backend" },
  { name: "SQL Server", level: 75, badge: "SQL", category: "Database" },
  { name: "C#", level: 75, badge: "C#", category: "Language" },
  { name: "Azure", level: 60, badge: "Az", category: "Cloud" },
  { name: "PHP", level: 75, badge: "php", category: "Backend" },
  { name: "MySQL", level: 80, badge: "My", category: "Database" },
  { name: "WordPress", level: 75, badge: "W", category: "CMS" },
  { name: "MODX", level: 70, badge: "Mx", category: "CMS" },
  { name: "TypeScript", level: 80, badge: "TS", category: "Language" },
];

const services = [
  {
    number: "01",
    title: "Software Development",
    icon: "⌘",
    description:
      "Purpose-built software applications designed around the way your business works.",
  },
  {
    number: "02",
    title: "Web Design / Development",
    icon: "▤",
    description:
      "Modern websites that help businesses stand out and compete online.",
  },
  {
    number: "03",
    title: "Graphic Design",
    icon: "✧",
    description:
      "Visual concepts shaped into polished, distinctive creative work.",
  },
  {
    number: "04",
    title: "Domain Registration",
    icon: "◎",
    description:
      "Help finding and registering a domain that fits your brand and needs.",
  },
  {
    number: "05",
    title: "Web Hosting",
    icon: "▱",
    description:
      "Hosting options with useful features such as backups and room to grow.",
  },
  {
    number: "06",
    title: "Digital Advertising",
    icon: "↗",
    description:
      "Campaign support for social media, Google advertising, and online payments.",
  },
];

const projects = [
  {
    number: "01",
    name: "Skills Connect International",
    url: "https://skillsconnectinternational.com.au/",
    domain: "skillsconnectinternational.com.au",
    category: "Corporate & Care",
    summary:
      "International education and career advisory platform built for clear student pathways and inquiries.",
    tags: ["Web Design", "CMS", "Responsive"],
    style: "project-purple",
    visual: "education",
    initials: "SC",
  },
  {
    number: "02",
    name: "iCare NQ",
    url: "https://icarenq.com.au/",
    domain: "icarenq.com.au",
    category: "Corporate & Care",
    summary:
      "Accessible healthcare and NDIS support website designed for clarity, trust, and fast contact.",
    tags: ["Healthcare", "Accessibility", "WordPress"],
    style: "project-blue",
    visual: "care",
    initials: "iC",
  },
  {
    number: "03",
    name: "Nepal Trekking Operators",
    url: "https://www.nepaltrekkingtouroperators.com/",
    domain: "nepaltrekkingtouroperators.com",
    category: "Travel & Trekking",
    summary:
      "Tour operator directory and itinerary showcase connecting travelers with Himalayan trekking routes.",
    tags: ["Tourism", "Itineraries", "SEO"],
    style: "project-orange",
    visual: "mountains",
    initials: "NT",
  },
  {
    number: "04",
    name: "Spring Rain Adventure",
    url: "http://www.springrainadventure.com/",
    domain: "springrainadventure.com",
    category: "Travel & Trekking",
    summary:
      "Adventure travel portal featuring curated trek packages, trip highlights, and booking inquiries.",
    tags: ["Travel Portal", "Custom UI", "Booking"],
    style: "project-green",
    visual: "adventure",
    initials: "SR",
  },
  {
    number: "05",
    name: "View Nepal Treks & Expedition",
    url: "http://viewnepaltreks.com/",
    domain: "viewnepaltreks.com",
    category: "Travel & Trekking",
    summary:
      "Expedition and trekking showcase with structured route guides and seasonal travel information.",
    tags: ["Expedition", "CMS", "Responsive"],
    style: "project-teal",
    visual: "hiking",
    initials: "VN",
  },
  {
    number: "06",
    name: "Adventure Land Nepal",
    url: "https://www.nepaltourinformation.com/",
    domain: "nepaltourinformation.com",
    category: "Travel & Trekking",
    summary:
      "Destination guide and tour catalog helping visitors explore cultural and mountain experiences.",
    tags: ["Tour Catalog", "SEO", "Web App"],
    style: "project-rose",
    visual: "travel",
    initials: "AL",
  },
  {
    number: "07",
    name: "Himalayas Trips",
    url: "http://himalayastrips.com/",
    domain: "himalayastrips.com",
    category: "Travel & Trekking",
    summary:
      "Clean, conversion-focused trekking website built for effortless trip discovery and inquiry.",
    tags: ["Trekking", "Lead Gen", "Responsive"],
    style: "project-indigo",
    visual: "expedition",
    initials: "HT",
  },
  {
    number: "08",
    name: "Gaia Holiday Home",
    url: "https://gaiaholidayhome.com/",
    domain: "gaiaholidayhome.com",
    category: "Hospitality & Lab",
    summary:
      "Boutique hospitality website highlighting rooms, local charm, and direct guest reservations.",
    tags: ["Hospitality", "Booking", "Brand UI"],
    style: "project-sand",
    visual: "holiday",
    initials: "GH",
  },
  {
    number: "09",
    name: "Coming Soon",
    domain: "in-development.local",
    category: "Hospitality & Lab",
    summary:
      "A new full-stack web experience currently in design and engineering. Stay tuned for launch.",
    tags: ["React", ".NET Core", "In Progress"],
    style: "project-slate",
    visual: "coming",
    initials: "…",
  },
];

const projectCategories = [
  "All",
  "Corporate & Care",
  "Travel & Trekking",
  "Hospitality & Lab",
];

const articles = [
  {
    number: "01",
    title: "Building lightweight services with ASP.NET Core 6",
    url: "https://www.ravikandel.com.np/building-lightweight-services-in-asp-net-core-6/",
  },
  {
    number: "02",
    title: "Encrypting and decrypting connection strings in Web.config",
    url: "https://www.ravikandel.com.np/encrypt-and-decrypt-connection-string-in-web-config/",
  },
  {
    number: "03",
    title: "Coder, programmer, developer, or engineer: what’s the difference?",
    url: "https://www.ravikandel.com.np/difference-between-a-coder-programmer-developer-and-engineer/",
  },
  {
    number: "04",
    title: "Hosting a custom domain on Azure",
    url: "https://www.ravikandel.com.np/how-to-host-your-customcountry-level-top-level-domain-in-azure/",
  },
  {
    number: "05",
    title: "Setting up a custom domain for Azure App Service",
    url: "https://www.ravikandel.com.np/configuring-a-custom-domain-name-in-azure-app-service/",
  },
  {
    number: "06",
    title: "Buying a top-level domain through Microsoft Azure",
    url: "https://www.ravikandel.com.np/how-to-buy-a-top-level-domain-from-microsoft-azure/",
  },
];

function SectionHeading({
  indexNumber,
  indexLabel,
  eyebrow,
  children,
  description,
}) {
  return (
    <>
      {indexNumber && (
        <div className="section-index">
          {indexNumber} <span>/</span> {indexLabel}
        </div>
      )}
      <div className="section-heading">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{children}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
    </>
  );
}

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedProject, setExpandedProject] = useState(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Ashim Shrestha, home">
          Ashim Shrestha<span>.</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#affiliation">Affiliation</a>
          <a href="#skills">Skills</a>
          <a href="#services">Services</a>
          <a href="#work">Portfolio</a>
          <a href="#blog">Blog</a>
          <a className="nav-cta" href="#contact">
            Contact <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow hero-location">
              <span className="location-dot" />
              FROM NEPAL
            </p>
            <h1>
              I&apos;m Ashim
              <br />
              <span>Shrestha.</span>
            </h1>
            <p className="hero-role">Full Stack Developer</p>
            <p className="hero-description">
              A technology enthusiast, evangelist, and explorer. I&apos;m also
              keenly interested in photography and finding new perspectives on
              the world.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-quiet" href="#contact">
                Start a project <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-resource-links">
              <a
                href="https://www.ravikandel.com.np/blog"
                target="_blank"
                rel="noreferrer"
              >
                Explore blogs <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://www.ravikandel.com.np/unicode/unicode.php"
                target="_blank"
                rel="noreferrer"
              >
                Nepali Unicode <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-footnote">
              <span className="hero-footnote-line" />
              ENTHUSIAST · EVANGELIST · EXPLORER
            </div>
          </div>

          <div className="hero-art">
            <div className="art-glow" />
            <img
              src={profileImage}
              alt="Ashim Shrestha"
              className="hero-profile"
            />
          </div>
          <a href="#about" className="scroll-cue">
            SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section className="about section-wrap" id="about">
          <SectionHeading
            indexNumber="01"
            indexLabel="ABOUT ME"
            eyebrow="A LITTLE ABOUT ME"
          >
            When creativity <span>meets possibility.</span>
          </SectionHeading>
          <div className="about-layout">
            <div className="about-copy card-surface">
              <span className="card-kicker">INTRODUCTION</span>
              <h3>Hello, I&apos;m Ashim Shrestha.</h3>
              <p>
                I&apos;m a professional Full Stack Developer who enjoys
                translating complex ideas into refined digital products. I
                focus on delivering work that fits the client&apos;s goals,
                schedule, and budget.
              </p>
              <p>
                Away from development, I find myself thinking about the
                universe&apos;s unanswered questions and the possibility of
                life on Mars. Give me an idea and my imagination is already
                exploring where it might lead.
              </p>
              <a className="text-link" href="#contact">
                Let&apos;s start a project <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="stats">
              <div className="stat-card">
                <span className="stat-label">EXPERIENCE</span>
                <h3>6+</h3>
                <p>Years building software &amp; web products</p>
              </div>
              <div className="stat-card">
                <span className="stat-label">CLIENTS</span>
                <h3>More</h3>
                <p>Happy clients across industries</p>
              </div>
              <div className="stat-card">
                <span className="stat-label">DELIVERY</span>
                <h3>50+</h3>
                <p>Projects completed end-to-end</p>
              </div>
            </div>
          </div>
        </section>

        <section className="journey section-wrap" id="affiliation">
          <SectionHeading
            indexNumber="02"
            indexLabel="MY AFFILIATION"
            description="A selection of the roles, study, and communities that have shaped my career."
          >
            Experience &amp; <span>education.</span>
          </SectionHeading>
          <div className="journey-list">
            {affiliations.map((item) => {
              const isCurrent = item.category === "Current Role";
              const isEducation = item.category === "Education";

              return (
                <article
                  className={`journey-item${isCurrent ? " is-current" : ""}${
                    isEducation ? " is-education" : ""
                  }`}
                  key={item.number}
                >
                  <div className="journey-frame-top">
                    <span className="journey-number">{item.number}</span>
                    <span className="journey-badge">{item.category}</span>
                    <span className="journey-label">{item.dates}</span>
                  </div>
                  <div className="journey-body">
                    <h3>{item.title}</h3>
                    <p>{item.organization}</p>
                  </div>
                  <div className="journey-frame-foot">
                    <span>
                      {isEducation ? "Academic Degree" : "Career Milestone"}
                    </span>
                    <span className="journey-symbol" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="skills section-wrap" id="skills">
          <SectionHeading
            indexNumber="03"
            indexLabel="MY SKILLS"
            description="A selection of technologies and tools I work with across software, web, and cloud development."
          >
            Smart, driven, <span>ready for a challenge.</span>
          </SectionHeading>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.name}>
                <span className="skill-icon" aria-hidden="true">
                  {skill.badge}
                </span>
                <div className="skill-content">
                  <div className="skill-info">
                    <div>
                      <span className="skill-category">{skill.category}</span>
                      <strong>{skill.name}</strong>
                    </div>
                    <span className="skill-percent">{skill.level}%</span>
                  </div>
                  <div
                    className="skill-bar"
                    role="progressbar"
                    aria-label={skill.name}
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-valuenow={skill.level}
                  >
                    <div
                      className="skill-progress"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="services section-wrap" id="services">
          <SectionHeading
            indexNumber="04"
            indexLabel="SERVICES"
            description="From a new website to a wider digital presence, here's how I can help move your next project forward."
          >
            Helping your next <span>project take shape.</span>
          </SectionHeading>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <span className="service-number">{service.number}</span>
                <div className="service-icon" aria-hidden="true">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-rule" />
              </article>
            ))}
          </div>
        </section>

        <section className="work section-wrap" id="work">
          <SectionHeading
            indexNumber="05"
            indexLabel="BEST WORKS"
            description="A selection of websites and projects created for clients across different fields."
          >
            Selected <span>projects.</span>
          </SectionHeading>
          <div className="work-toolbar">
            <div className="work-filters" role="tablist" aria-label="Filter projects by category">
              {projectCategories.map((category) => {
                const count =
                  category === "All"
                    ? projects.length
                    : projects.filter((p) => p.category === category).length;
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`filter-pill${isActive ? " is-active" : ""}`}
                    onClick={() => setActiveCategory(category)}
                  >
                    <span>{category}</span>
                    <small>{count}</small>
                  </button>
                );
              })}
            </div>
            <span className="work-count">
              Showing <b>{filteredProjects.length}</b> of {projects.length} projects
            </span>
          </div>
          <div className="project-grid" aria-label="Selected projects">
            {filteredProjects.map((project) => {
              const isExpanded = expandedProject === project.number;
              const toggleCard = () =>
                setExpandedProject(isExpanded ? null : project.number);

              return (
                <article
                  className={`project-card${isExpanded ? " is-expanded" : ""}`}
                  key={project.number}
                >
                  <button
                    type="button"
                    className="project-trigger"
                    aria-expanded={isExpanded}
                    onClick={toggleCard}
                  >
                    <div
                      className={`project-art ${project.style} project-${project.visual}`}
                    >
                      <span className="project-number">{project.number}</span>
                      <div className="preview-window" aria-hidden="true">
                        <div className="preview-bar">
                          <div className="preview-dots">
                            <i />
                            <i />
                            <i />
                          </div>
                          <span className="preview-url">{project.domain}</span>
                        </div>
                        <div className="preview-content">
                          <div className="preview-copy">
                            <span className="preview-kicker">
                              {project.category.toUpperCase()}
                            </span>
                            <strong>{project.name}</strong>
                            <span className="preview-lines">
                              <i />
                              <i />
                            </span>
                            <span className="preview-button">Explore ↗</span>
                          </div>
                          <div className="preview-shape">
                            <span>{project.initials}</span>
                          </div>
                        </div>
                      </div>
                      <span className="project-art-arrow" aria-hidden="true">
                        {isExpanded ? "−" : "+"}
                      </span>
                    </div>

                    <div className="project-body">
                      <div className="project-meta">
                        <span className="project-type">{project.category}</span>
                        <span
                          className={`project-status${
                            project.url ? " is-live" : " is-upcoming"
                          }`}
                        >
                          <i aria-hidden="true" />
                          {project.url ? "Live" : "In Progress"}
                        </span>
                      </div>
                      <h3>{project.name}</h3>
                      <span className="project-toggle-hint">
                        {isExpanded ? "Hide details −" : "Click for details +"}
                      </span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="project-details">
                      <p className="project-summary">{project.summary}</p>
                      <div className="project-tags">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <div className="project-footer">
                        {project.url ? (
                          <a
                            className="project-cta"
                            href={project.url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Visit live website <span aria-hidden="true">↗</span>
                          </a>
                        ) : (
                          <span className="project-cta is-disabled">
                            Launching soon
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className="blog section-wrap" id="blog">
          <SectionHeading
            indexNumber="06"
            indexLabel="RECENT BLOG"
            description="Notes on software, development, and the technology I work with."
          >
            Thoughts, <span>experience &amp; ideas.</span>
          </SectionHeading>
          <div className="blog-list">
            {articles.map((article) => (
              <a
                className="blog-item"
                href={article.url}
                target="_blank"
                rel="noreferrer"
                key={article.number}
              >
                <span className="blog-number">{article.number}</span>
                <div className="blog-content">
                  <span className="blog-tag">TECH ARTICLE</span>
                  <h3>{article.title}</h3>
                </div>
                <span className="blog-action">Read article ↗</span>
              </a>
            ))}
          </div>
          <div className="blog-more">
            <a
              className="text-link"
              href="https://www.ravikandel.com.np/blog"
              target="_blank"
              rel="noreferrer"
            >
              More blogs <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-panel">
            <div className="contact-orb" aria-hidden="true">✳</div>
            <SectionHeading
              indexNumber="07"
              indexLabel="HAVE A PROJECT?"
              description="Send me a note and we can get started on your next project."
            >
              Let&apos;s start <span>something great.</span>
            </SectionHeading>
            <div className="contact-grid">
              <div className="contact-intro">
                <div className="contact-details">
                  <div>
                    <span>ADDRESS</span>
                    <p>Australia</p>
                  </div>
                  <div>
                    <span>EMAIL</span>
                    <a href="mailto:ravkdl@gmail.com">ravkdl@gmail.com</a>
                  </div>
                </div>
              </div>
              <form
                className="contact-form"
                action="mailto:ravkdl@gmail.com"
                method="POST"
                encType="text/plain"
              >
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="Name"
                  placeholder="Enter your name"
                  required
                />
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="Email"
                  placeholder="Enter your email"
                  required
                />
                <label htmlFor="contact-message">Tell me about your project</label>
                <textarea
                  id="contact-message"
                  name="Message"
                  placeholder="Share a few details..."
                  rows="4"
                  required
                />
                <label htmlFor="contact-check">2 + 2 = ?</label>
                <input
                  id="contact-check"
                  type="text"
                  name="Verification"
                  pattern="4"
                  title="Enter 4"
                  placeholder="Your answer"
                  required
                />
                <button type="submit">
                  Send Message <span aria-hidden="true">↗</span>
                </button>
              </form>
            </div>
            <span className="contact-watermark">ASHIM SHRESTHA · FULL STACK DEVELOPER</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#home" aria-label="Ashim Shrestha, home">
          Ashim Shrestha<span>.</span>
        </a>
        <div className="footer-socials" aria-label="Social profiles">
          <a href="https://twitter.com/ravikandel1" target="_blank" rel="noreferrer">X</a>
          <a href="https://www.facebook.com/ravi.kandel2" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://np.linkedin.com/in/ravikandel1" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://www.instagram.com/ravikandel2" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://github.com/ravikandel" target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <a className="footer-top" href="#home">
          BACK TO TOP <span aria-hidden="true">↑</span>
        </a>
        <div className="footer-bottom">
          <span>© 2013 — 2026 ASHIM SHRESTHA</span>
          <span>DESIGNED &amp; DEVELOPED WITH CARE</span>
          <a href="#home">NEPAL · 27°42&apos;N 85°19&apos;E</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
