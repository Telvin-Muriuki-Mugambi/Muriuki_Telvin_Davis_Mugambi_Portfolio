import { useState } from 'react'
import RouteLink from '../components/RouteLink'
import projects from '../data/projects'
import '../styles/pages/projects.css'

const categories = [
  { label: 'All', value: 'all' },
  { label: 'Web apps', value: 'web-apps' },
  { label: 'Systems', value: 'systems' },
  { label: 'Tools', value: 'tools' },
]

export default function Projects({ onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const visibleProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(({ category }) => category === selectedCategory)

  return (
    <main className="home-content projects-page" id="top">
      <section className="projects-page__intro">
        <p className="section-label">Projects</p>
        <h1>Selected Work &amp; Case Studies</h1>
        <p>
          A collection of projects, with the details and technologies behind each one.
        </p>
      </section>

      <div className="project-filters" role="group" aria-label="Filter projects by category">
        {categories.map(({ label, value }) => (
          <button
            aria-pressed={selectedCategory === value}
            className={selectedCategory === value ? 'project-filter is-active' : 'project-filter'}
            key={value}
            onClick={() => setSelectedCategory(value)}
            type="button"
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="project-list">
        {visibleProjects.map((project) => (
          <li key={project.id}>
            <RouteLink
              className="project-list__link"
              to={`/projects/${project.id}`}
              onNavigate={onNavigate}
            >
              <div className="project-list__heading">
                <div className="project-list__title">
                  <span className="project-list__year">{project.year}</span>
                  <h2>{project.title}</h2>
                </div>
                <span className="project-list__role">{project.role}</span>
              </div>
              <p>{project.description}</p>
              <span className="project-list__technologies">
                {project.technologies.join(' · ')}
              </span>
            </RouteLink>
          </li>
        ))}
      </ul>

      <section className="projects-page__contact">
        <div>
          <h2>Interested in working together?</h2>
          <p>Get in touch to discuss a project or collaboration.</p>
        </div>
        <RouteLink className="button button--primary" to="/contact" onNavigate={onNavigate}>
          Contact
        </RouteLink>
      </section>
    </main>
  )
}