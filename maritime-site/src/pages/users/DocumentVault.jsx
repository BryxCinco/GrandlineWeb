import React, { useState, useEffect } from 'react';

const DocumentVault = ({ isSidebarExpanded = false }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [documents] = useState([
    { id: 1, name: "SRB / Seaman's Book", category: 'Primary ID', status: 'Verified', date: '2024-01-15', type: 'PDF' },
    { id: 2, name: 'ID Picture (2x2 White Background)', category: 'Profile', status: 'Verified', date: '2024-01-15', type: 'JPG' },
    { id: 3, name: 'PSA Birth Certificate', category: 'Civil', status: 'Verified', date: '2024-01-20', type: 'PDF' },
    { id: 4, name: 'Medical Certificate (PEME)', category: 'Course Specific', status: 'Pending', date: '2024-02-10', type: 'PDF' },
    { id: 5, name: 'MARINA Account Screenshot', category: 'Course Specific', status: 'Pending', date: '2024-02-12', type: 'PNG' },
    { id: 6, name: 'BT COP Validation', category: 'Course Specific', status: 'Expired', date: '2023-05-05', type: 'PDF' },
  ]);

  const COLORS = {
    primary: '#d90429',
    primaryGrad: 'linear-gradient(135deg, #d90429 0%, #8d021f 100%)',
    navy: '#001d3d',
    gold: '#ffc300',
    lightBg: '#f8fafc'
  };

  const SIDEBAR_WIDTH = isSidebarExpanded ? '280px' : '95px';
  const currentMargin = isMobile ? '0px' : SIDEBAR_WIDTH;

  const Icons = {
    File: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>,
    Cloud: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.2 15c.7-1.2 1-2.5.7-3.9-.6-2-2.4-3.5-4.4-3.5h-1.2c-.7-3-3.2-5.2-6.2-5.2-3.3 0-5.9 2.5-6.1 5.7C2.1 8.8 1 10.7 1 12.8c0 2.3 1.8 4.2 4 4.2h14c1.2 0 2.3-.5 3.2-1.3z"/><path d="M12 12v9"/><path d="m15 18-3 3-3-3"/></svg>
  };

  return (
    <div style={{
      marginLeft: currentMargin,
      background: COLORS.lightBg,
      minHeight: '100vh',
      fontFamily: "'Montserrat', sans-serif",
      transition: 'margin 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      overflowX: 'hidden'
    }}>
      
      {/* HEADER: Dynamic height base sa device */}
      <header style={{
        background: COLORS.primaryGrad,
        padding: isMobile ? '40px 20px' : '50px 60px',
        color: 'white',
        borderBottomLeftRadius: isMobile ? '0' : '40px',
        boxShadow: '0 10px 30px rgba(217, 4, 41, 0.15)'
      }}>
        <h1 style={{ fontSize: isMobile ? '1.6rem' : '2.2rem', fontWeight: 900, margin: 0, letterSpacing: '-1px' }}>DOCUMENT VAULT</h1>
        <p style={{ opacity: 0.8, fontSize: '0.85rem', marginTop: '8px', maxWidth: '600px', fontWeight: 500 }}>
          Manage your maritime certifications and compliance documents in one secure place.
        </p>
      </header>

      <div style={{
        padding: isMobile ? '20px' : '30px 60px',
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 350px',
        gap: '30px',
        marginTop: isMobile ? '0' : '-20px'
      }}>

        {/* LEFT COLUMN: Main List */}
        <section>
          {isMobile ? (
            /* MOBILE: Card-style documents */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {documents.map(doc => (
                <div key={doc.id} style={mobileCardStyle}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                    <div style={{ background: '#f1f5f9', padding: '8px', borderRadius: '10px', color: COLORS.primary }}><Icons.File /></div>
                    <StatusBadge status={doc.status} colors={COLORS} isMobile />
                  </div>
                  <div style={{ fontWeight: '800', color: COLORS.navy, fontSize: '0.95rem' }}>{doc.name}</div>
                  <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '4px' }}>{doc.category} • {doc.type}</div>
                  <button style={mobileActionBtn}>VIEW DOCUMENT</button>
                </div>
              ))}
            </div>
          ) : (
            /* DESKTOP: Professional Table */
            <div style={desktopContainerStyle}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ textAlign: 'left', borderBottom: '1px solid #f1f5f9' }}>
                    <th style={thStyle}>Requirement Name</th>
                    <th style={thStyle}>Category</th>
                    <th style={thStyle}>Status</th>
                    <th style={{ ...thStyle, textAlign: 'right' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map(doc => (
                    <tr key={doc.id} className="table-row">
                      <td style={tdStyle}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ color: COLORS.primary, opacity: 0.8 }}><Icons.File /></div>
                          <div>
                            <div style={{ fontWeight: '700', color: COLORS.navy, fontSize: '0.9rem' }}>{doc.name}</div>
                            <div style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 600 }}>Added: {doc.date}</div>
                          </div>
                        </div>
                      </td>
                      <td style={tdStyle}><span style={categoryTag}>{doc.category}</span></td>
                      <td style={tdStyle}><StatusBadge status={doc.status} colors={COLORS} /></td>
                      <td style={{ ...tdStyle, textAlign: 'right' }}>
                        <button className="desktop-btn">View File</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* RIGHT COLUMN: Sidebar Tools */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={isMobile ? mobileCardStyle : desktopContainerStyle}>
             <div style={{ textAlign: 'center' }}>
                <div style={{ color: COLORS.primary, marginBottom: '12px' }}><Icons.Cloud /></div>
                <h3 style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.navy, margin: '0 0 8px 0' }}>UPLOAD DOCUMENT</h3>
                <p style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '20px' }}>PDF, JPG, or PNG up to 10MB</p>
                <label htmlFor="file-up" style={uploadBtnStyle}>Select File</label>
                <input type="file" id="file-up" style={{ display: 'none' }} />
             </div>
          </div>

          <div style={{ background: COLORS.navy, color: 'white', padding: '25px', borderRadius: '25px', position: 'relative', overflow: 'hidden' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '0.8rem', color: COLORS.gold, fontWeight: 800 }}>SECURITY GUARANTEE</h4>
            <p style={{ margin: 0, fontSize: '0.7rem', opacity: 0.8, lineHeight: '1.6', fontWeight: 500 }}>
              Encrypted storage for maritime compliance. Data is processed according to MARINA standards.
            </p>
          </div>

        </aside>

      </div>

      <style>
        {`
          .table-row td { padding: 16px 10px; border-bottom: 1px solid #f8fafc; transition: 0.2s; }
          .table-row:hover { background: #fdfdfd; }
          .desktop-btn { 
            background: #fff; border: 1.5px solid #001d3d; color: #001d3d;
            padding: 6px 14px; border-radius: 8px; font-weight: 800; cursor: pointer;
            font-size: 0.65rem; transition: 0.3s; text-transform: uppercase;
          }
          .desktop-btn:hover { background: #001d3d; color: #fff; transform: translateY(-1px); }
        `}
      </style>
    </div>
  );
};

