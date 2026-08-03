"use client";

import { useLanguage } from "./ui/LanguageContext";
import { ContactForm } from "./ui/ContactForm";
import { FloatingNav } from "./ui/FloatingNav";
import { ThemeToggle } from "./ui/ThemeToggle";
import { LanguageToggle } from "./ui/LanguageToggle";
import { CvNavButton } from "./ui/CvNavButton";

interface SocialItem {
  name: string;
  link: string;
  iconContent: string;
}

interface PortfolioViewProps {
  socials: SocialItem[];
}

const skillGroups = [
  {
    key: "languages" as const,
    icon: "terminal",
    tone: "primary",
    items: ["PHP", "Python", "C#", "JavaScript", "SQL"],
  },
  {
    key: "frameworks" as const,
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
    key: "tools" as const,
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
      "Gemini",
    ],
  },
];

const projectsData = [
  {
    key: "carLoan" as const,
    visual: "loan",
    url: "",
    chips: ["Custom Post Types", "Meta Boxes", "Workflow Automation"],
  },
  {
    key: "clinic" as const,
    visual: "clinic",
    url: "",
    chips: ["OOP Architecture", "Analytics", "Medical Workflows"],
  },
  {
    key: "biba" as const,
    visual: "media",
    url: "https://www.bibamagazine.fr/",
    chips: ["WordPress", "PHP", "JavaScript", "SEO"],
  },
  {
    key: "telestar" as const,
    visual: "media",
    url: "https://www.telestar.fr/",
    chips: ["WordPress", "Theme Maintenance", "Responsive UI"],
  },
  {
    key: "psychologies" as const,
    visual: "media",
    url: "https://www.psychologies.com/",
    chips: ["WordPress", "Editorial Site", "CSS"],
  },
  {
    key: "scienceVie" as const,
    visual: "media",
    url: "https://www.science-et-vie.com/",
    chips: ["WordPress", "PHP", "Production Fixes"],
  },
  {
    key: "zdnet" as const,
    visual: "media",
    url: "https://www.zdnet.fr/",
    chips: ["WordPress", "JavaScript", "Maintenance"],
  },
];

const locationMapUrl =
  "https://www.google.com/maps?q=31.5883155%2C-8.0441318&z=18&output=embed";

