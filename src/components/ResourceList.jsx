// Renders the loading, error, and empty states shared by API-backed lists.
export default function ResourceList({ resource, label, emptyMessage, children }) {
  const { data, error, loading } = resource

  if (loading) {
    return <p className="empty-section" role="status">Loading {label}…</p>
  }

  if (error) {
    return <p className="empty-section" role="alert">Unable to load {label}: {error.message}</p>
  }

  if (!Array.isArray(data)) {
    return <p className="empty-section" role="alert">The API returned an unexpected {label} response.</p>
  }

  if (data.length === 0) {
    return <p className="empty-section">{emptyMessage}</p>
  }

  return children(data)
}