// COMPACT HELPER COMPONENTS
const StatusBadge = ({ status, colors, isMobile }) => {
  const getStyle = () => {
    if (status === 'Verified') return { bg: '#dcfce7', color: '#166534' };
    if (status === 'Expired') return { bg: '#fee2e2', color: '#991b1b' };
    return { bg: '#fef9c3', color: '#854d0e' };
  };
  const style = getStyle();
  return (
    <span style={{
      padding: isMobile ? '4px 10px' : '4px 8px', borderRadius: '6px', 
      fontSize: '0.6rem', fontWeight: '900', background: style.bg, color: style.color, 
      textTransform: 'uppercase'
    }}>{status}</span>
  );
};

// SHARED STYLES
const desktopContainerStyle = {
  background: 'white', padding: '30px', borderRadius: '25px',
  boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.02)'
};

const mobileCardStyle = {
  background: 'white', padding: '20px', borderRadius: '20px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.04)', border: '1px solid #f1f5f9'
};

const categoryTag = {
  fontSize: '0.65rem', background: '#f1f5f9', padding: '4px 8px', 
  borderRadius: '6px', color: '#64748b', fontWeight: 700
};

const thStyle = { paddingBottom: '12px', fontSize: '0.65rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800 };
const tdStyle = { verticalAlign: 'middle' };

const uploadBtnStyle = {
  background: '#d90429', color: 'white', padding: '10px 24px', borderRadius: '10px',
  fontSize: '0.75rem', fontWeight: '800', cursor: 'pointer', display: 'inline-block',
  transition: '0.3s', boxShadow: '0 4px 12px rgba(217, 4, 41, 0.2)'
};

const mobileActionBtn = {
  width: '100%', marginTop: '15px', padding: '12px', background: '#001d3d',
  color: 'white', border: 'none', borderRadius: '10px', fontWeight: '800', fontSize: '0.75rem'
};

export default DocumentVault;