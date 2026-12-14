import { useEffect, useState } from 'react'
import Footer from './Footer'
import Header from './Header'
import Blog from '../pages/Blog'
import Contact from '../pages/Contact'
import Home from '../pages/Home'
import Projects from '../pages/Projects'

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

  return Object.hasOwn(pages, normalizedPath) ? normalizedPath : '/'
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

  const currentPage = currentPath === '/' ? 'home' : currentPath.slice(1)
  const Page = pages[currentPath]

  return (
    <>
      <Header currentPage={currentPage} onNavigate={navigate} />
      <Page />
      <Footer />
    </>
  )
}