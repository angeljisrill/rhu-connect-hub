import { Link } from 'react-router-dom';
import { useAuth } from '../services/authContext';
import logo from '../assets/logo.jpg';

const services = [
  {
    icon: '🩺',
    title: 'General Check-up',
    desc: 'Comprehensive health evaluation and vital signs monitoring for all ages.'
  },
  {
    icon: '💉',
    title: 'Anti-rabies',
    desc: 'Post-exposure prophylaxis and anti-rabies vaccination treatment.'
  },
  {
    icon: '🛡️',
    title: 'Vaccination',
    desc: 'Immunization programs for children and adults, including booster shots.'
  },
  {
    icon: '🤰',
    title: 'Maternal Care',
    desc: 'Prenatal and postnatal care, family planning, and pregnancy monitoring.'
  },
  {
    icon: '👶',
    title: 'Child Care',
    desc: 'Pediatric health services, growth monitoring, and developmental checkups.'
  },
  {
    icon: '🔬',
    title: 'Laboratory Test',
    desc: 'Blood tests, urinalysis, and other essential diagnostic laboratory work.'
  },
  {
    icon: '🦷',
    title: 'Dental',
    desc: 'Oral health services including dental check-ups, cleaning, and extraction.'
  },
  {
    icon: '📋',
    title: 'Others',
    desc: 'Additional health services and medical consultations available on request.'
  }
];

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero" id="hero-section">
        <div className="hero-bg-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">🏥 Your Community Health Partner</div>
            <h1 className="hero-title">
              Quality Healthcare,<br />
              <span className="hero-highlight">Made Accessible</span>
            </h1>
            <p className="hero-subtitle">
              RHU Connect HUB is your digital gateway to Rural Health Unit services.
              Book appointments, track your health records, and connect with healthcare professionals — all in one place.
            </p>
            <div className="hero-actions">
              <Link
                to={user ? '/book' : '/signup'}
                className="btn btn-primary btn-lg"
                id="hero-cta"
              >
                Book Appointment
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <a href="#services" className="btn btn-outline btn-lg">
                Our Services
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">1,200+</span>
                <span className="stat-label">Patients Served</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">8</span>
                <span className="stat-label">Health Services</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Online Booking</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-wrapper">
              <img src={logo} alt="RHU Connect HUB" />
              <div className="hero-image-glow"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section" id="services">
        <div className="section-container">
          <div className="section-header">
            <span className="section-badge">Our Services</span>
            <h2 className="section-title">Comprehensive Healthcare Services</h2>
            <p className="section-subtitle">
              We provide a wide range of health services to meet the needs of our community.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service, idx) => (
              <div className="service-card" key={idx} id={`service-card-${idx}`}>
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Book Your Appointment?</h2>
            <p className="cta-subtitle">
              Skip the long queues. Book your appointment online and get confirmed in minutes.
            </p>
            <Link
              to={user ? '/book' : '/signup'}
              className="btn btn-white btn-lg"
              id="cta-book-btn"
            >
              Get Started Now
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
