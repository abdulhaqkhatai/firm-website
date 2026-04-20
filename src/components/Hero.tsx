import { useEffect, useRef, useState } from 'react';

export default function Hero() {
  const starsRef = useRef<HTMLDivElement>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!starsRef.current) return;

    const STAR_COUNT = 130;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < STAR_COUNT; i++) {
      const star = document.createElement('div');
      star.className = 'star';

      const size = Math.random() * 2.5 + 0.5;
      const dur = (Math.random() * 4 + 2).toFixed(2);
      const delay = (Math.random() * 5).toFixed(2);
      const op = (Math.random() * 0.5 + 0.2).toFixed(2);

      star.style.cssText = `
        width:  ${size}px;
        height: ${size}px;
        left:   ${Math.random() * 100}%;
        top:    ${Math.random() * 100}%;
        --dur:   ${dur}s;
        --delay: ${delay}s;
        --op:    ${op};
      `;
      fragment.appendChild(star);
    }

    starsRef.current.appendChild(fragment);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <section className="hero" id="hero">
        <div className="stars" ref={starsRef} aria-hidden="true"></div>

        <div className="hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 160" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,100 C360,160 1080,0 1440,80 L1440,160 L0,160 Z" fill="white"/>
          </svg>
        </div>

        <div className="hero-container">
          <div className="hero-content">
            <div className="social-bar">
              <a href="#" className="social-icon" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              <a href="#" className="social-icon" aria-label="Twitter">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
              </a>
              <a href="#" className="social-icon" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" className="social-icon" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg>
              </a>
            </div>

            <h1 className="hero-title">
              IT Solutions &amp; Business<br/>
              <span className="hero-title-highlight">Services for your Success</span>
            </h1>

            <p className="hero-description">
              We design and build premium digital products — from web apps to mobile solutions — 
              that elevate your brand and accelerate your business growth.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="btn-primary" onClick={handleSmoothScroll}>Get In Touch</a>

              <button className="btn-video" onClick={() => setShowModal(true)} aria-label="Watch video">
                <div className="play-icon">
                  <svg viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>
                <div className="btn-video-text">
                  <span>Video Intro</span>
                  <small>How it Works</small>
                </div>
              </button>
            </div>
          </div>

          <div className="hero-illustration">
            <img src="hero-illustration.png" alt="IT Solutions Isometric Illustration" className="hero-img" onError={(e) => { e.currentTarget.style.opacity = '0.5'; }}/>
            <div className="blob blob-1" aria-hidden="true"></div>
            <div className="blob blob-2" aria-hidden="true"></div>
            <div className="blob blob-3" aria-hidden="true"></div>
          </div>
        </div>
      </section>

      <section className="below-hero">
        <div className="scroll-down">
          <span>Scroll Down</span>
          <div className="scroll-arrow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
          </div>
        </div>
      </section>

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.82)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setShowModal(false)}>
          <div style={{ background: '#0b1fd4', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '20px', padding: '48px 40px', maxWidth: '500px', width: '90%', textAlign: 'center', color: 'white', fontFamily: 'Inter, sans-serif', boxShadow: '0 32px 80px rgba(0,0,0,0.5)' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🎬</div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '10px' }}>Video Coming Soon</h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', marginBottom: '28px' }}>
              We're working on an intro video to show you how NexCore works. Stay tuned!
            </p>
            <button onClick={() => setShowModal(false)} style={{ padding: '12px 32px', background: 'white', color: '#0b1fd4', border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', fontFamily: 'Inter,sans-serif' }}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
