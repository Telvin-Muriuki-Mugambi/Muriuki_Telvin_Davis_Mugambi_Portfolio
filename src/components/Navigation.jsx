import { useEffect, useState } from 'react'
import { CTAProvider } from '../contexts/CTAProvider'
import Footer from './Footer'
import Header from './Header'
import Blog from '../pages/Blog'
import Contact from '../pages/Contact'
import Home from '../pages/Home'
import Projects from '../pages/Projects'
import BlogDetail from '../lib/BlogDetail'
import ProjectDetail from '../lib/ProjectDetail'
import blogPosts from '../data/blogPosts'
import projects from '../data/projects'

const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
const pagePaths = {
  home: '/',
  projects: '/projects',
  blog: '/blog',
  contact: '/contact',
}

const pages = {
  [pagePaths.home]: Home,
  [pagePaths.projects]: Projects,
  [pagePaths.blog]: Blog,
  [pagePaths.contact]: Contact,
}

function normalizePath(path) {
  const appPath = basePath && (path === basePath || path.startsWith(`${basePath}/`))
    ? path.slice(basePath.length) || '/'
    : path
  const normalizedPath = appPath.replace(/\/+$/, '') || '/'

  return Object.hasOwn(pages, normalizedPath)
    || /^\/projects\/[^/]+$/.test(normalizedPath)
    || /^\/blog\/[^/]+$/.test(normalizedPath)
    ? normalizedPath
    : '/'
}

export default function Navigation() {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname))

  useEffect(() => {
    const updatePage = () => setCurrentPath(normalizePath(window.location.pathname))

    window.addEventListener('popstate', updatePage)
    return () => window.removeEventListener('popstate', updatePage)
  }, [])

  function navigate(path) {
    const nextPath = normalizePath(path)
    const url = `${basePath}${nextPath === '/' ? '/' : nextPath}`

    if (window.location.pathname !== url) {
      window.history.pushState({}, '', url)
    }

    setCurrentPath(nextPath)
  }

  const projectMatch = currentPath.match(/^\/projects\/([^/]+)$/)
  const blogMatch = currentPath.match(/^\/blog\/([^/]+)$/)
  const currentPage = currentPath === '/'
    ? 'home'
    : currentPath.startsWith('/projects')
      ? 'projects'
      : currentPath.startsWith('/blog')
        ? 'blog'
      : currentPath.slice(1)
  const Page = pages[currentPath]

  return (
    <CTAProvider currentPath={currentPath} onNavigate={navigate}>
      <Header currentPage={currentPage} onNavigate={navigate} />
      {projectMatch ? (
        <ProjectDetail
          project={projects.find(({ id }) => id === projectMatch[1])}
          onNavigate={navigate}
        />
      ) : blogMatch ? (
        <BlogDetail
          post={blogPosts.find(({ id }) => id === blogMatch[1])}
          onNavigate={navigate}
        />
      ) : (
        <Page onNavigate={navigate} />
      )}
      <Footer />
    </CTAProvider>
  )
}