import { useState } from 'react'
import CTA from '../components/CTA'
import RouteLink from '../components/RouteLink'
import useApiResource from '../hooks/useApiResource'
import '../styles/pages/projects.css'

function formatCategory(category) {
  return category
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

export default function Projects({ onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const { data, error, loading } = useApiResource('/api/v1/projects?limit=100')
  const invalidResponse = !loading && !error && !Array.isArray(data)
  const projects = invalidResponse ? [] : data ?? []
  const categories = [
    { label: 'All', value: 'all' },
    ...[...new Set(projects.map(({ category }) => category).filter(Boolean))]
      .map((category) => ({ label: formatCategory(category), value: category })),
  ]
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

      {!loading && !error && (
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
      )}

      {loading ? (
        <p role="status">Loading projects…</p>
      ) : error ? (
        <p role="alert">Unable to load projects: {error.message}</p>
      ) : invalidResponse ? (
        <p role="alert">The API returned an unexpected projects response.</p>
      ) : visibleProjects.length === 0 ? (
        <p>No published projects are available yet.</p>
      ) : (
        <ul className="project-list">
          {visibleProjects.map((project) => (
            <li key={project.id}>
              <RouteLink
                className="project-list__link"
                to={`/projects/${project.slug}`}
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
                  {(project.technologies ?? []).join(' · ')}
                </span>
              </RouteLink>
            </li>
          ))}
        </ul>
      )}

      <CTA />
    </main>
  )
}