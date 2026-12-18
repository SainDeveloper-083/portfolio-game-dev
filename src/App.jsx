import { useState } from 'react'
import './App.css'

const projects = [
  {
    title: 'BRAWLER ANIMATIONS',
    type: 'ANIMATION',
    year: '2025',
    role: '',
    color: 'violet',
    thumbnail: `${import.meta.env.BASE_URL}thumbnail/thumb-brawler.png`,
    link: 'https://u3d.as/3q9C',
  },
  {
    title: 'MARTIAL ART ANIMATIONS',
    type: 'ANIMATION',
    year: '2025',
    role: '',
    color: 'cyan',
    thumbnail: '',
    link: 'https://u3d.as/3orN',
  },
  {
    title: 'LAST SIGNAL',
    type: 'SCI-FI SURVIVAL',
    year: '2024',
    role: 'Solo Developer',
    color: 'orange',
    thumbnail: '',
    link: '',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <nav className="nav shell" aria-label="Navigasi utama">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Home">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>SAIN DEV</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          <a href="#projects" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>
      </nav>

      <section className="hero shell" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Game Developer</p>
          <h1>
            CRAFTING WORLDS.
            <br />
            <strong>BUILDING PLAY.</strong>
          </h1>
          <p className="hero-description">
            I design and build memorable game experiences,
            combining solid systems with distinctive visuals.
          </p>
          <a className="primary-button" href="#projects">
            View Projects
            <span aria-hidden="true">↘</span>
          </a>
        </div>

        <div className="hero-art" aria-label="Ilustrasi visual dunia game">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <img
            className="gamepad"
            src={`${import.meta.env.BASE_URL}gamepad.svg`}
            alt="Detailed red SAIN game controller"
          />
          <div className="coordinate coordinate-top">X 44.128<br />Y 09.442</div>
          <div className="coordinate coordinate-bottom">SECTOR / 07</div>
        </div>
      </section>

      <section className="project-section shell" id="projects">
        <header className="section-heading">
          <div>
            <p className="eyebrow"><span /> Selected Work</p>
            <h2>FEATURED <strong>PROJECTS</strong></h2>
          </div>
          <p>04 — 2025</p>
        </header>

        <div className="project-grid">
          {projects.map((project, index) => (
            <article className={`project-card ${project.color}`} key={project.title}>
              <button className="project-preview" type="button" aria-label={`View ${project.title}`}>
                <span className="project-number">0{index + 1}</span>
                <img className='project-thumbnail' src={project.thumbnail} />
                {/* <span className="project-scanline" /> */}
                {/* <span className="project-object">
                  <i className="object-core" />
                  <i className="object-ring ring-one" />
                  <i className="object-ring ring-two" />
                </span> */}
                <a target="_blank" rel="noopener noreferrer" href={project.link} className="project-arrow">↗</a>
              </button>
              <div className="project-info">
                <p>{project.type} / {project.year}</p>
                <h3>{project.title}</h3>
                <span>{project.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section shell" id="about">
        <div className="about-label">
          <p className="eyebrow"><span /> About</p>
        </div>
        <div className="about-copy">
          <h2>I CREATE GAMES THAT <strong>PEOPLE REMEMBER.</strong></h2>
          <p>
            As an independent game developer, I work across the entire process—
            from prototyping and gameplay programming to polish, optimization,
            and launch.
          </p>
        </div>
        <div className="stats">
          <div><strong>08+</strong><span>Games Shipped</span></div>
          <div><strong>05</strong><span>Years Creating</span></div>
          <div><strong>12</strong><span>Team Projects</span></div>
        </div>
      </section>

      <footer className="footer shell" id="contact">
        <div>
          <p className="eyebrow"><span /> Start a project</p>
          <h2>LET'S BUILD<br /><strong>SOMETHING GREAT.</strong></h2>
        </div>
        <a className="mail-link" href="mailto:salasilma13@gmail.com">
          salasilma13@gmail.com
          <span>↗</span>
        </a>
        <div className="footer-bottom">
          <p>© 2026 SAIN DEV</p>
          <div>
            <a href="#home">YouTube</a>
            <a target="_blank" rel="noopener noreferrer" href="https://saindeveloper.itch.io/">Itch.io</a>
            <a href="#home">GitHub</a>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default App
