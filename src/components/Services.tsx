export default function Services() {
  const services = [
    {
      id: 'web',
      icon: 'blue',
      title: 'Web Development',
      desc: 'Modern, fast, and scalable websites & web apps built with React, Next.js, and Node.js to help your business thrive online.',
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
        </svg>
      )
    },
    {
      id: 'mobile',
      icon: 'purple',
      title: 'Mobile Apps',
      desc: 'Cross-platform iOS & Android apps using React Native and Flutter — beautiful UX, native performance, rapid delivery.',
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <rect x="5" y="2" width="14" height="20" rx="2"/>
          <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5"/>
        </svg>
      )
    },
    {
      id: 'design',
      icon: 'pink',
      title: 'UI/UX Design',
      desc: 'Pixel-perfect interfaces and seamless user experiences — from wireframes to high-fidelity prototypes in Figma.',
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M12 20h9"/>
          <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
        </svg>
      )
    },
    {
      id: 'cloud',
      icon: 'cyan',
      title: 'Cloud & DevOps',
      desc: 'AWS, GCP & Azure deployments, CI/CD pipelines, Docker/Kubernetes — we keep your infrastructure robust and scalable.',
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/>
        </svg>
      )
    },
    {
      id: 'seo',
      icon: 'orange',
      title: 'SEO & Analytics',
      desc: 'Data-driven SEO strategies, performance optimization, and analytics dashboards to maximize your digital reach.',
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
        </svg>
      )
    },
    {
      id: 'ai',
      icon: 'green',
      title: 'AI Integration',
      desc: 'LLM integrations, chatbots, AI-powered automation and custom ML solutions to give your product an intelligent edge.',
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 110 2h-1v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-1H2a1 1 0 110-2h1a7 7 0 017-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 012-2z"/>
        </svg>
      )
    }
  ];

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">What We Do</span>
          <h2 className="section-title">Our Core Services</h2>
          <p className="section-sub">We deliver end-to-end digital solutions crafted with precision, creativity, and cutting-edge technology.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card reveal">
              <div className={`svc-icon svc-icon--${service.icon}`}>
                {service.svg}
              </div>
              <h3 className="svc-title">{service.title}</h3>
              <p className="svc-desc">{service.desc}</p>
              <a href="#contact" className="svc-link" onClick={(e) => {
                e.preventDefault();
                const target = document.querySelector('#contact');
                if (target) target.scrollIntoView({ behavior: 'smooth' });
              }}>Learn More →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
