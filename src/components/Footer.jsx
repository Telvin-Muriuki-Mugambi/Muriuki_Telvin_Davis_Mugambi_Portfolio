import socialLinks from '../data/socialLinks'
import '../styles/components/footer.css'

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer__inner">
        <span>© {new Date().getFullYear()} Telvin Muriuki</span>
        <nav className="site-footer__social-links" aria-label="Social links">
          {socialLinks.map(({ label, href }) => (
            <a href={href} key={label} rel="noreferrer" target="_blank">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}