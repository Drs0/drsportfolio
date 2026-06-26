import { getSocialsWithIconContent } from "@/components/ui/Socials";
import { ContactForm } from "@/components/ui/ContactForm";
import { FloatingNav } from "@/components/ui/FloatingNav";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const skillGroups = [
  {
    title: "Languages",
    icon: "terminal",
    tone: "primary",
    items: ["PHP", "Python", "C#", "JavaScript", "SQL"],
  },
  {
    title: "Frameworks & Libraries",
    icon: "layers",
    tone: "secondary",
    items: [
      "WordPress",
      "Laravel",
      "Django",
      "React.js",
      "FastAPI",
      "Node.js",
    ],
  },
  {
    title: "Tools & Environment",
    icon: "construction",
    tone: "tertiary",
    items: [
      "Docker",
      "Git",
      "MySQL",
      "MongoDB",
      "PostgreSQL",
      "Visual Studio",
      "Android Studio",
      "XAMPP",
      "VS Code",
      "Cursor",
      "Gemini"
    ],
  },
];

const experience = [
  {
    title: "WordPress Developer",
    company: "WEBPICK, Marrakech",
    period: "May 2023 - December 2025",
    bullets: [
      "Developed 10+ custom WordPress themes and plugins.",
      "Resolved PHP and JavaScript issues.",
      "Applied on-site SEO recommendations and performance optimizations.",
      "Created 2+ Chrome extensions.",
      "Collaborated with clients and cross-functional teams to meet tight deadlines.",
      "Mentored and supervised 2 interns.",
    ],
  },
  {
    title: "Email Deliverability Specialist (Mailer)",
    company: "DMS, Marrakech",
    period: "November 2022 - April 2023",
    bullets: [
      "Managed email deliverability using SPF, DKIM, and DMARC.",
      "Designed marketing email templates.",
      "Performed server warming and reputation management.",
      "Improved campaign performance and inbox placement rates.",
    ],
  },
];

const projects = [
  {
    title: "Car Loan Management System",
    tag: "WordPress",
    visual: "loan",
    url: "",
    bullets: [
      "Developed a custom WordPress plugin for vehicle financing.",
      "Implemented Custom Post Types, Meta Boxes, business workflows, and user data management.",
      "Centralized vehicle and loan request management.",
      "Automated financing application tracking.",
    ],
    chips: ["Custom Post Types", "Meta Boxes", "Workflow Automation"],
  },
  {
    title: "Clinic Management Application",
    tag: "Full-Stack",
    visual: "clinic",
    url: "",
    bullets: [
      "Designed and developed a management dashboard for a small clinic.",
      "Managed patients, consultations, prescriptions, staff, payments, and analytics.",
      "Implemented object-oriented architecture and medical workflow management.",
    ],
    chips: ["OOP Architecture", "Analytics", "Medical Workflows"],
  },
  {
    title: "Biba Magazine",
    tag: "WordPress Contribution",
    visual: "media",
    url: "https://www.bibamagazine.fr/",
    bullets: [
      "Contributed to a production WordPress media site built on a shared Reworld Media theme system.",
      "Worked on theme maintenance, layout adjustments, SEO-oriented updates, and production bug fixes.",
    ],
    chips: ["WordPress", "PHP", "JavaScript", "SEO"],
  },
  {
    title: "Telestar",
    tag: "WordPress Contribution",
    visual: "media",
    url: "https://www.telestar.fr/",
    bullets: [
      "Supported a high-content WordPress publication with theme-level fixes and front-end refinements.",
      "Helped maintain responsive templates and resolve production issues within an existing parent theme.",
    ],
    chips: ["WordPress", "Theme Maintenance", "Responsive UI"],
  },
  {
    title: "Psychologies",
    tag: "WordPress Contribution",
    visual: "media",
    url: "https://www.psychologies.com/",
    bullets: [
      "Worked on a large WordPress editorial website using a shared production theme architecture.",
      "Handled content-template updates, styling fixes, and quality improvements for live pages.",
    ],
    chips: ["WordPress", "Editorial Site", "CSS"],
  },
  {
    title: "Science & Vie",
    tag: "WordPress Contribution",
    visual: "media",
    url: "https://www.science-et-vie.com/",
    bullets: [
      "Contributed to WordPress maintenance for a public science media site with heavy editorial content.",
      "Worked on bug fixes, layout polish, and technical updates inside an inherited theme codebase.",
    ],
    chips: ["WordPress", "PHP", "Production Fixes"],
  },
  {
    title: "ZDNET France",
    tag: "WordPress Contribution",
    visual: "media",
    url: "https://www.zdnet.fr/",
    bullets: [
      "Supported a technology publication running on WordPress through theme and front-end maintenance.",
      "Worked on production refinements, compatibility fixes, and content presentation improvements.",
    ],
    chips: ["WordPress", "JavaScript", "Maintenance"],
  },
];

const locationMapUrl =
  "https://www.google.com/maps?q=31.5883155%2C-8.0441318&z=18&output=embed";

