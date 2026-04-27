import React, { useState } from 'react';

const FAQ = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const faqData = [
    { q: "How do I enroll?", a: "Visit our office at TM Kalaw center or click Enroll Now on our homepage." },
    { q: "Are courses MARINA accredited?", a: "Yes, all our elite programs and safety training modules are fully accredited and compliant with international standards." },
    { q: "What are the requirements for registration?", a: "Basic requirements include a valid Seaman's Book, medical fitness certificate, and previous training records." },
    { q: "Do you offer online or blended learning?", a: "We offer blended learning for theoretical modules via online platforms, while practical assessments are conducted on-site." },
    { q: "What are your office hours?", a: "Our office is open Monday to Friday from 8:00 AM to 5:00 PM and Saturday from 8:00 AM to 12:00 PM." },
    { q: "How long is the validity of the certificates?", a: "Certificate validity varies by course, typically ranging from 2 to 5 years in accordance with STCW standards." },
    { q: "Do you provide assistance for COP applications?", a: "Yes, our staff provides guidance on the documentation needed for your Certificate of Proficiency (COP) applications." },
    { q: "What modes of payment do you accept?", a: "We accept cash payments at our office, as well as bank transfers and GCash for your convenience." }
  ];

  return (
    <section style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f8fafd 0%, #e2e8f0 100%)', 
      padding: '60px 5%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      fontFamily: "'Montserrat', sans-serif"
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h2 style={{ 
          fontSize: '2.8rem', 
          fontWeight: '900', 
          color: '#001d3d', 
          marginBottom: '10px',
          letterSpacing: '-1px'
        }}>
          FREQUENTLY ASKED QUESTIONS
        </h2>
        <div style={{ width: '60px', height: '4px', background: '#ef233c', margin: '0 auto 20px', borderRadius: '2px' }}></div>
        <p style={{ color: '#666', fontSize: '1.1rem', maxWidth: '550px' }}>
          Quick answers to the most common questions about Grandline Maritime training.
        </p>
      </div>

      {/* FAQ Items */}
      <div style={{ width: '100%', maxWidth: '850px' }}>
        {faqData.map((item, index) => {
          const isOpen = openFaq === index;
          return (
            <div 
              key={index}
              style={{ 
                background: 'white', 
                borderRadius: '20px', 
                marginBottom: '15px', 
                boxShadow: isOpen ? '0 15px 30px rgba(0, 29, 61, 0.1)' : '0 4px 15px rgba(0, 0, 0, 0.03)',
                overflow: 'hidden',
                border: isOpen ? '2px solid #ef233c' : '1px solid rgba(0, 0, 0, 0.05)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              <button 
                onClick={() => setOpenFaq(isOpen ? null : index)}
                style={{ 
                  width: '100%', 
                  textAlign: 'left', 
                  padding: '25px 30px', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  background: 'none', 
                  border: 'none', 
                  cursor: 'pointer',
                  outline: 'none'
                }}
              >
                <span style={{ 
                  fontWeight: '800', 
                  fontSize: '1.1rem', 
                  color: isOpen ? '#ef233c' : '#001d3d',
                  transition: '0.3s',
                  paddingRight: '15px'
                }}>
                  {item.q}
                </span>
                <div style={{
                  minWidth: '32px',
                  height: '32px',
                  borderRadius: '10px',
                  background: isOpen ? '#ef233c' : 'rgba(0, 29, 61, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: '0.4s',
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={isOpen ? 'white' : '#001d3d'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </button>
              
              <div style={{ 
                maxHeight: isOpen ? '500px' : '0',
                opacity: isOpen ? '1' : '0',
                transition: 'all 0.4s ease-in-out',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  padding: '0 30px 30px 30px', 
                  color: '#4a5568', 
                  lineHeight: '1.7',
                  fontSize: '1.05rem',
                  borderTop: '1px solid #f7fafc'
                }}>
                  <p style={{ margin: '15px 0 0 0' }}>{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;