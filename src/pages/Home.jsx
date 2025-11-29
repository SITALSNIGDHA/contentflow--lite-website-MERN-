import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content fade-in">
            <h1 className="hero-title">
              Welcome to <span className="gradient-text">ContentFlow Lite</span>
            </h1>
            <p className="hero-subtitle">
              A lightweight, elegant, fully frontend-only website with modern design, 
              smooth animations, and beautiful user experience.
            </p>
            <div className="hero-buttons">
              <Link to="/features" className="btn btn-primary btn-large">
                Explore Features
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-large">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-decoration">
          <div className="decoration-circle circle-1"></div>
          <div className="decoration-circle circle-2"></div>
          <div className="decoration-circle circle-3"></div>
        </div>
      </section>

      {/* About Section */}
      <section className="section about-section">
        <div className="container">
          <div className="section-header fade-in">
            <h2 className="section-title">About ContentFlow Lite</h2>
            <p className="section-subtitle">
              Built with modern web technologies and designed for elegance
            </p>
          </div>
          <div className="about-grid">
            <div className="about-card slide-in-left">
              <div className="about-icon">🚀</div>
              <h3>Lightning Fast</h3>
              <p>Optimized performance with minimal dependencies and efficient code structure.</p>
            </div>
            <div className="about-card fade-in">
              <div className="about-icon">🎨</div>
              <h3>Beautiful Design</h3>
              <p>Modern, clean, and minimal interface with smooth animations and transitions.</p>
            </div>
            <div className="about-card slide-in-right">
              <div className="about-icon">📱</div>
              <h3>Fully Responsive</h3>
              <p>Perfect experience across all devices - desktop, tablet, and mobile.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services-section">
        <div className="container">
          <div className="section-header fade-in">
            <h2 className="section-title">What We Offer</h2>
            <p className="section-subtitle">
              Discover the powerful features that make ContentFlow Lite special
            </p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">💡</div>
              <h3>Smart Solutions</h3>
              <p>Intelligent design patterns and best practices for modern web development.</p>
              <Link to="/features" className="service-link">
                Learn More →
              </Link>
            </div>
            <div className="service-card">
              <div className="service-icon">⚙️</div>
              <h3>Easy Management</h3>
              <p>Intuitive interface for managing content and pages with minimal effort.</p>
              <Link to="/pages" className="service-link">
                View Pages →
              </Link>
            </div>
            <div className="service-card">
              <div className="service-icon">🔒</div>
              <h3>Secure & Reliable</h3>
              <p>Built with security in mind, ensuring your content stays safe and accessible.</p>
              <Link to="/about" className="service-link">
                Read More →
              </Link>
            </div>
            <div className="service-card">
              <div className="service-icon">🌐</div>
              <h3>Global Ready</h3>
              <p>Designed to work seamlessly across different regions and browsers.</p>
              <Link to="/features" className="service-link">
                Discover →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content fade-in">
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-subtitle">
              Join thousands of users who trust ContentFlow Lite for their web presence
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary btn-large">
                Contact Us
              </Link>
              <Link to="/faq" className="btn btn-secondary btn-large">
                View FAQ
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card fade-in">
              <div className="stat-number">100+</div>
              <div className="stat-label">Happy Users</div>
            </div>
            <div className="stat-card fade-in">
              <div className="stat-number">50+</div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="stat-card fade-in">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
            <div className="stat-card fade-in">
              <div className="stat-number">99%</div>
              <div className="stat-label">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

