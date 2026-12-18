import RouteLink from '../components/RouteLink'
import projects from '../data/projects'
import homeData from '../data/homeData'
import '../styles/pages/home.css'

function SectionTitle({ children }) {
  return <h2 className="section-label">{children}</h2>
}

export default function Home({ onNavigate }) {
  return (
    <main className="home-content" id="home">
      <section className="hero">
        <p className="hero__availability">
          <span aria-hidden="true" />
          {homeData.availability}
        </p>
        <h1>{homeData.headline}</h1>
        <p className="hero__intro">{homeData.intro}</p>
        <div className="hero__actions">
          <a className="button button--primary" href="#contact">Contact</a>
          <a className="button button--text" href="#projects">Explore my work <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="home-section home-section--about">
        <div className="section-copy">
          <SectionTitle>About &amp; focus</SectionTitle>
          <p>{homeData.about}</p>
        </div>
        <div className="focus-grid">
          {homeData.focusAreas.map(({ title, description, number }) => (
            <article className="focus-card" key={title}>
              <span className="focus-card__number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section" id="projects">
        <div className="section-heading">
          <SectionTitle>Selected projects</SectionTitle>
          <RouteLink className="section-link" to="/projects" onNavigate={onNavigate}>
            All projects <span aria-hidden="true">→</span>
          </RouteLink>
        </div>
        <ul className="project-preview-list">
          {projects.map((project) => (
            <li key={project.id}>
              <RouteLink
                className="project-preview"
                to={`/projects/${project.id}`}
                onNavigate={onNavigate}
              >
                <div className="project-preview__heading">
                  <span className="project-preview__year">{project.year}</span>
                  <h3>{project.title}</h3>
                  <span className="project-preview__role">{project.role}</span>
                </div>
                <p>{project.description}</p>
                <span className="project-preview__technologies">
                  {project.technologies.join(' · ')}
                </span>
              </RouteLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-section home-section--details">
        <div className="detail-block">
          <SectionTitle>Experience</SectionTitle>
          <p className="empty-section">Experience details will be added here.</p>
        </div>
        <div className="detail-block">
          <SectionTitle>Tech stack</SectionTitle>
          <p className="empty-section">Technologies and tools will be listed here.</p>
        </div>
      </section>

      <section className="home-section" id="writing">
        <div className="section-heading">
          <SectionTitle>Recent writing</SectionTitle>
        </div>
        <p className="empty-section">Articles and notes will be shared here.</p>
      </section>
    </main>
  )
}