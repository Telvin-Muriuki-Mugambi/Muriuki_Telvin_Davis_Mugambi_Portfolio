import ResourceList from '../components/ResourceList'
import RouteLink from '../components/RouteLink'
import homeData from '../data/homeData'
import useApiResource from '../hooks/useApiResource'
import formatPublishedDate from '../utils/formatPublishedDate'
import '../styles/pages/home.css'

function SectionTitle({ children }) {
  return <h2 className="section-label">{children}</h2>
}

const previewLimit = 3

// Featured projects come first; the newest published ones fill any remaining slots.
function selectProjects(projects) {
  return [...projects]
    .sort((a, b) => Number(b.is_featured ?? false) - Number(a.is_featured ?? false))
    .slice(0, previewLimit)
}

function groupByCategory(technologies) {
  const groups = new Map()
  technologies.forEach(({ name, category }) => {
    groups.set(category, [...(groups.get(category) ?? []), name])
  })
  return [...groups]
}

export default function Home({ onNavigate }) {
  const projects = useApiResource('/api/v1/projects?limit=100')
  const experience = useApiResource('/api/v1/experience')
  const techStack = useApiResource('/api/v1/tech-stack')
  const posts = useApiResource(`/api/v1/blog?limit=${previewLimit}`)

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
        <ResourceList
          resource={projects}
          label="projects"
          emptyMessage="No published projects are available yet."
        >
          {(entries) => (
            <ul className="project-preview-list">
              {selectProjects(entries).map((project) => (
                <li key={project.id}>
                  <RouteLink
                    className="project-preview"
                    to={`/projects/${project.slug}`}
                    onNavigate={onNavigate}
                  >
                    <div className="project-preview__heading">
                      <span className="project-preview__year">{project.year}</span>
                      <h3>{project.title}</h3>
                      <span className="project-preview__role">{project.role}</span>
                    </div>
                    <p>{project.description}</p>
                    <span className="project-preview__technologies">
                      {(project.technologies ?? []).join(' · ')}
                    </span>
                  </RouteLink>
                </li>
              ))}
            </ul>
          )}
        </ResourceList>
      </section>

      <section className="home-section home-section--details">
        <div className="detail-block">
          <SectionTitle>Experience</SectionTitle>
          <ResourceList
            resource={experience}
            label="experience"
            emptyMessage="No experience has been added yet."
          >
            {(entries) => (
              <ul className="detail-list">
                {entries.map((entry) => (
                  <li className="detail-list__row" key={entry.id}>
                    <span className="detail-list__label">
                      {entry.start_year}—{entry.end_year ?? 'Now'}
                    </span>
                    <div>
                      <h3>{entry.role_title} · {entry.organization}</h3>
                      <p>{entry.impact_statement}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </ResourceList>
        </div>
        <div className="detail-block">
          <SectionTitle>Tech stack</SectionTitle>
          <ResourceList
            resource={techStack}
            label="tech stack"
            emptyMessage="No technologies have been added yet."
          >
            {(entries) => (
              <dl className="detail-list">
                {groupByCategory(entries).map(([category, names]) => (
                  <div className="detail-list__row" key={category}>
                    <dt className="detail-list__label">{category}</dt>
                    <dd>{names.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            )}
          </ResourceList>
        </div>
      </section>

      <section className="home-section" id="writing">
        <div className="section-heading">
          <SectionTitle>Recent writing</SectionTitle>
          <RouteLink className="section-link" to="/blog" onNavigate={onNavigate}>
            All writing <span aria-hidden="true">→</span>
          </RouteLink>
        </div>
        <ResourceList
          resource={posts}
          label="articles"
          emptyMessage="No published articles are available yet."
        >
          {(entries) => (
            <ul className="writing-list">
              {entries.map((post) => (
                <li key={post.id}>
                  <RouteLink
                    className="writing-list__link"
                    to={`/blog/${post.slug}`}
                    onNavigate={onNavigate}
                  >
                    <time className="writing-list__meta" dateTime={post.publishedAt ?? undefined}>
                      {formatPublishedDate(post.publishedAt)}
                    </time>
                    <h3>{post.title}</h3>
                    <span className="writing-list__meta">{post.readTime} min read</span>
                  </RouteLink>
                </li>
              ))}
            </ul>
          )}
        </ResourceList>
      </section>
    </main>
  )
}
