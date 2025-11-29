import { Link } from 'react-router-dom';
import './Features.css';

const Features = () => {
  return (
    <div className="features-page">
      {/* Header Section */}
      <section className="page-header">
        <div className="container">
          <div className="header-content fade-in">
            <h1 className="page-title">Powerful Features</h1>
            <p className="page-description">
              Discover what makes ContentFlow Lite the perfect choice for your web projects
            </p>
          </div>
        </div>
      </section>

      {/* Main Features Section */}
      <section className="section main-features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item fade-in">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">🎨</div>
              </div>
              <h3 className="feature-title">Beautiful Design</h3>
              <p className="feature-description">
                Modern, clean, and professional interface with carefully crafted UI components 
                and smooth animations that delight users.
              </p>
            </div>

            <div className="feature-item fade-in">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">⚡</div>
              </div>
              <h3 className="feature-title">Lightning Fast</h3>
              <p className="feature-description">
                Optimized performance with minimal dependencies and efficient code structure 
                ensures instant page loads and smooth interactions.
              </p>
            </div>

            <div className="feature-item fade-in">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">📱</div>
              </div>
              <h3 className="feature-title">Fully Responsive</h3>
              <p className="feature-description">
                Perfect experience across all devices - desktop, tablet, and mobile. 
                Your content looks great everywhere.
              </p>
            </div>

            <div className="feature-item fade-in">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">🔒</div>
              </div>
              <h3 className="feature-title">Secure & Reliable</h3>
              <p className="feature-description">
                Built with best practices and security in mind, ensuring your content 
                stays safe and accessible at all times.
              </p>
            </div>

            <div className="feature-item fade-in">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">🎯</div>
              </div>
              <h3 className="feature-title">Easy to Use</h3>
              <p className="feature-description">
                Intuitive interface and clear navigation make it simple for anyone to 
                use, regardless of technical expertise.
              </p>
            </div>

            <div className="feature-item fade-in">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">🌐</div>
              </div>
              <h3 className="feature-title">Browser Compatible</h3>
              <p className="feature-description">
                Works seamlessly across all modern browsers including Chrome, Firefox, 
                Safari, and Edge without any issues.
              </p>
            </div>

            <div className="feature-item fade-in">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">💎</div>
              </div>
              <h3 className="feature-title">Premium Quality</h3>
              <p className="feature-description">
                High-quality components and professional design standards ensure your 
                project stands out from the competition.
              </p>
            </div>

            <div className="feature-item fade-in">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">🚀</div>
              </div>
              <h3 className="feature-title">Quick Setup</h3>
              <p className="feature-description">
                Get started in minutes with our streamlined setup process. No complex 
                configuration or lengthy installation required.
              </p>
            </div>

            <div className="feature-item fade-in">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">♿</div>
              </div>
              <h3 className="feature-title">Accessible</h3>
              <p className="feature-description">
                Built with accessibility in mind, ensuring everyone can use your website 
                regardless of their abilities or disabilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Features Section */}
      <section className="section technical-section">
        <div className="container">
          <div className="section-header fade-in">
            <h2 className="section-title">Technical Excellence</h2>
            <p className="section-subtitle">
              Built with modern technologies and best practices
            </p>
          </div>
          <div className="tech-grid">
            <div className="tech-card">
              <h4>React</h4>
              <p>Latest version with hooks and modern patterns</p>
            </div>
            <div className="tech-card">
              <h4>React Router</h4>
              <p>Smooth navigation between pages</p>
            </div>
            <div className="tech-card">
              <h4>CSS3</h4>
              <p>Modern styling with animations</p>
            </div>
            <div className="tech-card">
              <h4>Responsive Design</h4>
              <p>Mobile-first approach</p>
            </div>
            <div className="tech-card">
              <h4>Clean Code</h4>
              <p>Well-organized and maintainable</p>
            </div>
            <div className="tech-card">
              <h4>Performance</h4>
              <p>Optimized for speed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section benefits-section">
        <div className="container">
          <div className="section-header fade-in">
            <h2 className="section-title">Why Choose ContentFlow Lite?</h2>
            <p className="section-subtitle">
              The benefits that set us apart
            </p>
          </div>
          <div className="benefits-list">
            <div className="benefit-item slide-in-left">
              <div className="benefit-number">01</div>
              <div className="benefit-content">
                <h3>Lightweight & Fast</h3>
                <p>Under 100MB total size, perfect for GitHub and easy deployment on platforms like Netlify.</p>
              </div>
            </div>
            <div className="benefit-item slide-in-right">
              <div className="benefit-number">02</div>
              <div className="benefit-content">
                <h3>No Backend Required</h3>
                <p>Pure frontend application means no server costs or complex backend setup needed.</p>
              </div>
            </div>
            <div className="benefit-item slide-in-left">
              <div className="benefit-number">03</div>
              <div className="benefit-content">
                <h3>Easy Deployment</h3>
                <p>Deploy to Netlify, Vercel, or GitHub Pages in minutes with zero configuration.</p>
              </div>
            </div>
            <div className="benefit-item slide-in-right">
              <div className="benefit-number">04</div>
              <div className="benefit-content">
                <h3>Fully Customizable</h3>
                <p>Every component and style can be easily customized to match your brand identity.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section features-cta-section">
        <div className="container">
          <div className="cta-content fade-in">
            <h2 className="cta-title">Ready to Experience These Features?</h2>
            <p className="cta-subtitle">
              Get started today and see the difference for yourself
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary btn-large">
                Get Started
              </Link>
              <Link to="/pages" className="btn btn-secondary btn-large">
                View Pages
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;

