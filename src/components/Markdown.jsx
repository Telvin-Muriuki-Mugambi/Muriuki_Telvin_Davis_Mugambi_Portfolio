import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const videoUrl = /^https:\/\/www\.youtube-nocookie\.com\/embed\/[A-Za-z0-9_-]{11}$/

const components = {
  // The article title is the page's only h1.
  h1: ({ children }) => <h2>{children}</h2>,
  // Block elements such as videos cannot sit inside a <p>.
  p: ({ node, children }) => (
    node.children.some((child) => child.tagName === 'a' && videoUrl.test(child.properties.href))
      ? <div>{children}</div>
      : <p>{children}</p>
  ),
  a: ({ href, children }) => {
    if (videoUrl.test(href)) {
      return (
        <div className="blog-detail__video">
          <iframe
            src={href}
            title={String(children)}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      )
    }

    return /^https?:/i.test(href)
      ? <a href={href} target="_blank" rel="noreferrer">{children}</a>
      : <a href={href}>{children}</a>
  },
}

export default function Markdown({ children }) {
  return <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{children}</ReactMarkdown>
}
