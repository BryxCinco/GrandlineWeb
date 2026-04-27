import React, { useState, useEffect } from 'react';

const AdminHR = ({ isSidebarExpanded = false }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStaff, setSelectedStaff] = useState(null);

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

  // Custom SVG Icons
  const Icons = {
    UserPlus: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>,
    Search: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    Users: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    Briefcase: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
    Activity: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    Download: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
    X: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    Mail: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    MailForward: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polyline points="22 2 15 22 11 13 2 9 22 2"/></svg>,
    Phone: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  };

  const [staffList] = useState([
    { id: 'STF-101', name: 'Capt. Rodel Santiago', role: 'Senior Instructor', dept: 'Training', status: 'Active', contact: '0917-123-4567', email: 'rodel.s@grandline.com', hiredDate: 'Jan 15, 2020' },
    { id: 'STF-102', name: 'Engr. Lito Moreno', role: 'Technical Consultant', dept: 'Technical', status: 'On Leave', contact: '0918-765-4321', email: 'lito.m@grandline.com', hiredDate: 'Mar 10, 2021' },
    { id: 'STF-103', name: 'Elena Gomez', role: 'Registrar Head', dept: 'Admin', status: 'Active', contact: '0919-222-3333', email: 'elena.g@grandline.com', hiredDate: 'Nov 05, 2019' },
    { id: 'STF-104', name: 'Mark Anthony', role: 'IT Support', dept: 'Systems', status: 'Active', contact: '0915-444-5555', email: 'mark.a@grandline.com', hiredDate: 'June 22, 2023' },
  ]);

  const filteredStaff = staffList.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
      
      {/* PROFILE MODAL */}
      {selectedStaff && (
        <div style={modalOverlayStyle} onClick={() => setSelectedStaff(null)}>
            <div style={modalContentStyle} onClick={e => e.stopPropagation()}>
                <div style={{ position: 'absolute', right: '25px', top: '25px', cursor: 'pointer', color: COLORS.navy }} onClick={() => setSelectedStaff(null)}>
                    <Icons.X />
                </div>
                
                <div style={{ display: 'flex', gap: '30px', alignItems: 'flex-start' }}>
                    <div style={{ width: '100px', height: '100px', borderRadius: '30px', background: COLORS.navyGrad, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', color: 'white', fontWeight: 900 }}>
                        {selectedStaff.name.charAt(0)}
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <h2 style={{ margin: 0, color: COLORS.navy, fontSize: '1.8rem', fontWeight: 900 }}>{selectedStaff.name}</h2>
                            <StatusBadge status={selectedStaff.status} />
                        </div>
                        <p style={{ margin: '5px 0 20px', color: COLORS.primary, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>{selectedStaff.role} • {selectedStaff.dept}</p>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            <div style={modalDetailItem}>
                                <Icons.Mail /> <span>{selectedStaff.email}</span>
                            </div>
                            <div style={modalDetailItem}>
                                <Icons.Phone /> <span>{selectedStaff.contact}</span>
                            </div>
                            <div style={modalDetailItem}>
                                <span style={{ fontWeight: 800, fontSize: '0.7rem', color: '#94a3b8' }}>ID:</span> <span style={{ fontWeight: 700 }}>{selectedStaff.id}</span>
                            </div>
                            <div style={modalDetailItem}>
                                <span style={{ fontWeight: 800, fontSize: '0.7rem', color: '#94a3b8' }}>HIRED:</span> <span style={{ fontWeight: 700 }}>{selectedStaff.hiredDate}</span>
                            </div>
                        </div>

                        <div style={{ marginTop: '30px', display: 'flex', gap: '10px' }}>
                            {/* SEND EMAIL BUTTON */}
                            <button 
                                style={{ ...primaryBtn, padding: '12px 25px', fontSize: '0.75rem' }}
                                onClick={() => window.location.href = `mailto:${selectedStaff.email}`}
                            >
                                <Icons.MailForward /> Send Email
                            </button>
                            <button style={{ ...secondaryBtn, color: COLORS.navy, borderColor: '#cbd5e1', padding: '12px 25px', fontSize: '0.75rem', background: '#f8fafc' }}>
                                View Files
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* HEADER SECTION */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: isMobile ? '30px 20px' : '50px 40px', background: COLORS.navyGrad, 
        color: 'white', borderRadius: isMobile ? '0' : '0 0 50px 50px',
        boxShadow: '0 15px 40px rgba(0, 29, 61, 0.25)', position: 'relative', zIndex: 10
      }}>
        <div>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 900, margin: 0, textTransform: 'uppercase', letterSpacing: '-1.5px' }}>Human Resources</h1>
            <p style={{ fontSize: '1rem', opacity: 0.7, margin: '8px 0 0', fontWeight: 500 }}>Personnel Management & Staffing Directory</p>
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
             <button style={secondaryBtn}><Icons.Download /> {!isMobile && "Export CSV"}</button>
             <button style={primaryBtn}><Icons.UserPlus /> {!isMobile && "Add Personnel"}</button>
        </div>
      </div>

      <div style={{ padding: isMobile ? '20px' : '40px' }}>

        {/* SEARCH BAR */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px', gap: '20px' }}>
          <div style={{ position: 'relative', flex: 1, maxWidth: '600px' }}>
            <div style={{ position: 'absolute', left: '22px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', display: 'flex' }}><Icons.Search /></div>
            <input 
              type="text" 
              placeholder="Search by name, role, or department..." 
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

        {/* STATS CARDS */}
        <div style={{ display: 'grid', gap: '25px', marginBottom: '40px', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          <div style={statCardStyle}>
            <div style={{ ...iconBox, background: 'rgba(0, 29, 61, 0.08)', color: COLORS.navy }}><Icons.Users /></div>
            <div>
              <p style={statLabel}>Total Workforce</p>
              <h3 style={{...statValue, color: COLORS.navy}}>{staffList.length}</h3>
              <p style={statSub}>Active Personnel</p>
            </div>
          </div>
          <div style={statCardStyle}>
            <div style={{ ...iconBox, background: 'rgba(217, 4, 41, 0.1)', color: COLORS.primary }}><Icons.Briefcase /></div>
            <div>
              <p style={statLabel}>Departments</p>
              <h3 style={{...statValue, color: COLORS.primary}}>4</h3>
              <p style={statSub}>Operational Units</p>
            </div>
          </div>
          <div style={statCardStyle}>
            <div style={{ ...iconBox, background: 'rgba(6, 214, 160, 0.1)', color: '#06d6a0' }}><Icons.Activity /></div>
            <div>
              <p style={statLabel}>On Leave</p>
              <h3 style={{...statValue, color: '#06d6a0'}}>1</h3>
              <p style={statSub}>Current Absences</p>
            </div>
          </div>
        </div>

        {/* HR TABLE */}
        <div style={{ background: '#fff', padding: '15px', borderRadius: '35px', border: '1px solid rgba(0, 29, 61, 0.05)', boxShadow: '0 20px 50px rgba(0,0,0,0.04)' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
              <thead>
                <tr>
                  <th style={thStyle}>Personnel ID</th>
                  <th style={thStyle}>Full Name</th>
                  <th style={thStyle}>Role / Department</th>
                  <th style={thStyle}>Contact</th>
                  <th style={thStyle}>Status</th>
                  <th style={{ ...thStyle, textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStaff.map((staff) => (
                  <tr key={staff.id} className="row-item" onClick={() => setSelectedStaff(staff)} style={{ cursor: 'pointer' }}>
                    <td style={tdStyle}>
                      <div style={{ fontWeight: '800', color: COLORS.primary, fontSize: '0.9rem' }}>{staff.id}</div>
                    </td>
                    <td style={tdStyle}>
                      <div style={{ fontWeight: '800', color: COLORS.navy, fontSize: '1.1rem' }}>{staff.name}</div>
                    </td>
                    <td style={tdStyle}>
                      <div style={{ fontWeight: '700', color: COLORS.navyLight, fontSize: '0.9rem' }}>{staff.role}</div>
                      <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase' }}>{staff.dept}</div>
                    </td>
                    <td style={tdStyle}>
                      <div style={{ fontSize: '0.9rem', fontWeight: '600', color: '#64748b' }}>{staff.contact}</div>
                    </td>
                    <td style={tdStyle}>
                      <StatusBadge status={staff.status} />
                    </td>
                    <td style={{ ...tdStyle, textAlign: 'right' }}>
                      <button 
                        style={actionBtnStyle}
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedStaff(staff);
                        }}
                      >
                        View Profile
                      </button>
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
          .row-item { transition: 0.3s; border-bottom: 1px solid #f1f5f9; }
          .row-item:hover { background: #f8fafc; }
          .row-item td { padding: 22px 20px; }
          button { transition: all 0.3s ease; }
          button:hover { filter: brightness(1.1); transform: translateY(-2px); }
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        `}
      </style>
    </div>
  );
};

// Sub-components
const StatusBadge = ({ status }) => {
  const isActive = status === 'Active';
  return (
    <span style={{ 
      padding: '8px 16px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '900',
      background: isActive ? 'rgba(6, 214, 160, 0.1)' : 'rgba(217, 4, 41, 0.1)',
      color: isActive ? '#06d6a0' : '#d90429',
      textTransform: 'uppercase'
    }}>
      {status}
    </span>
  );
};

// Modals & Styles
const modalOverlayStyle = {
    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
    background: 'rgba(0, 29, 61, 0.7)', backdropFilter: 'blur(8px)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 1000, animation: 'fadeIn 0.3s ease'
};

const modalContentStyle = {
    background: 'white', padding: '50px', borderRadius: '40px',
    maxWidth: '700px', width: '90%', position: 'relative',
    boxShadow: '0 30px 60px rgba(0,0,0,0.3)', animation: 'slideUp 0.4s cubic-bezier(0.3, 1, 0.2, 1)'
};

const modalDetailItem = {
    display: 'flex', alignItems: 'center', gap: '10px',
    color: '#64748b', fontSize: '0.95rem', fontWeight: '600'
};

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

const actionBtnStyle = {
  background: '#001d3d', color: '#fff', border: 'none', padding: '10px 18px', 
  borderRadius: '12px', fontWeight: '800', cursor: 'pointer', fontSize: '0.75rem', textTransform: 'uppercase'
};

export default AdminHR;