export function PortfolioView({ socials }: PortfolioViewProps) {
  const { t } = useLanguage();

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
            <a href="#about">{t.nav.home}</a>
            <a href="#skills">{t.nav.skills}</a>
            <a href="#experience">{t.nav.experience}</a>
            <a href="#projects">{t.nav.projects}</a>
            <CvNavButton />
            <a className="nav-contact" href="#contact">
              {t.nav.contact}
            </a>
          </nav>
          <div className="header-actions">
            <LanguageToggle />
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
                {t.hero.availableForHire}
              </div>
              <div className="availability remote">
                <span aria-hidden="true" />
                {t.hero.openToRemote}
              </div>
            </div>
            <p className="role-pill">{t.hero.rolePill}</p>
            <h1>
              {t.hero.headlinePart1}
              <span>{t.hero.headlineHighlight}</span>
              {t.hero.headlinePart2}
            </h1>
            <p>{t.hero.description}</p>
            <div className="hero-actions">
              <a className="button-primary" href="#contact">
                <span className="material-symbols" aria-hidden="true">
                  mail
                </span>
                {t.hero.contactMe}
              </a>
              <a className="button-secondary" href="#projects">
                {t.hero.viewWork}
              </a>
            </div>
            <div className="hero-meta" aria-label="Profile details">
              <span>
                <span className="material-symbols" aria-hidden="true">
                  location_on
                </span>
                {t.hero.location}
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
              {t.summary.title}
            </h2>
            <p>{t.summary.body}</p>
          </article>
          <article className="connect-card">
            <h3>{t.summary.connectTitle}</h3>
            <p>{t.summary.connectDesc}</p>
            <a href="#contact">
              {t.summary.contactMe}
              <span className="material-symbols" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </article>
        </section>

        <section className="section-pad skills-section" id="skills">
          <div className="section-title">
            <h2>{t.skills.title}</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => {
              const groupTitle = t.skills[group.key];
              return (
                <article className={`skill-panel skill-panel--${group.tone}`} key={group.key}>
                  <h3>
                    <span className="material-symbols" aria-hidden="true">
                      {group.icon}
                    </span>
                    {groupTitle}
                  </h3>
                  <ul className="chip-list" aria-label={groupTitle}>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section-pad experience-section" id="experience">
          <div className="section-title section-title--left">
            <h2>{t.experience.title}</h2>
          </div>
          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-card">
                <h3>{t.experience.wpDev.title}</h3>
                <p>{t.experience.wpDev.company}</p>
                <span>{t.experience.wpDev.period}</span>
              </div>
              <ul className="timeline-list">
                {t.experience.wpDev.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>

            <article className="timeline-item">
              <div className="timeline-card">
                <h3>{t.experience.mailer.title}</h3>
                <p>{t.experience.mailer.company}</p>
                <span>{t.experience.mailer.period}</span>
              </div>
              <ul className="timeline-list timeline-list--right">
                {t.experience.mailer.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="section-pad projects-section" id="projects">
          <div className="section-title">
            <h2>{t.projects.title}</h2>
            <p>{t.projects.subtitle}</p>
          </div>
          <div className="projects-grid">
            {projectsData.map((project) => {
              const projectDataTrans = t.projects[project.key];
              return (
                <article className="project-panel" key={project.key}>
                  <div className={`project-media project-media--${project.visual}`}>
                    <span>{projectDataTrans.tag}</span>
                    <div className="dashboard-card dashboard-card--one" />
                    <div className="dashboard-card dashboard-card--two" />
                    <div className="dashboard-card dashboard-card--three" />
                  </div>
                  <div className="project-body">
                    <h3>
                      {project.url ? (
                        <a href={project.url} target="_blank" rel="noreferrer">
                          {projectDataTrans.title}
                        </a>
                      ) : (
                        projectDataTrans.title
                      )}
                    </h3>
                    <ul>
                      {projectDataTrans.bullets.map((bullet) => (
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
              );
            })}
          </div>
        </section>

        <section className="section-pad education-section" id="education">
          <div className="education-grid">
            <article className="education-panel">
              <h2>{t.education.title}</h2>
              <div className="education-entry cert-entry">
                <div className="education-entry__header">
                  <span>{t.education.certPeriod}</span>
                  <a
                    className="cert-link-badge"
                    href={t.education.certUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="material-symbols" aria-hidden="true">
                      verified
                    </span>
                    {t.education.certVerify}
                  </a>
                </div>
                <h3>{t.education.certTitle}</h3>
                <p className="cert-issuer">{t.education.certIssuer}</p>
                <p className="cert-details">{t.education.certDetails}</p>
              </div>

              <div className="education-entry">
                <span>{t.education.diplomaPeriod}</span>
                <h3>{t.education.diplomaTitle}</h3>
                <p>{t.education.diplomaSchool}</p>
              </div>
              <div className="education-entry">
                <span>{t.education.bacPeriod}</span>
                <h3>{t.education.bacTitle}</h3>
                <p>{t.education.bacSchool}</p>
              </div>
            </article>
            <article className="location-panel">
              <h2>{t.education.locationTitle}</h2>
              <p>
                <span className="material-symbols" aria-hidden="true">
                  location_on
                </span>
                {t.hero.location}
              </p>
              <iframe
                className="location-map"
                src={locationMapUrl}
                title={t.education.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <h2>{t.contact.title}</h2>
          <p>{t.contact.subtitle}</p>
          <ContactForm />
        </section>
      </main>

      <footer className="portfolio-footer">
        <p>{t.footer.copyright}</p>
        <nav aria-label="Footer links">
          <a href="https://github.com/Drs0" target="__blank">{t.footer.github}</a>
          <a href="https://www.linkedin.com/in/abderrahman-ait-taleb-7b0912273/" target="__blank">{t.footer.linkedin}</a>
          <a href="#contact">{t.footer.contact}</a>
        </nav>
      </footer>

      <FloatingNav />
    </div>
  );
}
