import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Menu,
  X,
  MapPin,
  Mail,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";
import "./style.css";
import { profileLinks, projects, skills, socialProfiles } from "./contents";
function ExternalLink({ href, children, className = "" }) {
  const isPlaceholder = !href || href.startsWith("YOUR_");
  return (
    <a
      className={className}
      href={isPlaceholder ? undefined : href}
      aria-disabled={isPlaceholder}
      onClick={isPlaceholder ? (event) => event.preventDefault() : undefined}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="grain" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">R</span>
          <span>Rahul<span className="brand-dot">.</span></span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#work" onClick={closeMenu}>Projects</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Contact <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" />
              FULL STACK DEVELOPER
              <span className="eyebrow-line" />
            </div>
            <h1>
              Hi, I'm Rahul<span className="period">.</span>
              <br />
              I build <em>web apps.</em>
            </h1>
            <p className="hero-intro">
              I’m a full-stack developer working mainly with React,
              TypeScript, Node.js, NestJS and Python. I enjoy building useful
              applications and figuring out how things work behind the
              interface.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                View my projects <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href="#about">
                More about me <ArrowDown size={15} />
              </a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={14} /> India · Open to opportunities</span>
              <span className="meta-separator">/</span>
              <span>Full-time · Remote</span>
            </div>
          </div>

          <div className="hero-profile" aria-label="Rahul profile monogram">
            <div className="profile-orbit orbit-one" />
            <div className="profile-orbit orbit-two" />
            <div className="profile-initial">R</div>
            <span className="profile-caption">RAHUL GAJABHINKAR</span>
            <span className="profile-side-note">DEVELOPER</span>
            <div className="profile-sticker">· CODE <br />· BUILD<br />· IMPROVE</div>
          </div>
          <a href="#about" className="scroll-cue"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-wrap" id="about">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="about-grid">
            <h2 className="section-title">A little about<br /><em>what I do.</em></h2>
            <div className="about-text">
              <p className="large-copy">
                I enjoy taking an idea and working through the details needed
                to make it a working application.
              </p>
              <p>
                I have experience across frontend and backend development —
                building React interfaces, creating APIs, working with
                databases and handling application access control.
              </p>
              <p>
                I’m currently looking for a software development role where
                I can contribute to real products, improve my engineering
                skills and work with a good team.
              </p>
            </div>
          </div>
          <div className="about-stats">
            <div><strong>React + TypeScript</strong><span>Frontend development</span></div>
            <div><strong>Node.js + NestJS + Python</strong><span>Backend development</span></div>
            <div><strong>1+ year</strong><span>Learning and building</span></div>
          </div>
        </section>

        <section className="experience section-wrap" id="experience">
          <div className="section-kicker">02 / EXPERIENCE</div>
          <div className="section-head">
            <h2 className="section-title">Where I've<br /><em>worked.</em></h2>
            <p>My professional experience and the kind of work I contributed to.</p>
          </div>
          <article className="experience-card">
            <div className="experience-top">
              <div>
                <span className="experience-label"><BriefcaseBusiness size={14} /> PROFESSIONAL EXPERIENCE</span>
                <h3>Full Stack Developer</h3>
                <p className="company-name">KognitoKube Pvt. Ltd.</p>
              </div>
              <span className="experience-period">Internship + Full-time</span>
            </div>
            <ul className="experience-points">
              <li>Built and maintained frontend features using React, TypeScript and Redux Toolkit.</li>
              <li>Developed REST APIs and backend functionality using Node.js, NestJS, TypeScript and Python.</li>
              <li>Worked with PostgreSQL, MongoDB, Redis and Prisma for application data.</li>
              <li>Implemented authentication and authorization using JWT and Casbin, including RBAC and ABAC.</li>
              <li>Used Docker and AWS services including SNS and SES during application development.</li>
            </ul>
            <div className="tags">
              {["React", "TypeScript", "Node.js", "NestJS", "Python", "PostgreSQL", "MongoDB", "Redis", "Docker"].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        </section>

        <section className="work section-wrap" id="work">
          <div className="section-kicker">03 / PROJECTS</div>
          <div className="section-head">
            <h2 className="section-title">Things I've<br /><em>worked on.</em></h2>
            <p>Personal work and projects I contributed to as part of a development team.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.number}>
                {/* <div>

                </div> */}
                <div className={`project-visual ${project.visual}`}>
                  <div className="visual-top"><span>{project.type}</span><span>{project.number}</span></div>
                  {project.visual === "gosh" && (
                    <div className="project-art">
                      <span className="art-wordmark">gosh<span>.</span></span>
                      <strong>Grocery-style<br /><em>meat shopping.</em></strong>
                      <span className="art-caption">PERSONAL PROJECT / IN PROGRESS</span>
                    </div>
                  )}
                  {project.visual === "million" && (
                    <div className="project-art million-art">
                      <span className="art-monogram">m.</span>
                      <strong>Survey<br />management</strong>
                      <div className="art-lines"><i /><i /><i /></div>
                      <span className="art-caption">WEB APPLICATION</span>
                    </div>
                  )}
                  {project.visual === "learn" && (
                    <div className="project-art">
                      <span className="art-monogram">a.</span>
                      <strong>Learning<br /><em>platform</em></strong>
                      <span className="art-caption">WEB APPLICATION</span>
                    </div>
                  )}
                </div>
                <div className="project-info">
                  <div className="project-number">{project.number} <span>—</span> {project.type}</div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <ExternalLink className="project-link" href={project.link}>
                    {project.linkText} <ArrowUpRight size={16} />
                  </ExternalLink>
                </div>
              </article>
            ))}
          </div>
        </section>


        {/* skills  */}
        <section className="skills section-wrap" id="skills">
          <div className="section-kicker">04 / TECHNICAL SKILLS</div>
          <div className="section-head">
            <h2 className="section-title">Technologies<br /><em>I work with.</em></h2>
            <p>These are the languages, frameworks and tools I've used in projects and professional work.</p>
          </div>
          <div className="skill-grid">
            {skills.map(({ icon: Icon, title, items }, index) => (
              <div className="skill-card" key={title}>
                <div className="skill-card-top"><span>0{index + 1}</span><Icon size={21} strokeWidth={1.5} /></div>
                <h3>{title}</h3>
                <p>{items}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="education section-wrap" id="education">
          <div className="section-kicker">05 / EDUCATION</div>
          <div className="education-layout">
            <h2 className="section-title">Education<span className="period">.</span></h2>
            <article className="education-card">
              <div className="education-icon"><GraduationCap size={23} /></div>
              <div>
                <span className="education-period">2021 — 2025</span>
                <h3>Bachelor of Technology</h3>
                <p>Computer Science and Information Technology</p>
                <strong>CVR College of Engineering</strong>
                <span className="education-score">CGPA: 7.86 / 10</span>
              </div>
            </article>
          </div>
        </section>

       {/* Social Profiles */}
        <section className="profiles section-wrap" id="profiles">
          <div className="section-kicker">06 / CODING PROFILES</div>
          <div className="section-head">
            <h2 className="section-title">Outside the<br /><em>day job.</em></h2>
            <p>I also spend time solving programming problems and working on personal code.</p>
          </div>
          <div className="profile-grid">
            {
              socialProfiles.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <ExternalLink key={idx} href={item.link} className="profile-card">
                    <div className="profile-card-icon"><Icon size={21} /></div>
                    <span className="profile-card-label">{item.label}</span>
                    <h3>{item.title}</h3>
                    <strong>{item.highlights}</strong>
                    <span className="profile-card-note">{item.note} <ArrowUpRight size={15} /></span>
                  </ExternalLink>
                )
              })
            }
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-inner">
            <div className="section-kicker">07 / CONTACT</div>
            <div className="contact-layout">
              <div>
                <h2>Let's talk<br /><em>about work.</em></h2>
                <p>
                  I'm looking for full-stack, backend or frontend development
                  opportunities. If you think I could be a fit for your team,
                  feel free to reach out.
                </p>
              </div>
              
              <div className="contact-actions">
                <ExternalLink className="contact-cta" href={profileLinks.linkedin}>
                  <span>CONNECT ON LINKEDIN</span><Linkedin size={22} /><ArrowUpRight className="contact-arrow" size={24} />
                </ExternalLink>
                <ExternalLink className="contact-cta" href={profileLinks.email.startsWith("YOUR_") ? profileLinks.email : `mailto:${profileLinks.email}`}>
                  <span>SEND AN EMAIL</span><Mail size={22} /><ArrowUpRight className="contact-arrow" size={24} />
                </ExternalLink>
              </div>
            </div>
            <div className="contact-bottom">
              <span>Open to full-time roles and remote opportunities.</span>
              <div className="socials">
                <ExternalLink href={profileLinks.github} aria-label="GitHub"><Github size={18} /></ExternalLink>
                <ExternalLink href={profileLinks.linkedin} aria-label="LinkedIn"><Linkedin size={18} /></ExternalLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);