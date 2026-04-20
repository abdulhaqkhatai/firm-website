export default function About() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section about-section" id="about">
      <div className="container about-container">
        <div className="about-visual reveal">
          <div className="about-img-wrap">
            <div className="about-main-card">
              <div className="about-icon-grid">
                <div className="about-tech-badge">
                  <svg viewBox="0 0 24 24" fill="#61DAFB">
                    <circle cx="12" cy="12" r="2.139"/>
                    <path d="M12 2C13 2 18.523 4.617 21.196 9.5c1.338 2.317 1.338 5.183 0 7.5C18.523 19.383 13 22 12 22c-1 0-6.523-2.617-9.196-7.5a7.5 7.5 0 010-7.5C5.477 4.617 11 2 12 2z" fill="none" stroke="#61DAFB" strokeWidth="1"/>
                  </svg>
                  React
                </div>
                <div className="about-tech-badge">
                  <svg viewBox="0 0 24 24" fill="#6CC24A">
                    <path d="M12 1.85L3 6.57v10.86L12 22.15l9-4.72V6.57L12 1.85z"/>
                  </svg>
                  Node.js
                </div>
                <div className="about-tech-badge">
                  <svg viewBox="0 0 24 24" fill="#F24E1E">
                    <path d="M8 24c2.21 0 4-1.79 4-4v-4H8c-2.21 0-4 1.79-4 4s1.79 4 4 4z"/>
                    <path d="M4 12c0-2.21 1.79-4 4-4h4v8H8c-2.21 0-4-1.79-4-4z" fill="#A259FF"/>
                    <path d="M4 4c0-2.21 1.79-4 4-4h4v8H8C5.79 8 4 6.21 4 4z" fill="#F24E1E"/>
                    <path d="M12 0h4c2.21 0 4 1.79 4 4s-1.79 4-4 4h-4V0z" fill="#FF7262"/>
                    <path d="M20 12c0 2.21-1.79 4-4 4s-4-1.79-4-4 1.79-4 4-4 4 1.79 4 4z" fill="#1ABCFE"/>
                  </svg>
                  Figma
                </div>
                <div className="about-tech-badge">
                  <svg viewBox="0 0 24 24" fill="#FF9900">
                    <path d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 01-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 01-.287-.375 6.18 6.18 0 01-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 01-.28.104.488.488 0 01-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 01.224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 011.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 00-.735-.136 6.02 6.02 0 00-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296z"/>
                  </svg>
                  AWS
                </div>
              </div>
            </div>
            <div className="about-exp-badge">
              <strong>5+</strong>
              <span>Years of Excellence</span>
            </div>
          </div>
        </div>
        <div className="about-content reveal">
          <span className="section-tag">About Us</span>
          <h2 className="section-title">We Build Digital Products That Make a Difference</h2>
          <p className="about-desc">NexCore is a full-service digital agency founded by passionate engineers and designers. We partner with businesses of all sizes to craft exceptional digital experiences — from sleek landing pages to complex enterprise platforms.</p>
          <p className="about-desc">Our team blends technical excellence with creative thinking, delivering solutions that are not just functional but truly remarkable.</p>
          <div className="about-points">
            <div className="about-point">
              <div className="ap-check">✓</div>
              <span>Agile development with weekly client updates</span>
            </div>
            <div className="about-point">
              <div className="ap-check">✓</div>
              <span>100% client satisfaction guarantee</span>
            </div>
            <div className="about-point">
              <div className="ap-check">✓</div>
              <span>Post-launch support & maintenance</span>
            </div>
            <div className="about-point">
              <div className="ap-check">✓</div>
              <span>NDA-protected, confidential work</span>
            </div>
          </div>
          <a href="#contact" className="btn-about" onClick={handleSmoothScroll}>Work With Us →</a>
        </div>
      </div>
    </section>
  );
}
