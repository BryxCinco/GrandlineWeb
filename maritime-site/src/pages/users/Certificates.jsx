import React, { useState, useEffect } from 'react';

const Certificates = ({ isSidebarExpanded = false }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Theme Colors
  const COLORS = {
    primary: '#d90429', // Brand Red
    primaryGrad: 'linear-gradient(135deg, #d90429 0%, #8d021f 100%)',
    navy: '#001d3d',
    white: '#ffffff',
    lightBg: '#f1f5f9',
    overlay: 'rgba(0, 29, 61, 0.85)'
  };

  const SIDEBAR_EXPANDED_WIDTH = '280px';
  const SIDEBAR_COLLAPSED_WIDTH = '95px';
  const currentMargin = isMobile ? '0px' : (isSidebarExpanded ? SIDEBAR_EXPANDED_WIDTH : SIDEBAR_COLLAPSED_WIDTH);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const completedCertificates = [
    { 
      id: 'CERT-2024-001', 
      title: "GMDSS Restricted Operator's Certificate", 
      issueDate: 'Jan 15, 2024', 
      expiryDate: 'Jan 15, 2029',
      issuer: 'MARINA Accredited',
      color: '#3a86ff',
      hours: '40 Hours',
      regNumber: 'GLM-2024-8812',
      traineeName: 'Brian',
      traineeEmail: 'brian@it-intern.com'
    },
    { 
      id: 'CERT-2024-002', 
      title: "Medical Emergency First Aid (MEFA)", 
      issueDate: 'Feb 10, 2024', 
      expiryDate: 'Feb 10, 2029',
      issuer: 'MARINA Accredited',
      color: '#8338ec',
      hours: '16 Hours',
      regNumber: 'GLM-2024-9905',
      traineeName: 'Brian',
      traineeEmail: 'brian@it-intern.com'
    }
  ];

  const handleOpenReceipt = (cert) => {
    setSelectedReceipt(cert);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedReceipt(null);
  };

  return (
    <div style={{
      marginLeft: currentMargin,
      background: COLORS.lightBg,
      minHeight: '100vh',
      transition: 'all 0.5s cubic-bezier(0.3, 1, 0.2, 1)',
      display: 'flex',
      flexDirection: 'column',
      maxWidth: `calc(100vw - ${currentMargin})`,
      fontFamily: "'Montserrat', sans-serif"
    }}>
      
      {/* RED HERO BANNER SECTION */}
      <div style={{
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center',
        padding: isMobile ? '40px 20px' : '70px 60px', 
        background: COLORS.primaryGrad, 
        color: 'white', 
        borderRadius: isMobile ? '0' : '0 0 50px 50px',
        boxShadow: '0 15px 40px rgba(217, 4, 41, 0.25)', 
        position: 'relative', 
        zIndex: 10
      }}>
        <h1 style={{ fontSize: isMobile ? '2rem' : '3rem', fontWeight: 900, margin: 0, textTransform: 'uppercase', letterSpacing: '-1.5px' }}>
          My Certificates
        </h1>
        <p style={{ fontSize: '1.1rem', opacity: 0.9, margin: '10px 0 0', fontWeight: 500, maxWidth: '600px' }}>
          View and present your official receipts to Grandline Maritime for course completion verification.
        </p>
      </div>

      {/* CONTENT AREA */}
      <div style={{ padding: isMobile ? '30px 20px' : '50px 60px' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
          gap: '30px' 
        }}>
          {completedCertificates.map((cert) => (
            <div key={cert.id} style={certCardStyle} className="cert-card">
              <div style={{ height: '8px', background: cert.color }} />
              <div style={{ padding: '30px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                  <div style={badgeStyle}>Completed</div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#94a3b8' }}>{cert.id}</span>
                </div>
                
                <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#0f172a', margin: '0 0 20px 0', lineHeight: '1.4', minHeight: '3.4em' }}>
                  {cert.title}
                </h3>
                
                <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '20px' }}>
                  <div style={infoRowStyle}>
                    <span style={labelStyle}>Issued</span>
                    <span style={valueStyle}>{cert.issueDate}</span>
                  </div>
                  <div style={infoRowStyle}>
                    <span style={labelStyle}>Duration</span>
                    <span style={valueStyle}>{cert.hours}</span>
                  </div>
                  <div style={infoRowStyle}>
                    <span style={labelStyle}>Issuer</span>
                    <span style={valueStyle}>{cert.issuer}</span>
                  </div>
                </div>

                <button 
                  onClick={() => handleOpenReceipt(cert)}
                  style={{
                    marginTop: '25px',
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    border: `2px solid #f1f5f9`,
                    background: 'white',
                    color: COLORS.navy,
                    fontWeight: '800',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    transition: '0.3s',
                    textTransform: 'uppercase'
                  }} className="view-receipt-btn">
                  View Receipt
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RECEIPT MODAL */}
      {isModalOpen && selectedReceipt && (
        <div style={modalOverlayStyle} onClick={handleCloseModal}>
          <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div style={{ padding: '25px', borderBottom: '1px dashed #e2e8f0', textAlign: 'center' }}>
                <div style={{ color: COLORS.primary, fontWeight: '900', fontSize: '1.2rem', marginBottom: '5px' }}>GRANDLINE MARITIME</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>Official Training Receipt</div>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '30px' }}>
                <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '5px', fontWeight: '700' }}>Registration No.</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: '800', color: COLORS.navy }}>{selectedReceipt.regNumber}</div>
                </div>

                <div style={receiptRowStyle}>
                    <span style={receiptLabelStyle}>Trainee Name:</span>
                    <span style={receiptValueStyle}>{selectedReceipt.traineeName}</span>
                </div>
                <div style={receiptRowStyle}>
                    <span style={receiptLabelStyle}>Email Address:</span>
                    <span style={receiptValueStyle}>{selectedReceipt.traineeEmail}</span>
                </div>
                <div style={{ ...receiptRowStyle, flexDirection: 'column', alignItems: 'flex-start', gap: '5px' }}>
                    <span style={receiptLabelStyle}>Course Name:</span>
                    <span style={{ ...receiptValueStyle, fontSize: '0.95rem', color: COLORS.primary }}>{selectedReceipt.title} ({selectedReceipt.hours})</span>
                </div>
                <div style={receiptRowStyle}>
                    <span style={receiptLabelStyle}>Certification No:</span>
                    <span style={receiptValueStyle}>{selectedReceipt.id}</span>
                </div>
                <div style={receiptRowStyle}>
                    <span style={receiptLabelStyle}>Date Issued:</span>
                    <span style={receiptValueStyle}>{selectedReceipt.issueDate}</span>
                </div>

                <div style={noticeBoxStyle}>
                    Present this receipt at the Grandline Maritime administration desk for final course confirmation and physical certificate processing.
                </div>
            </div>

            {/* Modal Footer */}
            <button onClick={handleCloseModal} style={closeBtnStyle}>CLOSE RECEIPT</button>
          </div>
        </div>
      )}

      <style>
        {`
          .cert-card { transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
          .cert-card:hover { transform: translateY(-10px); box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
          .view-receipt-btn:hover { background: ${COLORS.navy}; color: white; border-color: ${COLORS.navy}; }
          @keyframes modalFadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
};

// STYLES
const certCardStyle = {
  background: 'white',
  borderRadius: '25px',
  boxShadow: '0 10px 30px rgba(0,0,0,0.04)',
  overflow: 'hidden',
  border: '1px solid rgba(0,0,0,0.05)'
};

const badgeStyle = {
  background: '#f0fdf4',
  color: '#16a34a',
  padding: '6px 14px',
  borderRadius: '10px',
  fontSize: '0.7rem',
  fontWeight: '800',
  textTransform: 'uppercase'
};

const infoRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: '10px',
  fontSize: '0.9rem'
};

const labelStyle = { color: '#94a3b8', fontWeight: '600' };
const valueStyle = { color: '#475569', fontWeight: '700' };

// MODAL STYLES
const modalOverlayStyle = {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    background: 'rgba(0, 29, 61, 0.85)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2000,
    padding: '20px'
};

const modalContentStyle = {
    background: 'white',
    width: '100%',
    maxWidth: '450px',
    borderRadius: '30px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    animation: 'modalFadeIn 0.4s ease-out',
    overflow: 'hidden'
};

const receiptRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '18px',
    borderBottom: '1px solid #f8fafc',
    paddingBottom: '8px'
};

const receiptLabelStyle = {
    fontSize: '0.8rem',
    color: '#94a3b8',
    fontWeight: '600'
};

const receiptValueStyle = {
    fontSize: '0.9rem',
    color: '#1e293b',
    fontWeight: '800'
};

const noticeBoxStyle = {
    marginTop: '20px',
    padding: '15px',
    background: '#fff1f2',
    color: '#be123c',
    borderRadius: '15px',
    fontSize: '0.75rem',
    fontWeight: '600',
    lineHeight: '1.5',
    textAlign: 'center',
    border: '1px solid #fecdd3'
};

const closeBtnStyle = {
    width: '100%',
    padding: '20px',
    border: 'none',
    background: '#001d3d',
    color: 'white',
    fontWeight: '900',
    fontSize: '0.85rem',
    cursor: 'pointer',
    letterSpacing: '1px'
};

export default Certificates;