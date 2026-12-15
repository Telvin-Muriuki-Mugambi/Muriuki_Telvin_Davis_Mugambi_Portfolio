import CTAContext from './CTAContext'

const projectListCTA = {
  type: 'reach-out',
  heading: 'Interested in working together?',
  description: 'Available for select freelance engagements and staff engineering roles.',
}

const projectDetailCTA = {
  type: 'reach-out',
  heading: 'Working on something similar?',
  description: "I'd love to hear about your system bottlenecks or upcoming product work.",
}

const newsletterCTA = {
  type: 'newsletter',
  heading: "Read new essays when they're published",
  description: 'One quiet email whenever a new article goes live. Unsubscribe anytime.',
}

function getCTAForPath(path) {
  if (path === '/projects') {
    return projectListCTA
  }

  if (/^\/projects\/[^/]+$/.test(path)) {
    return projectDetailCTA
  }

  if (path === '/blog' || /^\/blog\/[^/]+$/.test(path)) {
    return newsletterCTA
  }

  return null
}

export function CTAProvider({ children, currentPath, onNavigate }) {
  const cta = getCTAForPath(currentPath)

  return (
    <CTAContext.Provider value={{ cta, onNavigate }}>
      {children}
    </CTAContext.Provider>
  )
}
