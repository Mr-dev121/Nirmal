import React from 'react';

const STUDIO_IMAGE_URL =
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80';

const AboutUs = () => {
  const principles = [
    {
      number: '01',
      title: 'Clarity Over Complexity',
      description:
        'We strip away unnecessary noise so visitors immediately understand what you offer and how to take the next step.'
    },
    {
      number: '02',
      title: 'Built for Longevity',
      description:
        'Every layout and component is structured cleanly so your site stays easy to maintain and scale over time.'
    },
    {
      number: '03',
      title: 'Consistent Craft',
      description:
        'Uniform spacing, typography, and colors keep every page and section feeling cohesive across screen sizes.'
    }
  ];

  return (
    <section id="about-us" className="about-section">
      <div className="about-wrapper">
        {/* Intro Header */}
        <div className="about-header">
          <span className="hero-pill">About MyBrand</span>
          <h2 className="about-heading">
            Thoughtful digital craft for <span className="grad">modern</span> teams.
          </h2>
          <p className="about-lead">
            MyBrand focuses on building fast, readable, and dependable web experiences
            that help businesses communicate clearly and grow with confidence.
          </p>
        </div>

        {/* Visual Showcase + Mission/Workflow Split */}
        <div className="about-showcase-grid">
          <div className="about-media-card">
            <img
              src={STUDIO_IMAGE_URL}
              alt="Team collaborating in a bright modern design studio"
              className="about-image"
              loading="lazy"
            />
            <div className="about-media-caption">
              <span className="about-caption-dot" />
              <span>Focused design &amp; engineering studio</span>
            </div>
          </div>

          <div className="about-story-stack">
            <div className="about-panel">
              <h3>Our Mission</h3>
              <p>
                Our mission is to make modern web design practical and accessible—combining
                clean structure, responsive layouts, and clear messaging without bloated code.
              </p>
            </div>
            <div className="about-panel">
              <h3>How We Work</h3>
              <p>
                We start with clear hierarchy and reusable building blocks so every section
                works harmoniously on desktop and mobile from day one.
              </p>
            </div>
          </div>
        </div>

        {/* Core Principles */}
        <div className="about-principles">
          {principles.map((item) => (
            <div className="modern-card" key={item.number}>
              <span className="card-num">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;