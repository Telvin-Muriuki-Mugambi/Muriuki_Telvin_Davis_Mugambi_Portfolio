const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function RouteLink({ to, onNavigate, onClick, ...props }) {
  function handleClick(event) {
    onClick?.(event)

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    event.preventDefault()
    onNavigate(to)
  }

  return <a {...props} href={`${basePath}${to}`} onClick={handleClick} />
}
