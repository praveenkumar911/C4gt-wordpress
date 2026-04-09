import './Footer.css'

const quickLinks = [
  { label: 'Home', href: 'https://codeforgoodtech.in/' },
  { label: 'Initiatives', href: 'https://codeforgoodtech.in/' },
  { label: 'Community', href: 'https://codeforgoodtech.in/' },
  { label: 'Knowledge Assets', href: 'https://codeforgoodtech.in/knowledge-assets/' },
  { label: 'Connect', href: 'https://codeforgoodtech.in/' },
]

const contactInfo = [
  { label: 'c4gt@iiit.ac.in', href: 'mailto:c4gt@iiit.ac.in' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="container footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <a href="https://codeforgoodtech.in/" className="footer-logo-wrap">
              <img
                src="https://codeforgoodtech.in/wp-content/uploads/2026/01/CFGT_Text_Color_Logo.svg"
                alt="Code for Good Tech"
                className="footer-logo"
              />
            </a>
            <p className="footer-tagline">
              Code for Good Tech (C4GT) is an ecosystem initiative with a mission to enable inspired pathways that foster meaningful and participatory contributions to Digital Tech available publicly for Good.
            </p>
            <div className="footer-socials">
              <a href="https://in.linkedin.com/company/code-for-govtech" aria-label="LinkedIn" className="footer-social">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="https://www.youtube.com/@codeforgovtech" aria-label="YouTube" className="footer-social">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="https://github.com/Code4GovTech/C4GT" aria-label="GitHub" className="footer-social">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://bit.ly/c4gtdiscord1" aria-label="Discord" className="footer-social">
                <i className="fab fa-discord"></i>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((l, i) => (
                <li key={i}>
                  <a href={l.href} target="_blank" rel="noopener">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-col-title">Contact us</h4>
            <ul className="footer-links">
              {contactInfo.map((l, i) => (
                <li key={i}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>Copyright &copy; 2026 | All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
