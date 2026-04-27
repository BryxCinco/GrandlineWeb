import React from 'react';

const Contact = ({ onBack, isPage = true }) => {
  const inputStyle = {
    padding: '15px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '1rem',
    outlineColor: 'var(--primary)',
    width: '100%', // Ensures input stays within its container
    boxSizing: 'border-box' // Prevents padding from causing overflow
  };

  return (
    <section className="section" style={{ background: isPage ? '#fff' : '#f9f9f9', padding: '100px 5%' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 800 }}>STAY CONNECTED</span>
          <h2 className="section-title">Contact Our Training Center</h2>
          <p style={{ color: '#666', maxWidth: '700px', margin: '15px auto' }}>
            Ready to start your maritime journey? Reach out to us for enrollment inquiries, MARINA accreditation details, or course schedules.
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
          gap: '40px',
          alignItems: 'start' 
        }}>
          {/* Contact Info Card */}
          <div style={{ 
            background: 'var(--navy)', 
            color: '#fff', 
            padding: '40px', 
            borderRadius: '20px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ marginBottom: '30px', fontSize: '1.8rem' }}>Get in Touch</h3>
            
            <div style={{ display: 'flex', gap: '20px', marginBottom: '25px' }}>
              <span style={{ fontSize: '1.5rem' }}>📍</span>
              <div>
                <p style={{ fontWeight: 800, color: '#ffccd5' }}>Visit Us</p>
                <p style={{ opacity: 0.9 }}>TM Kalaw Center, 667 T.M. Kalaw Ave, Ermita, Manila, 1000</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', marginBottom: '25px' }}>
              <span style={{ fontSize: '1.5rem' }}>📞</span>
              <div>
                <p style={{ fontWeight: 800, color: '#ffccd5' }}>Call Us</p>
                <p style={{ opacity: 0.9 }}>(02) 8527-1234 / +63 917 123 4567</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
              <span style={{ fontSize: '1.5rem' }}>✉️</span>
              <div>
                <p style={{ fontWeight: 800, color: '#ffccd5' }}>Email Us</p>
                <p style={{ opacity: 0.9 }}>info@grandlinemaritime.com</p>
              </div>
            </div>

            {isPage && (
              <button className="btn-primary" onClick={onBack} style={{ background: '#fff', color: 'var(--navy)' }}>
                Back to Home
              </button>
            )}
          </div>

          {/* Contact Form */}
          <div style={{ 
            background: '#fff', 
            padding: '40px', 
            borderRadius: '20px', 
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
            border: '1px solid #eee'
          }}>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Added className here to handle mobile stacking */}
              <div className="contact-name-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <input type="text" placeholder="First Name" style={inputStyle} required />
                <input type="text" placeholder="Last Name" style={inputStyle} required />
              </div>
              <input type="email" placeholder="Email Address" style={inputStyle} required />
              <select style={inputStyle}>
                <option value="">Select Department</option>
                <option value="enrollment">Enrollment Office</option>
                <option value="training">Training Support</option>
                <option value="certificates">Certificate Verification</option>
              </select>
              <textarea placeholder="How can we help you?" rows="5" style={inputStyle} required></textarea>
              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '18px' }}>
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;