export default async function Home() {
  const socials = await getSocialsWithIconContent();

  return (
    <div className="portfolio-shell">
      <header className="top-appbar">
        <div className="top-appbar__inner">
          <a className="brand-mark" href="#about" aria-label="Go to home">
            <span className="material-symbols" aria-hidden="true">
              terminal
            </span>
            <strong>Abderrahman Ait Taleb</strong>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#about">Home</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a
              className="nav-download"
              href="/abderrahman-ait-taleb-cv.pdf"
              download
            >
              <span className="material-symbols" aria-hidden="true">
                download
              </span>
              CV
            </a>
            <a className="nav-contact" href="#contact">
              Contact
            </a>
          </nav>
          <div className="header-actions">
            <ThemeToggle />
            <a className="top-mail" href="#contact" aria-label="Contact Abderrahman">
              <span className="material-symbols" aria-hidden="true">
                mail
              </span>
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section" id="about">
          <div className="hero-copy">
            <div className="available">
              <div className="availability">
                <span aria-hidden="true" />
                Available for hire
              </div>
              <div className="availability remote">
                <span aria-hidden="true" />
                Open to Remote Opportunities
              </div>
            </div>
            <p className="role-pill">Full-Stack Developer | Freelancer</p>
            <h1>
              Building Scalable <span>Digital Solutions</span> with Technical
              Precision
            </h1>
            <p>
              Results-driven Full-Stack Developer specializing in robust
              architectures, custom WordPress systems, Laravel backends, email
              deliverability, SEO, and high-performance applications. Based in
              Marrakech, Morocco.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="#contact">
                <span className="material-symbols" aria-hidden="true">
                  mail
                </span>
                Contact Me
              </a>
              <a className="button-secondary" href="#projects">
                View Work
              </a>
            </div>
            <div className="hero-meta" aria-label="Profile details">
              <span>
                <span className="material-symbols" aria-hidden="true">
                  location_on
                </span>
                Marrakech, Morocco
              </span>
              <span>
                <span className="material-symbols" aria-hidden="true">
                  mail
                </span>
                abderrahman.aittaaleb@gmail.com
              </span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Developer portrait inspired by the design mockup">
            <div className="portrait-frame">
              <div className="portrait-terminal">
                {socials.map((social) => (
                  <div className="social-network" key={social.name}>
                    <a
                      className="socials"
                      href={social.link}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <span className={`socialIcon-${social.name}`}>
                        <span
                          aria-label={social.name}
                          className="socialIcon"
                          dangerouslySetInnerHTML={{ __html: social.iconContent }}
                          role="img"
                        />
                      </span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="summary-section section-pad">
          <article className="summary-card">
            <h2>
              <span className="material-symbols" aria-hidden="true">
                description
              </span>
              Professional Summary
            </h2>
            <p>
              Results-driven Full-Stack Developer with experience in PHP,
              WordPress, Laravel, Java, Docker, and email deliverability
              technologies (SPF, DKIM, DMARC). Skilled in developing WordPress
              themes and plugins, creating marketing email campaigns, mentoring
              interns, and implementing SEO and performance optimizations.
            </p>
          </article>
          <article className="connect-card">
            <h3>Let&apos;s Connect</h3>
            <p>Ready to bring your next project to life.</p>
            <a href="#contact">
              Contact Me
              <span className="material-symbols" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </article>
        </section>

        <section className="section-pad skills-section" id="skills">
          <div className="section-title">
            <h2>Technical Skills</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className={`skill-panel skill-panel--${group.tone}`} key={group.title}>
                <h3>
                  <span className="material-symbols" aria-hidden="true">
                    {group.icon}
                  </span>
                  {group.title}
                </h3>
                <ul className="chip-list" aria-label={group.title}>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section-pad experience-section" id="experience">
          <div className="section-title section-title--left">
            <h2>Professional Experience</h2>
          </div>
          <div className="timeline">
            {experience.map((job, index) => (
              <article className="timeline-item" key={job.title}>
                <div className="timeline-card">
                  <h3>{job.title}</h3>
                  <p>{job.company}</p>
                  <span>{job.period}</span>
                </div>
                <ul className={index === 1 ? "timeline-list timeline-list--right" : "timeline-list"}>
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section-pad projects-section" id="projects">
          <div className="section-title">
            <h2>Selected Work & Contributions</h2>
            <p>Personal projects and production WordPress contributions.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-panel" key={project.title}>
                <div className={`project-media project-media--${project.visual}`}>
                  <span>{project.tag}</span>
                  <div className="dashboard-card dashboard-card--one" />
                  <div className="dashboard-card dashboard-card--two" />
                  <div className="dashboard-card dashboard-card--three" />
                </div>
                <div className="project-body">
                  <h3>
                    {project.url ? (
                      <a href={project.url} target="_blank" rel="noreferrer">
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <ul>
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <div className="project-chips">
                    {project.chips.map((chip) => (
                      <span key={chip}>{chip}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-pad education-section" id="education">
          <div className="education-grid">
            <article className="education-panel">
              <h2>Education</h2>
              <div className="education-entry">
                <span>September 2020 - July 2022</span>
                <h3>Professional Diploma in Software Development</h3>
                <p>OFPPT - ISGI</p>
              </div>
              <div className="education-entry">
                <span>June 2019</span>
                <h3>Baccalaureate in Life and Earth Sciences (SVT)</h3>
                <p>El Maghreb El Arabi High School</p>
              </div>
            </article>
            <article className="location-panel">
              <h2>Location</h2>
              <p>
                <span className="material-symbols" aria-hidden="true">
                  location_on
                </span>
                Marrakech, Morocco
              </p>
              <iframe
                className="location-map"
                src={locationMapUrl}
                title="Map showing Marrakech, Morocco"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <h2>Let&apos;s Connect</h2>
          <p>
            Ready to bring your next digital project to life with precision and
            expertise.
          </p>
          <ContactForm />
        </section>
      </main>

      <footer className="portfolio-footer">
        <p>© 2026 Abderrahman Ait Taleb. Built with Technical Precision.</p>
        <nav aria-label="Footer links">
          <a href="https://github.com/Drs0" target="__blank">GitHub</a>
          <a href="https://www.linkedin.com/in/abderrahman-ait-taleb-7b0912273/" target="__blank">LinkedIn</a>
          <a href="#contact">Contact</a>
        </nav>
      </footer>

      <FloatingNav />
    </div>
  );
}
