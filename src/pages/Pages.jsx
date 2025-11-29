import { Link } from 'react-router-dom';
import './Pages.css';

const Pages = () => {
  const pagesList = [
    {
      id: 1,
      title: 'Home',
      description: 'The main landing page with hero section, about, services, and call-to-action elements.',
      path: '/',
      icon: '🏠',
      status: 'Live'
    },
    {
      id: 2,
      title: 'About',
      description: 'Learn more about ContentFlow Lite, our mission, values, and what makes us special.',
      path: '/about',
      icon: '📖',
      status: 'Live'
    },
    {
      id: 3,
      title: 'Features',
      description: 'Explore all the powerful features and capabilities that ContentFlow Lite offers.',
      path: '/features',
      icon: '⭐',
      status: 'Live'
    },
    {
      id: 4,
      title: 'Pages',
      description: 'Overview of all available pages in the application with quick navigation links.',
      path: '/pages',
      icon: '📄',
      status: 'Live'
    },
    {
      id: 5,
      title: 'Contact',
      description: 'Get in touch with us through our contact form or reach out via email or phone.',
      path: '/contact',
      icon: '📧',
      status: 'Live'
    },
    {
      id: 6,
      title: 'FAQ',
      description: 'Find answers to frequently asked questions about ContentFlow Lite and its features.',
      path: '/faq',
      icon: '❓',
      status: 'Live'
    }
  ];

  return (
    <div className="pages-page">
      {/* Header Section */}
      <section className="page-header">
        <div className="container">
          <div className="header-content fade-in">
            <h1 className="page-title">All Pages</h1>
            <p className="page-description">
              Explore all the pages available in ContentFlow Lite
            </p>
          </div>
        </div>
      </section>

      {/* Pages List Section */}
      <section className="section pages-list-section">
        <div className="container">
          <div className="pages-grid">
            {pagesList.map((page, index) => (
              <div 
                key={page.id} 
                className="page-card fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="page-card-header">
                  <div className="page-icon">{page.icon}</div>
                  <div className="page-status">{page.status}</div>
                </div>
                <h3 className="page-card-title">{page.title}</h3>
                <p className="page-card-description">{page.description}</p>
                <Link to={page.path} className="page-card-button">
                  Visit Page →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Site Map Section */}
      <section className="section sitemap-section">
        <div className="container">
          <div className="section-header fade-in">
            <h2 className="section-title">Site Navigation</h2>
            <p className="section-subtitle">
              Quick overview of the site structure
            </p>
          </div>
          <div className="sitemap-content">
            <div className="sitemap-column">
              <h4 className="sitemap-heading">Main Pages</h4>
              <ul className="sitemap-list">
                <li><Link to="/" className="sitemap-link">Home</Link></li>
                <li><Link to="/about" className="sitemap-link">About</Link></li>
                <li><Link to="/features" className="sitemap-link">Features</Link></li>
              </ul>
            </div>
            <div className="sitemap-column">
              <h4 className="sitemap-heading">Information</h4>
              <ul className="sitemap-list">
                <li><Link to="/pages" className="sitemap-link">Pages</Link></li>
                <li><Link to="/faq" className="sitemap-link">FAQ</Link></li>
                <li><a href="#" className="sitemap-link">Help Center</a></li>
              </ul>
            </div>
            <div className="sitemap-column">
              <h4 className="sitemap-heading">Connect</h4>
              <ul className="sitemap-list">
                <li><Link to="/contact" className="sitemap-link">Contact</Link></li>
                <li><a href="#" className="sitemap-link">Support</a></li>
                <li><a href="#" className="sitemap-link">Feedback</a></li>
              </ul>
            </div>
            <div className="sitemap-column">
              <h4 className="sitemap-heading">Legal</h4>
              <ul className="sitemap-list">
                <li><a href="#" className="sitemap-link">Privacy Policy</a></li>
                <li><a href="#" className="sitemap-link">Terms of Service</a></li>
                <li><a href="#" className="sitemap-link">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section pages-stats-section">
        <div className="container">
          <div className="stats-wrapper">
            <div className="stat-box">
              <div className="stat-icon">📄</div>
              <div className="stat-value">6</div>
              <div className="stat-label">Total Pages</div>
            </div>
            <div className="stat-box">
              <div className="stat-icon">✅</div>
              <div className="stat-value">100%</div>
              <div className="stat-label">Functional</div>
            </div>
            <div className="stat-box">
              <div className="stat-icon">📱</div>
              <div className="stat-value">100%</div>
              <div className="stat-label">Responsive</div>
            </div>
            <div className="stat-box">
              <div className="stat-icon">⚡</div>
              <div className="stat-value">Fast</div>
              <div className="stat-label">Performance</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section pages-cta-section">
        <div className="container">
          <div className="cta-box fade-in">
            <h2 className="cta-box-title">Have Questions?</h2>
            <p className="cta-box-text">
              Check out our FAQ or get in touch with us
            </p>
            <div className="cta-box-buttons">
              <Link to="/faq" className="btn btn-primary">
                View FAQ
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

export default Pages;

