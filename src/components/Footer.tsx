export default function Footer() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    const element = document.querySelector(target);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="logo footer-logo">
              <div className="logo-icon">
                <svg viewBox="0 0 36 36" fill="none">
                  <path d="M18 4L32 12V24L18 32L4 24V12L18 4Z" stroke="white" strokeWidth="2" fill="none"/>
                  <path d="M18 10L26 15V21L18 26L10 21V15L18 10Z" fill="white" opacity="0.3"/>
                  <circle cx="18" cy="18" r="4" fill="white"/>
                </svg>
              </div>
              <span className="logo-text">NexCore</span>
            </a>
            <p className="footer-tagline">Building tomorrow's digital products, today. Your vision, our expertise.</p>
            <div className="footer-socials">
              <a href="#" aria-label="Facebook" className="footer-social-icon">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              <a href="#" aria-label="Twitter" className="footer-social-icon">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="footer-social-icon">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="#" aria-label="Instagram" className="footer-social-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <rect x="2" y="2" width="20" height="20" rx="5"/>
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Services</h4>
            <ul className="footer-links">
              <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Web Development</a></li>
              <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Mobile Apps</a></li>
              <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>UI/UX Design</a></li>
              <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Cloud & DevOps</a></li>
              <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>AI Integration</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Company</h4>
            <ul className="footer-links">
              <li><a href="#about" onClick={(e) => handleSmoothScroll(e, '#about')}>About Us</a></li>
              <li><a href="#projects" onClick={(e) => handleSmoothScroll(e, '#projects')}>Our Work</a></li>
              <li><a href="#blog" onClick={(e) => handleSmoothScroll(e, '#blog')}>Testimonials</a></li>
              <li><a href="#contact" onClick={(e) => handleSmoothScroll(e, '#contact')}>Contact</a></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Contact</h4>
            <ul className="footer-links">
              <li><a href="mailto:hello@nexcore.dev">hello@nexcore.dev</a></li>
              <li><a href="https://wa.me/923001234567">+92 300 123 4567</a></li>
              <li><span>WORLDWIDE</span></li>
            </ul>
            <div className="footer-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Available for new projects
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 NexCore. All rights reserved.</p>
          <p></p>
        </div>
      </div>
    </footer>
  );
}
