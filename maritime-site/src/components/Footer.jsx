import React from 'react';
import Grandlogo from '../assets/images/Grandlogo.jpg';

function Footer({ navigateTo, userType = 'guest' }) {
  
  // Helper function to handle navigation and prevent page reload
  const handleNav = (e, page) => {
    e.preventDefault();
    if (navigateTo) {
      navigateTo(page);
    }
  };

  return (
    <footer className="main-footer" style={{
      background: 'linear-gradient(180deg, #0d1321 0%, #000814 100%)',
      color: 'white',
      padding: '80px 5% 40px',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    }}>
      <div className="footer-container" style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* TOP SECTION: Logo, Links, Socials */}
        <div className="footer-top" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '50px',
          marginBottom: '60px'
        }}>
          
          {/* Brand Info */}
          <div className="footer-column brand-info">
            <img 
              src={Grandlogo} 
              alt="Grandline Logo" 
              className="footer-logo" 
              style={{ 
                height: '90px', 
                borderRadius: '15px', 
                marginBottom: '25px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                background: 'white',
                padding: '10px'
              }} 
            />
            <p className="footer-description" style={{ 
              opacity: '0.7', 
              lineHeight: '1.8', 
              fontSize: '0.95rem',
              maxWidth: '320px' 
            }}>
              Grandline Maritime Training and Development Center Inc. sets sail toward your maritime career with expert-led courses to help you become a true maritime professional.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="footer-heading" style={{ 
              fontSize: '1.2rem', 
              fontWeight: '800', 
              marginBottom: '25px', 
              color: '#ef233c',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>Quick Links</h4>
            <ul className="footer-list" style={{ listStyle: 'none', padding: 0 }}>
              {[
                { label: 'Home', id: 'home' },
                { label: 'About', id: 'about' },
                { label: 'Courses', id: 'courses' },
                // Conditional Dashboard Links
                ...((userType === 'user' || userType === 'admin') ? [
                  { label: 'My Dashboard', id: 'dashboard' },
                  { label: 'My Courses', id: 'my-courses' }
                ] : []),
                { label: 'FAQ', id: 'faq' }
              ].map((link) => (
                <li key={link.id} style={{ marginBottom: '12px' }}>
                  <a 
                    href="#" 
                    onClick={(e) => handleNav(e, link.id)}
                    style={{ 
                      color: 'white', 
                      textDecoration: 'none', 
                      opacity: '0.6', 
                      transition: '0.3s',
                      fontSize: '1rem',
                      display: 'inline-block'
                    }}
                    onMouseOver={(e) => { e.target.style.opacity = '1'; e.target.style.color = '#ef233c'; e.target.style.transform = 'translateX(8px)'; }}
                    onMouseOut={(e) => { e.target.style.opacity = '0.6'; e.target.style.color = 'white'; e.target.style.transform = 'translateX(0)'; }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="footer-column">
            <h4 className="footer-heading" style={{ 
              fontSize: '1.2rem', 
              fontWeight: '800', 
              marginBottom: '25px', 
              color: '#ef233c',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>Connect With Us</h4>
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              {[
                { icon: 'fab fa-facebook', url: 'https://www.facebook.com/grandlinemaritimetraininganddevelopmementcenterinc/', color: '#1877F2' },
                { icon: 'fab fa-tiktok', url: 'https://www.tiktok.com/@grandlinemaritime', color: '#000000' },
                { icon: 'fab fa-viber', url: 'viber://chat?number=%2B639369381694', color: '#7360f2' },
                { icon: 'fas fa-envelope', url: 'mailto:grandlinemaritime@gmail.com', color: '#db4437' }
              ].map((social, idx) => (
                <a 
                  key={idx}
                  href={social.url} 
                  target="_blank" 
                  rel="noreferrer"
                  style={{
                    width: '45px',
                    height: '45px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem',
                    color: 'white',
                    transition: '0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    textDecoration: 'none',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.background = social.color; e.currentTarget.style.transform = 'translateY(-5px)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* MIDDLE SECTION: Contact Info Cards */}
        <div className="footer-contact-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '20px',
          padding: '40px 0',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          marginBottom: '40px'
        }}>
          {[
            { icon: 'fas fa-map-marker-alt', label: 'Address', text: 'UNIT 307-310 3rd Floor TM KALAW CENTER BLDG 667 TM KALAW ST. Manila, 1000' },
            { icon: 'fas fa-phone-alt', label: 'Phone', text: '+63 936 938 1694', link: 'tel:+639369381694' },
            { icon: 'fas fa-envelope', label: 'Email', text: 'grandlinemaritime@gmail.com', link: 'mailto:grandlinemaritime@gmail.com' }
          ].map((item, idx) => (
            <div key={idx} className="contact-card" style={{ display: 'flex', gap: '20px', alignItems: 'center', padding: '15px' }}>
              <div style={{ 
                width: '50px', 
                height: '50px', 
                borderRadius: '50%', 
                background: 'rgba(239, 35, 60, 0.1)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: '#ef233c',
                fontSize: '1.2rem',
                flexShrink: 0
              }}>
                <i className={item.icon}></i>
              </div>
              <div>
                <span style={{ display: 'block', fontWeight: '800', fontSize: '0.9rem', color: '#ef233c', textTransform: 'uppercase' }}>{item.label}</span>
                {item.link ? (
                  <a href={item.link} style={{ color: 'white', textDecoration: 'none', opacity: '0.8', fontSize: '0.95rem' }}>{item.text}</a>
                ) : (
                  <p style={{ margin: 0, opacity: '0.8', fontSize: '0.9rem', lineHeight: '1.4' }}>{item.text}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM SECTION: Copyright & Legal */}
        <div className="footer-bottom" style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          flexWrap: 'wrap', 
          gap: '20px',
          opacity: '0.5',
          fontSize: '0.85rem'
        }}>
          <p style={{ margin: 0 }}>© 2026 Grandline Maritime Training and Development Center Inc.</p>
          <div className="footer-legal" style={{ display: 'flex', gap: '25px' }}>
            <a href="#" onClick={(e) => e.preventDefault()} style={{ color: 'white', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" onClick={(e) => e.preventDefault()} style={{ color: 'white', textDecoration: 'none' }}>Terms & Conditions</a>
          </div>
        </div>
      </div>

      {/* Mobile Style Override via Inline CSS for Responsive Design */}
      <style>{`
        @media (max-width: 768px) {
          .footer-top { grid-template-columns: 1fr !important; text-align: center; gap: 40px !important; }
          .brand-info { align-items: center !important; }
          .footer-description { margin: 0 auto !important; }
          .footer-contact-grid { grid-template-columns: 1fr !important; }
          .footer-bottom { justify-content: center !important; text-align: center; }
          .contact-card { flex-direction: column !important; text-align: center !important; }
          .footer-column div { justify-content: center !important; }
        }
      `}</style>
    </footer>
  );
}

export default Footer;