export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      stars: '★★★★★',
      text: '"NexCore delivered our platform on time and exceeded every expectation. The UI is stunning and our users love it. Truly world-class team."',
      name: 'Ahmed Khan',
      title: 'CEO, EduSync Technologies',
      avatar: 'AK',
      gradient: 'linear-gradient(135deg,#6366f1,#8b5cf6)'
    },
    {
      id: 2,
      stars: '★★★★★',
      text: '"From the initial design to final deployment, the team was professional, responsive, and incredibly talented. We saw a 3x increase in conversions."',
      name: 'Sara Rashid',
      title: 'Founder, ShopWave',
      avatar: 'SR',
      gradient: 'linear-gradient(135deg,#f59e0b,#ef4444)'
    },
    {
      id: 3,
      stars: '★★★★★',
      text: '"Our mobile app was built in just 8 weeks and launched successfully on both App Store & Play Store. Highly recommend NexCore for any mobile project."',
      name: 'Muhammad Usman',
      title: 'CTO, HealthPulse Inc.',
      avatar: 'MU',
      gradient: 'linear-gradient(135deg,#10b981,#06b6d4)'
    }
  ];

  return (
    <section className="section testimonials-section" id="blog">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">Client Love</span>
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-sub">Don't just take our word for it — hear from the people we've worked with.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testi) => (
            <div key={testi.id} className="testi-card reveal">
              <div className="testi-stars">{testi.stars}</div>
              <p className="testi-text">{testi.text}</p>
              <div className="testi-author">
                <div className="testi-avatar" style={{ background: testi.gradient }}>
                  {testi.avatar}
                </div>
                <div>
                  <strong>{testi.name}</strong>
                  <small>{testi.title}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
