import CTA from '../components/CTA'
import RouteLink from '../components/RouteLink'
import useApiResource from '../hooks/useApiResource'
import '../styles/pages/blog-detail.css'

function formatPublishedDate(publishedAt) {
  return new Date(`${publishedAt}T00:00:00`).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export default function BlogDetail({ slug, onNavigate }) {
  const { data: post, error, loading } = useApiResource(
    `/api/v1/blog/${encodeURIComponent(slug)}`,
  )

  if (loading) {
    return <main className="home-content blog-detail" id="top"><p role="status">Loading article…</p></main>
  }

  if (error && error.status !== 404) {
    return (
      <main className="home-content blog-detail" id="top">
        <p role="alert">Unable to load article: {error.message}</p>
      </main>
    )
  }

  if (
    !loading
    && !error
    && (!post || typeof post !== 'object' || Array.isArray(post) || !Array.isArray(post.content))
  ) {
    return (
      <main className="home-content blog-detail" id="top">
        <p role="alert">The API returned an unexpected article response.</p>
      </main>
    )
  }

  if (!post) {
    return (
      <main className="home-content blog-detail blog-detail--not-found" id="top">
        <p className="section-label">Article not found</p>
        <h1>This article is unavailable.</h1>
        <RouteLink className="button button--text" to="/blog" onNavigate={onNavigate}>
          <span aria-hidden="true">←</span> Back to all writing
        </RouteLink>
      </main>
    )
  }

  return (
    <main className="home-content blog-detail" id="top">
      <RouteLink className="blog-detail__back" to="/blog" onNavigate={onNavigate}>
        <span aria-hidden="true">←</span> All writing
      </RouteLink>

      <article>
        <header className="blog-detail__header">
          <div className="blog-detail__meta">
            <time dateTime={post.publishedAt}>{formatPublishedDate(post.publishedAt)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime} min read</span>
            <span aria-hidden="true">·</span>
            <span className="blog-detail__category">{post.category}</span>
          </div>
          <h1>{post.title}</h1>
        </header>

        <div className="blog-detail__content">
          {(post.content ?? []).map((block, index) => {
            if (block.type === 'heading') {
              return <h2 key={`${block.type}-${index}`}>{block.text}</h2>
            }

            if (block.type === 'quote') {
              return <blockquote key={`${block.type}-${index}`}>{block.text}</blockquote>
            }

            return (
              <p
                className={index === 0 ? 'blog-detail__lead' : undefined}
                key={`${block.type}-${index}`}
              >
                {block.text}
              </p>
            )
          })}
        </div>
      </article>

      <CTA />
    </main>
  )
}