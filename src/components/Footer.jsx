import '../styles/components/footer.css'

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer__inner">
        <span>© {new Date().getFullYear()} Telvin Muriuki</span>
        <span>Contact details coming soon.</span>
      </div>
    </footer>
  )
}