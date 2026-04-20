import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        setMobileMenuOpen(false);
      }
    }
  };

  const handleCTAClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#" className="logo" onClick={handleSmoothScroll}>
          <div className="logo-icon">
            <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 4L32 12V24L18 32L4 24V12L18 4Z" stroke="white" strokeWidth="2" fill="none"/>
              <path d="M18 10L26 15V21L18 26L10 21V15L18 10Z" fill="white" opacity="0.3"/>
              <circle cx="18" cy="18" r="4" fill="white"/>
            </svg>
          </div>
          <span className="logo-text">NexCore</span>
        </a>

        <nav className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#" className="nav-item active" onClick={handleSmoothScroll}>Home</a>
          <a href="#about" className="nav-item" onClick={handleSmoothScroll}>About Us</a>
          <div className="nav-dropdown">
            <a href="#services" className="nav-item" onClick={handleSmoothScroll}>
              Services
              <svg className="chevron" viewBox="0 0 10 6">
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
              </svg>
            </a>
            <div className="dropdown-menu">
              <a href="#services" className="dropdown-item" onClick={handleSmoothScroll}>Web Development</a>
              <a href="#services" className="dropdown-item" onClick={handleSmoothScroll}>Mobile Apps</a>
              <a href="#services" className="dropdown-item" onClick={handleSmoothScroll}>UI/UX Design</a>
              <a href="#services" className="dropdown-item" onClick={handleSmoothScroll}>Cloud Solutions</a>
            </div>
          </div>
          <div className="nav-dropdown">
            <a href="#projects" className="nav-item" onClick={handleSmoothScroll}>
              Projects
              <svg className="chevron" viewBox="0 0 10 6">
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
              </svg>
            </a>
            <div className="dropdown-menu">
              <a href="#projects" className="dropdown-item" onClick={handleSmoothScroll}>All Projects</a>
              <a href="#projects" className="dropdown-item" onClick={handleSmoothScroll}>Case Studies</a>
            </div>
          </div>
          <a href="#blog" className="nav-item" onClick={handleSmoothScroll}>Blog</a>
          <a href="#contact" className="nav-item" onClick={handleSmoothScroll}>Contact</a>
        </nav>

        <button className="btn-cta" onClick={handleCTAClick}>
          Get IT Support
        </button>

        <button 
          className="hamburger" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
