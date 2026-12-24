export default function formatPublishedDate(publishedAt) {
  if (!publishedAt) {
    return ''
  }

  return new Date(`${publishedAt}T00:00:00`).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}
