import React, { useEffect } from 'react';
import '../css/Home.css';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaShieldAlt, FaUsers, FaChartBar, FaMobileAlt } from 'react-icons/fa';

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const sections = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    sections.forEach(section => observer.observe(section));

    return () => sections.forEach(section => observer.unobserve(section));
  }, []);

  const features = [
    {
      icon: <FaShieldAlt />,
      title: 'Bank-Level Security',
      description: 'End-to-end encrypted voting with multi-factor authentication'
    },
    {
      icon: <FaMobileAlt />,
      title: 'Mobile Responsive',
      description: 'Vote from any device, anywhere, anytime'
    },
    {
      icon: <FaChartBar />,
      title: 'Real-Time Results',
      description: 'Instant analytics and live voting statistics'
    },
    {
      icon: <FaUsers />,
      title: 'Scalable Platform',
      description: 'Support for organizations of any size'
    }
  ];

  return (
    <div className="home-container">

      <div className="hero-content">

  <div className="hero-badge">
    <FaCheckCircle /> Precision in Every Vote
  </div>

  <h1 className="hero-title">
    The Future of
    <br />
    <span className="gradient-text">Online Voting</span>
  </h1>

  <p className="hero-subtitle">
    A premium digital platform built for secure, transparent,
    and high-performance elections.
    Designed for institutions that value trust and excellence.
  </p>

  <div className="hero-buttons">
    <button className="btn-primary" onClick={() => navigate('/login')}>
      Start Election
    </button>

    <button className="btn-secondary" onClick={() => navigate('/about')}>
      Discover More
    </button>
  </div>

</div>

      {/* Features */}
      <section className="features-section reveal">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose VoteForChange?</h2>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card card-3d">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;