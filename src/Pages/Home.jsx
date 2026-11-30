import React from 'react';

const Home = () => {
  const cards = [
    {
      tag: '01',
      title: 'Clean Architecture',
      text: 'Modular components and predictable structure that make updates fast and effortless.'
    },
    {
      tag: '02',
      title: 'Modern Interface',
      text: 'Balanced spacing, sharp typography, and responsive layouts across desktop and mobile.'
    }
  ];

  return (
    <section id="home" className="home-section">
      <div className="home-wrapper">
        {/* Hero Block */}
        <div className="hero-box">
          <span className="hero-pill">MyBrand Studio</span>
          <h1 className="hero-heading">
            Simple ideas, crafted into <span className="text-accent">modern</span> web experiences.
          </h1>
          <p className="hero-copy">
            Focused, fast, and easy to scale—built to present your work clearly without clutter.
          </p>
          <div className="hero-cta-row">
            <a href="#contact" className="btn-primary">Get in Touch</a>
            <a href="#about" className="btn-ghost">Learn More</a>
          </div>
        </div>

        {/* Subtle Stats Row */}
        <div className="metrics-strip">
          <div className="metric">
            <strong>500+</strong>
            <span>Shipped Builds</span>
          </div>
          <div className="metric">
            <strong>99.9%</strong>
            <span>Uptime Target</span>
          </div>
          <div className="metric">
            <strong>Fast</strong>
            <span>Mobile First</span>
          </div>
        </div>

        {/* Two Clean Highlight Cards */}
        <div id="about" className="two-col-cards">
          {cards.map((item) => (
            <div className="modern-card" key={item.tag}>
              <span className="card-num">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;