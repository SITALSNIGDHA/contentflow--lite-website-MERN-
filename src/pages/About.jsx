import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Header Section */}
      <section className="page-header">
        <div className="container">
          <div className="header-content fade-in">
            <h1 className="page-title">About ContentFlow Lite</h1>
            <p className="page-description">
              Discover the story behind our lightweight, elegant web solution
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section mission-section">
        <div className="container">
          <div className="content-wrapper">
            <div className="content-left slide-in-left">
              <h2 className="content-title">Our Mission</h2>
              <p className="content-text">
                At ContentFlow Lite, we believe that modern web applications should be fast, 
                beautiful, and accessible to everyone. Our mission is to provide a lightweight 
                solution that doesn't compromise on design or functionality.
              </p>
              <p className="content-text">
                We're committed to creating tools that empower developers and businesses to 
                build stunning web experiences without the overhead of complex systems.
              </p>
            </div>
            <div className="content-right slide-in-right">
              <div className="feature-highlight">
                <div className="highlight-icon">🎯</div>
                <h3>Focus on Simplicity</h3>
                <p>Clean, minimal design that prioritizes user experience</p>
              </div>
              <div className="feature-highlight">
                <div className="highlight-icon">⚡</div>
                <h3>Performance First</h3>
                <p>Optimized for speed and efficiency in every interaction</p>
              </div>
              <div className="feature-highlight">
                <div className="highlight-icon">💎</div>
                <h3>Quality Design</h3>
                <p>Professional aesthetics with attention to detail</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section values-section">
        <div className="container">
          <div className="section-header fade-in">
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle">
              The principles that guide everything we do
            </p>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🚀</div>
              <h3>Innovation</h3>
              <p>Constantly evolving and improving to meet modern standards</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Reliability</h3>
              <p>Dependable solutions you can trust for your projects</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌟</div>
              <h3>Excellence</h3>
              <p>Commitment to delivering the highest quality experience</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🔓</div>
              <h3>Openness</h3>
              <p>Transparent development and clear communication</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section team-section">
        <div className="container">
          <div className="section-header fade-in">
            <h2 className="section-title">Built with Passion</h2>
            <p className="section-subtitle">
              Created by developers, for developers
            </p>
          </div>
          <div className="team-content">
            <p className="team-description">
              ContentFlow Lite is crafted with care by a team of passionate developers 
              who understand the challenges of modern web development. We've taken our 
              years of experience and distilled it into a solution that's both powerful 
              and easy to use.
            </p>
            <p className="team-description">
              Every feature is thoughtfully designed, every animation carefully tuned, 
              and every interaction optimized for the best possible experience.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section about-cta-section">
        <div className="container">
          <div className="cta-box fade-in">
            <h2 className="cta-box-title">Want to Learn More?</h2>
            <p className="cta-box-text">
              Explore our features or get in touch with us today
            </p>
            <div className="cta-box-buttons">
              <Link to="/features" className="btn btn-primary">
                View Features
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

