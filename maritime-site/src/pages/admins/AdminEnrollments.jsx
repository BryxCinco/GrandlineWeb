import React, { useState, useEffect } from 'react';

const AdminEnrollments = ({ isSidebarExpanded = false }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const [searchTerm, setSearchTerm] = useState("");

  // Theme Colors (Grandline Maritime Brand)
  const COLORS = {
    primary: '#d90429', // Red
    primaryGlow: '#ef233c',
    navy: '#001d3d', // Dark Navy
    navyLight: '#003566',
    white: '#ffffff',
    lightBg: '#f4f7fa',
    navyGrad: 'linear-gradient(135deg, #001d3d 0%, #003566 100%)'
  };

  const SIDEBAR_EXPANDED_WIDTH = '280px';
  const SIDEBAR_COLLAPSED_WIDTH = '95px';
  
  const currentMargin = isMobile ? '0px' : (isSidebarExpanded ? SIDEBAR_EXPANDED_WIDTH : SIDEBAR_COLLAPSED_WIDTH);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Mock Data na Relate sa Maritime Registration
  const [enrollments] = useState([
    { id: 1, name: "Juan Dela Cruz", course: "GMDSS Restricted Operator", docs: "Complete", medical: "Fit", payment: "Paid", date: "2024-03-15" },
    { id: 2, name: "Maria Clara", course: "Medical Emergency First Aid", docs: "Pending (SIRB)", medical: "Pending", payment: "Partial", date: "2024-03-14" },
    { id: 3, name: "Santi Santillan", course: "Security Duties (SDSD)", docs: "Complete", medical: "Fit", payment: "Unpaid", date: "2024-03-12" },
    { id: 4, name: "Jose Rizal", course: "HAZMAT Handling", docs: "Reviewing", medical: "Expired", payment: "Paid", date: "2024-03-10" },
  ]);

  const Icons = {
    Search: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    FileText: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
    Download: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
    CheckCircle: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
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
      boxSizing: 'border-box',
      fontFamily: "'Montserrat', sans-serif"
    }}>
      
      {/* HEADER SECTION */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: isMobile ? '30px 20px' : '50px 40px', background: COLORS.navyGrad, 
        color: 'white', borderRadius: isMobile ? '0' : '0 0 50px 50px',
        boxShadow: '0 15px 40px rgba(0, 29, 61, 0.25)', position: 'relative', zIndex: 10
      }}>
        <div>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 900, margin: 0, textTransform: 'uppercase', letterSpacing: '-1.5px' }}>Enrollment Registry</h1>
            <p style={{ fontSize: '1rem', opacity: 0.7, margin: '8px 0 0', fontWeight: 500 }}>Validate documents, medical records, and payments</p>
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
             <button style={secondaryBtn}><Icons.Download /> {!isMobile && "Masterlist"}</button>
             <button style={primaryBtn}><Icons.FileText /> {!isMobile && "Verify New"}</button>
        </div>
      </div>

      <div style={{ padding: isMobile ? '20px' : '40px' }}>

        {/* SEARCH BAR */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px', gap: '20px' }}>
          <div style={{ position: 'relative', flex: 1, maxWidth: '600px' }}>
            <div style={{ position: 'absolute', left: '22px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', display: 'flex' }}><Icons.Search /></div>
            <input 
              type="text" 
              placeholder="Search trainee name, reference no., or course..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%', padding: '18px 25px 18px 60px', borderRadius: '25px',
                border: '2px solid transparent', background: '#fff', outline: 'none',
                fontSize: '1rem', fontWeight: '600', color: COLORS.navy, 
                boxShadow: '0 10px 25px rgba(0,0,0,0.04)', transition: '0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = COLORS.primary}
              onBlur={(e) => e.target.style.borderColor = 'transparent'}
            />
          </div>
        </div>

        {/* MARITIME TRACKING STATS */}
        <div style={{ display: 'grid', gap: '25px', marginBottom: '40px', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          <div style={statCardStyle}>
            <div style={{ ...iconBox, background: 'rgba(0, 29, 61, 0.08)', color: COLORS.navy }}><Icons.FileText /></div>
            <div>
              <p style={statLabel}>Pending Documents</p>
              <h3 style={{...statValue, color: COLORS.navy}}>24</h3>
              <p style={statSub}>Awaiting SIRB/COP</p>
            </div>
          </div>
          <div style={statCardStyle}>
            <div style={{ ...iconBox, background: 'rgba(217, 4, 41, 0.1)', color: COLORS.primary }}>
                <Icons.CheckCircle />
            </div>
            <div>
              <p style={statLabel}>Cleared for Training</p>
              <h3 style={{...statValue, color: COLORS.primary}}>158</h3>
              <p style={statSub}>Fully Compliant</p>
            </div>
          </div>
          <div style={statCardStyle}>
            <div style={{ ...iconBox, background: 'rgba(6, 214, 160, 0.1)', color: '#06d6a0' }}>
                <div style={{ width: '12px', height: '12px', background: '#06d6a0', borderRadius: '50%', boxShadow: '0 0 0 5px rgba(6, 214, 160, 0.2)' }} />
            </div>
            <div>
              <p style={statLabel}>Today's Enrollment</p>
              <h3 style={{...statValue, color: '#06d6a0'}}>12</h3>
              <p style={statSub}>Real-time updates</p>
            </div>
          </div>
        </div>

        {/* REGISTRY TABLE */}
        <div style={{ background: '#fff', padding: '15px', borderRadius: '35px', border: '1px solid rgba(0, 29, 61, 0.05)', boxShadow: '0 20px 50px rgba(0,0,0,0.04)' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
              <thead>
                <tr>
                  <th style={thStyle}>Trainee Profile</th>
                  <th style={thStyle}>Course / Training</th>
                  <th style={thStyle}>Docs Status</th>
                  <th style={thStyle}>Medical</th>
                  <th style={thStyle}>Payment</th>
                  <th style={{ ...thStyle, textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {enrollments
                  .filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.course.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map((item) => (
                  <tr key={item.id} className="user-row">
                    <td style={tdStyle}>
                      <div>
                        <div style={{ fontWeight: '800', color: COLORS.navy, fontSize: '1rem' }}>{item.name}</div>
                        <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: '600' }}>REF-00{item.id}2024</div>
                      </div>
                    </td>
                    <td style={tdStyle}>
                      <div style={courseTagStyle}>{item.course}</div>
                      <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '4px' }}>Date: {item.date}</div>
                    </td>
                    <td style={tdStyle}>
                      <span style={{ fontSize: '0.75rem', fontWeight: '800', color: item.docs === 'Complete' ? '#06d6a0' : COLORS.primary }}>
                        {item.docs}
                      </span>
                    </td>
                    <td style={tdStyle}>
                      <span style={{ 
                        padding: '6px 12px', borderRadius: '10px', fontSize: '0.7rem', fontWeight: '900',
                        background: item.medical === 'Fit' ? 'rgba(6, 214, 160, 0.1)' : 'rgba(217, 4, 41, 0.1)',
                        color: item.medical === 'Fit' ? '#06d6a0' : COLORS.primary
                      }}>
                        {item.medical.toUpperCase()}
                      </span>
                    </td>
                    <td style={tdStyle}>
                      <PaymentStatus status={item.payment} colors={COLORS} />
                    </td>
                    <td style={{ ...tdStyle, textAlign: 'right' }}>
                      <button style={actionBtnStyle}>Review Docs</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <style>
        {`
          .user-row { transition: 0.3s; border-bottom: 1px solid #f1f5f9; }
          .user-row:hover { background: #f8fafc; }
          .user-row td { padding: 22px 20px; }
          button { transition: all 0.3s ease; }
          button:hover { filter: brightness(1.1); transform: translateY(-2px); }
        `}
      </style>
    </div>
  );
};

// Sub-components
const PaymentStatus = ({ status, colors }) => {
  const isPaid = status === 'Paid';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: isPaid ? '#06d6a0' : colors.primary }} />
      <span style={{ fontWeight: '800', fontSize: '0.8rem', color: isPaid ? '#06d6a0' : colors.primary }}>{status}</span>
    </div>
  );
};

// Internal Styles
const primaryBtn = {
  background: '#d90429', color: '#fff', border: 'none', padding: '14px 25px',
  borderRadius: '18px', fontWeight: '800', cursor: 'pointer', fontSize: '0.85rem',
  display: 'flex', alignItems: 'center', gap: '10px', textTransform: 'uppercase',
  boxShadow: '0 8px 25px rgba(217, 4, 41, 0.3)'
};

const secondaryBtn = {
  background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', 
  padding: '14px 25px', borderRadius: '18px', fontWeight: '800', cursor: 'pointer', 
  fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px', textTransform: 'uppercase'
};

const statCardStyle = {
  background: '#fff', padding: '25px', borderRadius: '30px', display: 'flex',
  alignItems: 'center', gap: '22px', border: '1px solid rgba(0, 29, 61, 0.05)', 
  boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
};

const iconBox = { width: '55px', height: '55px', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' };
const statLabel = { margin: 0, fontSize: '0.75rem', color: '#94a3b8', fontWeight: '800', textTransform: 'uppercase' };
const statValue = { margin: '2px 0', fontSize: '1.8rem', fontWeight: '900' };
const statSub = { margin: 0, fontSize: '0.7rem', color: '#64748b', fontWeight: '600' };

const thStyle = { textAlign: 'left', padding: '22px', color: '#94a3b8', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1.2px', fontWeight: 800 };
const tdStyle = { verticalAlign: 'middle' };

const courseTagStyle = {
  background: '#f1f5f9', padding: '6px 14px', borderRadius: '12px',
  fontSize: '0.8rem', fontWeight: '800', color: '#001d3d', display: 'inline-block'
};

const actionBtnStyle = {
  background: '#001d3d', color: '#fff', border: 'none', padding: '10px 18px', 
  borderRadius: '12px', fontWeight: '800', cursor: 'pointer', fontSize: '0.75rem', textTransform: 'uppercase'
};

export default AdminEnrollments;