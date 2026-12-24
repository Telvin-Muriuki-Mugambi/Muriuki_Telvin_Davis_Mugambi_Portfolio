import useApiResource from '../hooks/useApiResource'
import '../styles/components/footer.css'

export default function Footer() {
  const { data } = useApiResource('/api/v1/socials')
  const socials = Array.isArray(data) ? data : []

  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer__inner">
        <span>© {new Date().getFullYear()} Telvin Muriuki</span>
        {socials.length > 0 && (
          <nav className="site-footer__social-links" aria-label="Social links">
            {socials.map(({ id, platform, url }) => (
              <a href={url} key={id} rel="noreferrer" target="_blank">
                {platform}
              </a>
            ))}
          </nav>
        )}
      </div>
    </footer>
  )
}
