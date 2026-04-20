import { useState } from 'react';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    { id: 1, cat: 'web', badge: 'Web App', title: 'EduSync LMS Platform', desc: 'A full-featured learning management system with real-time class rooms, quizzes, and progress analytics.', tags: ['React', 'Node.js', 'MongoDB'], img: 1 },
    { id: 2, cat: 'mobile', badge: 'Mobile', title: 'FinTrack Mobile App', desc: 'Personal finance tracker with budgeting tools, expense charts, and bank sync built in React Native.', tags: ['React Native', 'Firebase', 'Plaid API'], img: 2 },
    { id: 3, cat: 'design', badge: 'Design', title: 'Luxe Brand Identity', desc: 'Complete brand identity & UI kit for a luxury e-commerce startup — logo, design system, and landing page.', tags: ['Figma', 'Branding', 'UI Kit'], img: 3 },
    { id: 4, cat: 'web', badge: 'Web App', title: 'ShopWave E-Commerce', desc: 'High-performance e-commerce store with AI-driven recommendations, real-time inventory, and Stripe payments.', tags: ['Next.js', 'Stripe', 'PostgreSQL'], img: 4 },
    { id: 5, cat: 'mobile', badge: 'Mobile', title: 'HealthPulse Fitness App', desc: 'Workout planner & health tracker with wearable device sync, nutrition logging, and AI coaching.', tags: ['Flutter', 'HealthKit', 'Python ML'], img: 5 },
    { id: 6, cat: 'web', badge: 'Web App', title: 'TaskFlow SaaS Dashboard', desc: 'Team collaboration & project management SaaS with Kanban boards, time tracking, and invoicing.', tags: ['Vue.js', 'GraphQL', 'AWS'], img: 6 }
  ];

  const filtered = activeFilter === 'all' ? projects : projects.filter(p => p.cat === activeFilter);

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">Our Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-sub">A selection of products we've built for our clients — from startups to established enterprises.</p>
        </div>

        <div className="project-filters reveal">
          {['all', 'web', 'mobile', 'design'].map((filter) => (
            <button
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter === 'all' ? 'All' : filter === 'web' ? 'Web Apps' : filter === 'mobile' ? 'Mobile' : 'Design'}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((project) => (
            <div key={project.id} className="project-card reveal">
              <div className={`proj-img proj-img--${project.img}`}>
                <div className="proj-overlay">
                  <a href="#" className="proj-link" onClick={(e) => e.preventDefault()}>View Project →</a>
                </div>
                <span className="proj-badge">{project.badge}</span>
              </div>
              <div className="proj-info">
                <h3 className="proj-title">{project.title}</h3>
                <p className="proj-desc">{project.desc}</p>
                <div className="proj-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
