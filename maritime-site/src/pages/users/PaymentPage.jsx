import React, { useState } from 'react';

const PaymentPage = ({ course, onCancel, onSuccess }) => {
  const [method, setMethod] = useState('GCash');

  if (!course) return null;

  return (
    <div style={{ 
      padding: '40px 5%', 
      background: '#f0f2f5', 
      minHeight: '100vh',
      fontFamily: "'Inter', sans-serif"
    }}>
      {/* Container Control */}
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        
        <button 
          onClick={onCancel}
          style={{ 
            background: 'none', border: 'none', color: '#001f3f', 
            fontWeight: '700', cursor: 'pointer', marginBottom: '25px',
            display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1rem'
          }}
        >
          <span style={{ fontSize: '1.4rem' }}>&larr;</span> BACK TO DETAILS
        </button>

        {/* Main Grid Layout */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'window.innerWidth > 992 ? "1.2fr 0.8fr" : "1fr"', 
          gap: '30px',
          alignItems: 'start',
          // Responsive adjustment via CSS-in-JS pattern
          display: 'flex',
          flexWrap: 'wrap'
        }}>
          
          {/* LEFT: Payment Form (Card) */}
          <div style={{ 
            flex: '1 1 600px',
            background: '#fff', 
            padding: 'clamp(20px, 5%, 40px)', 
            borderRadius: '20px', 
            boxShadow: '0 10px 40px rgba(0,0,0,0.04)' 
          }}>
            <h2 style={{ color: '#001f3f', marginBottom: '10px', fontSize: '1.8rem' }}>Secure Payment</h2>
            <p style={{ color: '#666', marginBottom: '35px', fontSize: '0.95rem' }}>Complete your enrollment by providing payment details.</p>
            
            {/* Payment Methods */}
            <div style={{ marginBottom: '30px' }}>
              <label style={{ display: 'block', fontWeight: '700', marginBottom: '15px', color: '#333' }}>Payment Method</label>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', 
                gap: '12px' 
              }}>
                {['GCash', 'Maya', 'Bank Transfer', 'OTC'].map((m) => (
                  <div 
                    key={m}
                    onClick={() => setMethod(m)}
                    style={{ 
                      padding: '15px', 
                      borderRadius: '12px', 
                      border: method === m ? '2.5px solid #d32f2f' : '1.5px solid #eee',
                      background: method === m ? '#fff9f9' : '#fff',
                      textAlign: 'center',
                      cursor: 'pointer',
                      fontWeight: '700',
                      color: method === m ? '#d32f2f' : '#555',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {m}
                  </div>
                ))}
              </div>
            </div>

            {/* Input Fields */}
            <div style={{ display: 'grid', gap: '20px', marginBottom: '30px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9rem' }}>Account Name (Full Name)</label>
                <input 
                  type="text" 
                  placeholder="JUAN DELA CRUZ" 
                  style={{ width: '100%', padding: '14px', borderRadius: '10px', border: '1px solid #ddd', outline: 'none', fontSize: '1rem' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9rem' }}>Reference Number / Account No.</label>
                <input 
                  type="text" 
                  placeholder="09XX XXX XXXX" 
                  style={{ width: '100%', padding: '14px', borderRadius: '10px', border: '1px solid #ddd', outline: 'none', fontSize: '1rem' }}
                />
              </div>
            </div>

            <button 
              onClick={() => {
                const confirm = window.confirm(`Confirm payment of ${course.price} via ${method}?`);
                if(confirm) onSuccess();
              }}
              style={{ 
                width: '100%', padding: '18px', background: '#d32f2f', color: '#fff', 
                border: 'none', borderRadius: '12px', fontSize: '1.1rem', fontWeight: '800',
                cursor: 'pointer', boxShadow: '0 6px 20px rgba(211, 47, 47, 0.2)',
                transition: 'transform 0.2s ease'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.01)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              PROCEED TO PAYMENT
            </button>
          </div>

          {/* RIGHT: Summary (Sticky Sidebar) */}
          <div style={{ 
            flex: '1 1 350px',
            background: '#001f3f', 
            color: '#fff', 
            padding: '35px', 
            borderRadius: '20px',
            height: 'fit-content',
            position: 'sticky',
            top: '20px'
          }}>
            <h3 style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '15px', marginBottom: '25px', fontSize: '1.4rem' }}>Summary</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <span style={{ opacity: 0.7 }}>Program:</span>
              <span style={{ fontWeight: '600', textAlign: 'right', maxWidth: '200px' }}>{course.title}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <span style={{ opacity: 0.7 }}>Category:</span>
              <span>{course.category} Accredited</span>
            </div>

            <div style={{ 
              marginTop: '40px', 
              paddingTop: '25px', 
              borderTop: '1px dashed rgba(255,255,255,0.3)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ fontSize: '1.1rem' }}>Total Amount:</span>
              <span style={{ fontSize: '1.8rem', fontWeight: '900', color: '#fff' }}>{course.price}</span>
            </div>

            <div style={{ 
              marginTop: '25px', 
              background: 'rgba(255,255,255,0.05)', 
              padding: '15px', 
              borderRadius: '10px',
              fontSize: '0.8rem',
              lineHeight: '1.5',
              color: '#adb5bd'
            }}>
              🛡️ Your payment information is encrypted and processed securely.
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PaymentPage;