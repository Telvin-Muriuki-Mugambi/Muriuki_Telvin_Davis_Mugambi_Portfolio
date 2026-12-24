import CTA from '../components/CTA'
import RouteLink from '../components/RouteLink'
import useApiResource from '../hooks/useApiResource'
import '../styles/pages/project-detail.css'

export default function ProjectDetail({ slug, onNavigate }) {
  const { data: project, error, loading } = useApiResource(
    `/api/v1/projects/${encodeURIComponent(slug)}`,
  )

  if (loading) {
    return <main className="home-content project-detail" id="top"><p role="status">Loading project…</p></main>
  }

  if (error && error.status !== 404) {
    return (
      <main className="home-content project-detail" id="top">
        <p role="alert">Unable to load project: {error.message}</p>
      </main>
    )
  }

  if (!loading && !error && (!project || typeof project !== 'object' || Array.isArray(project))) {
    return (
      <main className="home-content project-detail" id="top">
        <p role="alert">The API returned an unexpected project response.</p>
      </main>
    )
  }

  if (!project) {
    return (
      <main className="home-content project-detail project-detail--not-found" id="top">
        <p className="section-label">Project not found</p>
        <h1>This project is unavailable.</h1>
        <RouteLink className="button button--text" to="/projects" onNavigate={onNavigate}>
          <span aria-hidden="true">←</span> Back to all projects
        </RouteLink>
      </main>
    )
  }

  return (
    <main className="home-content project-detail" id="top">
      <RouteLink className="project-detail__back" to="/projects" onNavigate={onNavigate}>
        <span aria-hidden="true">←</span> All projects
      </RouteLink>

      <header className="project-detail__header">
        <p className="section-label">{project.category?.replace(/[-_]/g, ' ')}</p>
        <h1>{project.title}</h1>
        <p className="project-detail__summary">{project.description}</p>
      </header>

      <dl className="project-detail__meta">
        <div>
          <dt>Year</dt>
          <dd>{project.year}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{project.role}</dd>
        </div>
        <div>
          <dt>Technologies</dt>
          <dd>{(project.technologies ?? []).join(' · ')}</dd>
        </div>
      </dl>

      <div className="project-detail__sections">
        <section>
          <h2>Overview</h2>
          <p>{project.overview ?? ''}</p>
        </section>
        <section>
          <h2>The challenge</h2>
          <p>{project.challenge ?? ''}</p>
        </section>
        <section>
          <h2>Approach</h2>
          <p>{project.approach ?? ''}</p>
        </section>
        <section>
          <h2>Outcome</h2>
          <p>{project.outcome ?? ''}</p>
        </section>
      </div>

      <CTA />

      <RouteLink className="button button--text" to="/projects" onNavigate={onNavigate}>
        <span aria-hidden="true">←</span> Back to all projects
      </RouteLink>
    </main>
  )
}