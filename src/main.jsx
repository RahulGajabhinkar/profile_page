import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Database, Layers3, Terminal, MapPin, Sparkles } from 'lucide-react';
import './style.css';

const projects = [
  {
    number: '01', name: 'Gosh', type: 'E-commerce · Product build',
    description: 'A premium meat-commerce experience designed around a simple customer journey — from browsing curated products to a smooth checkout.',
    stack: ['React', 'JavaScript', 'NestJS', 'PostgreSQL', 'Prisma'],
    visual: 'gosh', label: 'COMMERCE / 2026',
    link: '#contact'
  },
  {
    number: '02', name: 'Millionmaker', type: 'Full-stack · Production',
    description: 'A survey platform with role-aware access control, secure APIs, scheduled jobs and reliable data flows across multiple services.',
    stack: ['React', 'NestJS', 'TypeScript', 'PostgreSQL', 'Redis'],
    visual: 'million', label: 'PLATFORM / 2026',
    link: '#contact'
  },
  {
    number: '03', name: 'AsknLearn', type: 'Full-stack · Learning platform',
    description: 'A learning-focused application connecting a responsive React interface with a Python backend and role-based authentication.',
    stack: ['React', 'Vite', 'FastAPI', 'Python', 'Keycloak'],
    visual: 'learn', label: 'EDTECH / 2026',
    link: '#contact'
  }
];

