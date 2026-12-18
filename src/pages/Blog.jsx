import { useState } from 'react'
import CTA from '../components/CTA'
import RouteLink from '../components/RouteLink'
import blogPosts from '../data/blogPosts'
import '../styles/pages/blog.css'

const topics = ['All', 'Engineering', 'Design', 'Notes']

function formatPublishedDate(publishedAt) {
  return new Date(`${publishedAt}T00:00:00`).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export default function Blog({ onNavigate }) {
  const [selectedTopic, setSelectedTopic] = useState('All')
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

      <section className="blog-index" aria-label="Articles">
        <ul className="blog-list">
          {visiblePosts.map((post) => (
            <li key={post.id}>
              <RouteLink
                className="blog-list__link"
                to={`/blog/${post.id}`}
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

      <CTA />
    </main>
  )
}