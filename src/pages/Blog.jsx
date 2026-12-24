import { useState } from 'react'
import CTA from '../components/CTA'
import RouteLink from '../components/RouteLink'
import useApiResource from '../hooks/useApiResource'
import '../styles/pages/blog.css'

function formatPublishedDate(publishedAt) {
  return new Date(`${publishedAt}T00:00:00`).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export default function Blog({ onNavigate }) {
  const [selectedTopic, setSelectedTopic] = useState('All')
  const { data, error, loading } = useApiResource('/api/v1/blog?limit=100')
  const invalidResponse = !loading && !error && !Array.isArray(data)
  const blogPosts = invalidResponse ? [] : data ?? []
  const topics = ['All', ...new Set(blogPosts.map(({ category }) => category).filter(Boolean))]
  const visiblePosts = selectedTopic === 'All'
    ? blogPosts
    : blogPosts.filter(({ category }) => category === selectedTopic)

  return (
    <main className="home-content blog-page" id="top">
      <section className="blog-page__intro">
        <p className="section-label">Blog</p>
        <h1>Writing</h1>
        <p>
          Essays and field notes on software, thoughtful interfaces, and building for the long term.
        </p>
      </section>

      {!loading && !error && (
        <div className="blog-topics" role="group" aria-label="Filter articles by topic">
          {topics.map((topic) => (
            <button
              aria-pressed={selectedTopic === topic}
              className={selectedTopic === topic ? 'blog-topic is-active' : 'blog-topic'}
              key={topic}
              onClick={() => setSelectedTopic(topic)}
              type="button"
            >
              {topic}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <p role="status">Loading articles…</p>
      ) : error ? (
        <p role="alert">Unable to load articles: {error.message}</p>
      ) : invalidResponse ? (
        <p role="alert">The API returned an unexpected articles response.</p>
      ) : visiblePosts.length === 0 ? (
        <p>No published articles are available yet.</p>
      ) : (
        <section className="blog-index" aria-label="Articles">
          <ul className="blog-list">
            {visiblePosts.map((post) => (
              <li key={post.id}>
                <RouteLink
                  className="blog-list__link"
                  to={`/blog/${post.slug}`}
                  onNavigate={onNavigate}
                >
                  <div className="blog-list__heading">
                    <div className="blog-list__title">
                      <time className="blog-list__date" dateTime={post.publishedAt}>
                        {formatPublishedDate(post.publishedAt)}
                      </time>
                      <h2>{post.title}</h2>
                    </div>
                    <span className="blog-list__meta">
                      {post.category} · {post.readTime} min read
                    </span>
                  </div>
                  <p>{post.excerpt}</p>
                </RouteLink>
              </li>
            ))}
          </ul>
        </section>
      )}

      <CTA />
    </main>
  )
}