const skills = [
  { icon: Code2, title: 'Frontend', items: 'React · JavaScript · TypeScript · Redux Toolkit · Tailwind CSS' },
  { icon: Terminal, title: 'Backend', items: 'NestJS · Node.js · Python · FastAPI · REST APIs' },
  { icon: Database, title: 'Data & Storage', items: 'PostgreSQL · MongoDB · Redis · Prisma ORM' },
  { icon: Layers3, title: 'Tools & Practices', items: 'Docker · Git · AWS SNS / SES · RBAC / ABAC' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <>
    <div className="grain" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">R</span><span>rahul<span className="brand-dot">.</span></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        <a href="#about" onClick={closeMenu}>About</a><a href="#work" onClick={closeMenu}>Work</a><a href="#skills" onClick={closeMenu}>Skills</a>
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-line"/></div>
          <h1>Building digital<br/><em>things that</em> matter<span className="period">.</span></h1>
          <p className="hero-intro">Hey, I'm <strong>Rahul Gajabhinkar</strong> — a full stack developer who enjoys turning complex problems into clear, useful products.</p>
          <div className="hero-actions"><a className="button button-dark" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="text-link" href="#about">A little about me <ArrowDown size={15}/></a></div>
          <div className="hero-meta"><span><MapPin size={14}/> India · Open to remote</span><span className="meta-separator">/</span><span>React · Node · Python</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract developer illustration">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
          <div className="art-card card-back"><span className="tiny-label">CURRENTLY BUILDING</span><div className="mini-bars"><i/><i/><i/><i/><i/></div><span className="mono">ideas → interfaces</span></div>
          <div className="art-card code-card"><div className="window-dots"><i/><i/><i/></div><div className="code-lines"><span className="code-muted">01</span><span><b>const</b> developer = {'{'}</span><span className="indent"><b>name:</b> <i>'Rahul'</i>,</span><span className="indent"><b>focus:</b> <i>'Full stack'</i>,</span><span className="indent"><b>mindset:</b> <i>'Build & learn'</i></span><span>{'}'};</span></div><div className="code-footer"><span>JS / REACT</span><span className="pulse">●</span></div></div>
          <div className="art-sticker"><Sparkles size={19}/><span>Curious<br/>by default.</span></div>
          <div className="art-caption">A little logic.<br/>A lot of curiosity.</div>
        </div>
        <a href="#about" className="scroll-cue"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="about section-wrap" id="about">
        <div className="section-kicker">01 / THE PERSON</div>
        <div className="about-grid"><h2>Developer by craft.<br/><em>Problem-solver</em><br/>by nature.</h2><div className="about-text"><p className="large-copy">I like building products that feel simple on the surface and are thoughtfully engineered underneath.</p><p>My work spans responsive interfaces, backend services, API design and data modelling. I enjoy understanding how the pieces fit together — then making them work reliably as one product.</p><p>I'm currently looking for opportunities where I can contribute, learn from strong engineers and take ownership of meaningful work.</p><div className="about-signature">Rahul <span>✳</span></div></div></div>
        <div className="about-stats"><div><strong>Full stack</strong><span>Product development</span></div><div><strong>React + Node</strong><span>Core ecosystem</span></div><div><strong>Python</strong><span>Backend experience</span></div></div>
      </section>

      <section className="work section-wrap" id="work">
        <div className="section-heading"><div><div className="section-kicker">02 / SELECTED WORK</div><h2>Things I've <em>worked on.</em></h2></div><p>A few projects that reflect how I think, build and solve problems.</p></div>
        <div className="project-list">{projects.map(p => <article className="project" key={p.number}>
          <div className={`project-visual ${p.visual}`}><div className="visual-top"><span>{p.label}</span><span>↗</span></div>
            {p.visual === 'gosh' && <div className="gosh-mock"><div className="mock-brand">gosh<span>.</span></div><div className="mock-title">Good food.<br/><i>Thoughtfully</i> sourced.</div><div className="mock-pill">EXPLORE THE RANGE ↗</div><div className="mock-circle">G.</div></div>}
            {p.visual === 'million' && <div className="dashboard-mock"><div className="dash-sidebar"><b>m.</b><i/><i/><i/><i/></div><div className="dash-content"><span className="dash-small">OVERVIEW / 2026</span><b>Good morning.</b><div className="dash-widgets"><i/><i/><i/></div><div className="dash-chart"><span/><span/><span/><span/><span/><span/><span/></div></div></div>}
            {p.visual === 'learn' && <div className="learn-mock"><span className="learn-icon">a.</span><div className="learn-heading">Make room<br/>to <i>learn.</i></div><div className="learn-line"/><div className="learn-bottom">LEARN SOMETHING NEW <span>↗</span></div></div>}
          </div>
          <div className="project-info"><div className="project-number">{p.number} <span>—</span> {p.type}</div><h3>{p.name}</h3><p>{p.description}</p><div className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div><a className="project-link" href={p.link}>Discuss this project <ArrowUpRight size={16}/></a></div>
        </article>)}</div>
      </section>

      <section className="skills section-wrap" id="skills"><div className="section-kicker">03 / MY TOOLKIT</div><div className="skills-heading"><h2>The tools behind<br/><em>the work.</em></h2><p>Always learning. These are the technologies I use to bring ideas to life.</p></div><div className="skill-grid">{skills.map(({icon: Icon,title,items},i)=><div className="skill-card" key={title}><div className="skill-card-top"><span>0{i+1}</span><Icon size={21} strokeWidth={1.5}/></div><h3>{title}</h3><p>{items}</p></div>)}</div></section>

      <section className="contact section-wrap" id="contact"><div className="contact-inner"><div className="section-kicker">04 / YOUR TURN</div><div className="contact-layout"><div><h2>Have a good<br/><em>one in mind?</em></h2><p>I'm always open to conversations about interesting problems, collaborative teams and opportunities to build useful things.</p></div><a className="contact-cta" href="mailto:your-email@example.com"><span>LET'S MAKE IT HAPPEN</span><Mail size={24}/><ArrowUpRight className="contact-arrow" size={26}/></a></div><div className="contact-bottom"><span>Currently open to full-time & remote opportunities.</span><div className="socials"><a href="https://github.com/yourusername" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a><a href="https://www.linkedin.com/in/yourusername" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a><a href="mailto:your-email@example.com" aria-label="Email"><Mail size={18}/></a></div></div></div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">R</span><span>rahul<span className="brand-dot">.</span></span></a><span>DESIGNED & BUILT WITH CARE · © 2026</span><a href="#home">BACK TO TOP ↑</a></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
