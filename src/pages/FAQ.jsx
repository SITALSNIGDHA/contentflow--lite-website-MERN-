import { useState } from 'react';
import { Link } from 'react-router-dom';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      id: 1,
      question: 'What is ContentFlow Lite?',
      answer: 'ContentFlow Lite is a lightweight, elegant, fully frontend-only website built with React. It features modern design, smooth animations, and a responsive layout that works perfectly across all devices.'
    },
    {
      id: 2,
      question: 'Is ContentFlow Lite really frontend-only?',
      answer: 'Yes! ContentFlow Lite is completely frontend-only. There is no backend, no database, and no authentication system. All pages and features are built using React and run entirely in the browser.'
    },
    {
      id: 3,
      question: 'What technologies does ContentFlow Lite use?',
      answer: 'ContentFlow Lite is built with React, React Router for navigation, and modern CSS3 for styling and animations. It uses Vite as the build tool for fast development and optimized production builds.'
    },
    {
      id: 4,
      question: 'Is ContentFlow Lite responsive?',
      answer: 'Absolutely! ContentFlow Lite is fully responsive and works seamlessly on desktop, tablet, and mobile devices. Every component is designed with a mobile-first approach to ensure the best experience on all screen sizes.'
    },
    {
      id: 5,
      question: 'Can I customize ContentFlow Lite?',
      answer: 'Yes! ContentFlow Lite is built with clean, well-organized code that makes customization easy. You can modify colors, layouts, components, and content to match your specific needs and brand identity.'
    },
    {
      id: 6,
      question: 'How do I deploy ContentFlow Lite?',
      answer: 'ContentFlow Lite can be easily deployed to platforms like Netlify, Vercel, or GitHub Pages. Simply build the project using "npm run build" and deploy the dist folder to your hosting platform of choice.'
    },
    {
      id: 7,
      question: 'Does ContentFlow Lite work with all browsers?',
      answer: 'Yes! ContentFlow Lite is compatible with all modern browsers including Chrome, Firefox, Safari, Edge, and Opera. We follow web standards and best practices to ensure maximum compatibility.'
    },
    {
      id: 8,
      question: 'Is ContentFlow Lite suitable for production?',
      answer: 'ContentFlow Lite is production-ready and can be used for real websites. However, since it\'s frontend-only, it\'s best suited for informational websites, portfolios, landing pages, or any project that doesn\'t require backend functionality.'
    },
    {
      id: 9,
      question: 'How lightweight is ContentFlow Lite?',
      answer: 'ContentFlow Lite is designed to be extremely lightweight, staying well under 100MB in total project size. This makes it perfect for version control with Git and easy deployment to GitHub and other platforms.'
    },
    {
      id: 10,
      question: 'Can I add more pages to ContentFlow Lite?',
      answer: 'Yes! You can easily add more pages by creating new components in the pages folder and adding routes in the App.jsx file. The modular structure makes it simple to extend the application with additional pages and features.'
    },
    {
      id: 11,
      question: 'Does ContentFlow Lite have animations?',
      answer: 'Yes! ContentFlow Lite includes smooth fade-in, slide-in, and hover animations throughout the application. All animations are carefully tuned for performance and don\'t compromise the user experience.'
    },
    {
      id: 12,
      question: 'How do I get support?',
      answer: 'You can reach out to us through the Contact page, where you\'ll find our email, phone number, and a contact form. We\'re here to help with any questions or issues you might encounter.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-page">
      {/* Header Section */}
      <section className="page-header">
        <div className="container">
          <div className="header-content fade-in">
            <h1 className="page-title">Frequently Asked Questions</h1>
            <p className="page-description">
              Find answers to common questions about ContentFlow Lite
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content Section */}
      <section className="section faq-content-section">
        <div className="container">
          <div className="faq-wrapper">
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div 
                  key={faq.id} 
                  className={`faq-item ${openIndex === index ? 'active' : ''}`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <button 
                    className="faq-question" 
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={openIndex === index}
                  >
                    <span className="question-text">{faq.question}</span>
                    <span className={`faq-icon ${openIndex === index ? 'open' : ''}`}>
                      {openIndex === index ? '−' : '+'}
                    </span>
                  </button>
                  <div className={`faq-answer ${openIndex === index ? 'show' : ''}`}>
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section categories-section">
        <div className="container">
          <div className="section-header fade-in">
            <h2 className="section-title">Browse by Category</h2>
            <p className="section-subtitle">
              Quick links to different topics
            </p>
          </div>
          <div className="categories-grid">
            <div className="category-card">
              <div className="category-icon">🚀</div>
              <h3>Getting Started</h3>
              <p>Learn the basics and get up and running quickly</p>
            </div>
            <div className="category-card">
              <div className="category-icon">⚙️</div>
              <h3>Features</h3>
              <p>Explore all the features and capabilities</p>
            </div>
            <div className="category-card">
              <div className="category-icon">🔧</div>
              <h3>Customization</h3>
              <p>Learn how to customize and extend the platform</p>
            </div>
            <div className="category-card">
              <div className="category-icon">📚</div>
              <h3>Technical</h3>
              <p>Technical details and development information</p>
            </div>
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section className="section help-section">
        <div className="container">
          <div className="help-box fade-in">
            <div className="help-content">
              <h2 className="help-title">Still have questions?</h2>
              <p className="help-text">
                Can't find the answer you're looking for? Our support team is here to help.
              </p>
            </div>
            <div className="help-actions">
              <Link to="/contact" className="btn btn-primary">
                Contact Support
              </Link>
              <Link to="/pages" className="btn btn-secondary">
                Browse Pages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Tips Section */}
      <section className="section tips-section">
        <div className="container">
          <div className="section-header fade-in">
            <h2 className="section-title">Quick Tips</h2>
            <p className="section-subtitle">
              Helpful tips to get the most out of ContentFlow Lite
            </p>
          </div>
          <div className="tips-grid">
            <div className="tip-card">
              <div className="tip-number">01</div>
              <h4>Explore All Pages</h4>
              <p>Take time to explore each page to discover all features and functionality.</p>
            </div>
            <div className="tip-card">
              <div className="tip-number">02</div>
              <h4>Responsive Design</h4>
              <p>Try viewing the site on different devices to see the responsive design in action.</p>
            </div>
            <div className="tip-card">
              <div className="tip-number">03</div>
              <h4>Smooth Navigation</h4>
              <p>Use the navigation menu to quickly jump between different sections and pages.</p>
            </div>
            <div className="tip-card">
              <div className="tip-number">04</div>
              <h4>Interactive Elements</h4>
              <p>Hover over buttons and cards to see smooth animations and transitions.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;

