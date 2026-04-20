import { useEffect, useRef, useState } from 'react';

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState({ projects: 0, clients: 0, years: 0, team: 0 });

  useEffect(() => {
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      if (entries[0].isIntersecting) {
        animateCounters();
        observer.unobserve(sectionRef.current!);
      }
    };

    const observer = new IntersectionObserver(handleIntersection, { threshold: 0.5 });
    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  const animateCounters = () => {
    const targets = { projects: 120, clients: 85, years: 5, team: 20 };
    const duration = 2000;
    const stepTime = 20;
    const steps = duration / stepTime;

    let current = { projects: 0, clients: 0, years: 0, team: 0 };
    const increments = {
      projects: targets.projects / steps,
      clients: targets.clients / steps,
      years: targets.years / steps,
      team: targets.team / steps
    };

    const update = () => {
      current.projects += increments.projects;
      current.clients += increments.clients;
      current.years += increments.years;
      current.team += increments.team;

      if (current.projects < targets.projects) {
        setCounts({
          projects: Math.ceil(current.projects),
          clients: Math.ceil(current.clients),
          years: Math.ceil(current.years),
          team: Math.ceil(current.team)
        });
        setTimeout(update, stepTime);
      } else {
        setCounts(targets);
      }
    };

    update();
  };

  return (
    <section className="stats-section" id="stats" ref={sectionRef}>
      <div className="container">
        <div className="stats-grid">
          <div className="stat-item reveal">
            <span className="stat-number">{counts.projects}</span>
            <span className="stat-suffix">+</span>
            <p className="stat-label">Projects Delivered</p>
          </div>
          <div className="stat-item reveal">
            <span className="stat-number">{counts.clients}</span>
            <span className="stat-suffix">+</span>
            <p className="stat-label">Happy Clients</p>
          </div>
          <div className="stat-item reveal">
            <span className="stat-number">{counts.years}</span>
            <span className="stat-suffix">+</span>
            <p className="stat-label">Years of Experience</p>
          </div>
          <div className="stat-item reveal">
            <span className="stat-number">{counts.team}</span>
            <span className="stat-suffix">+</span>
            <p className="stat-label">Team Members</p>
          </div>
        </div>
      </div>
    </section>
  );
}
