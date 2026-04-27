import React, { useState, useEffect } from 'react';

const AdminSettings = ({ isSidebarExpanded = false }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const [activeTab, setActiveTab] = useState('general');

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
    Settings: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    Shield: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    User: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    Save: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>,
    Camera: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>,
    Key: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3m-3-3l2.5-2.5"/></svg>
  };

  const TabButton = ({ id, label, icon: IconComponent }) => (
    <button
      onClick={() => setActiveTab(id)}
      style={{
        display: 'flex', alignItems: 'center', gap: '15px', padding: '18px 25px', border: 'none',
        background: activeTab === id ? 'rgba(217, 4, 41, 0.08)' : 'transparent',
        color: activeTab === id ? COLORS.primary : '#64748b',
        borderRadius: '20px', cursor: 'pointer', fontWeight: '800', transition: '0.3s',
        width: '100%', textAlign: 'left', textTransform: 'uppercase', fontSize: '0.8rem'
      }}
    >
      <IconComponent />
      {label}
    </button>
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
      
      {/* HEADER SECTION */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: isMobile ? '30px 20px' : '50px 40px', background: COLORS.navyGrad, 
        color: 'white', borderRadius: isMobile ? '0' : '0 0 50px 50px',
        boxShadow: '0 15px 40px rgba(0, 29, 61, 0.25)', position: 'relative', zIndex: 10
      }}>
        <div>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 900, margin: 0, textTransform: 'uppercase', letterSpacing: '-1.5px' }}>System Settings</h1>
            <p style={{ fontSize: '1rem', opacity: 0.7, margin: '8px 0 0', fontWeight: 500 }}>Global Configuration & Security Controls</p>
        </div>
        <button style={primaryBtn}><Icons.Save /> {!isMobile && "Save All Changes"}</button>
      </div>

      <div style={{ 
        padding: isMobile ? '20px' : '40px', 
        display: 'flex', 
        flexDirection: isMobile ? 'column' : 'row', 
        gap: '40px' 
      }}>
        
        {/* SIDEBAR TABS */}
        <div style={{ 
          width: isMobile ? '100%' : '300px', 
          background: '#fff', 
          padding: '20px', 
          borderRadius: '35px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
          height: 'fit-content',
          border: '1px solid rgba(0, 29, 61, 0.05)'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <TabButton id="general" label="General" icon={Icons.Settings} />
            <TabButton id="profile" label="Profile" icon={Icons.User} />
            <TabButton id="security" label="Security" icon={Icons.Shield} />
          </div>
        </div>

        {/* CONTENT AREA */}
        <div style={{ 
          flex: 1, 
          background: '#fff', 
          padding: isMobile ? '25px' : '40px', 
          borderRadius: '35px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.04)',
          border: '1px solid rgba(0, 29, 61, 0.05)',
          animation: 'fadeIn 0.5s ease'
        }}>
          
          {/* GENERAL CONFIGURATION */}
          {activeTab === 'general' && (
            <div>
              <h2 style={sectionTitle}>General Configuration</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px' }}>
                <div style={formGroup}>
                  <label style={labelStyle}>Training Center Name</label>
                  <input type="text" defaultValue="Grandline Maritime Training Center" style={inputStyle} />
                </div>
                <div style={formGroup}>
                  <label style={labelStyle}>Branch Code</label>
                  <input type="text" defaultValue="GLM-MNL-01" style={inputStyle} />
                </div>
              </div>

              <div style={formGroup}>
                <label style={labelStyle}>System Timezone & Format</label>
                <div style={{ display: 'flex', gap: '15px', flexDirection: isMobile ? 'column' : 'row' }}>
                    <select style={{...inputStyle, flex: 2}}>
                        <option>(GMT+08:00) Manila, Singapore</option>
                    </select>
                    <select style={{...inputStyle, flex: 1}}>
                        <option>24-hour (13:00)</option>
                        <option>12-hour (01:00 PM)</option>
                    </select>
                </div>
              </div>

              <div style={divider}></div>

              <h3 style={subHeader}>Session & Logins</h3>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px' }}>
                <div style={formGroup}>
                  <label style={labelStyle}>Max Login Attempts</label>
                  <input type="number" defaultValue="5" style={inputStyle} />
                </div>
                <div style={formGroup}>
                  <label style={labelStyle}>Session Lifetime (Minutes)</label>
                  <input type="number" defaultValue="60" style={inputStyle} />
                </div>
              </div>

              <div style={settingRow}>
                <div>
                  <h4 style={settingHeader}>Concurrent Logins</h4>
                  <p style={settingSub}>Allow same account to be logged in on multiple devices.</p>
                </div>
                <label className="switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          )}

          {/* PROFILE SETTINGS */}
          {activeTab === 'profile' && (
            <div>
              <h2 style={sectionTitle}>Admin Profile</h2>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '30px', marginBottom: '40px', flexDirection: isMobile ? 'column' : 'row' }}>
                <div style={{ position: 'relative' }}>
                  <div style={{ 
                    width: '120px', height: '120px', borderRadius: '40px', 
                    background: COLORS.navyGrad, display: 'flex', alignItems: 'center', 
                    justifyContent: 'center', color: 'white', fontSize: '3rem', fontWeight: 900,
                    overflow: 'hidden'
                  }}>
                    AD
                  </div>
                  <label style={{
                    position: 'absolute', bottom: '-5px', right: '-5px', 
                    background: COLORS.primary, color: 'white', border: '4px solid white',
                    width: '40px', height: '40px', borderRadius: '15px', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <Icons.Camera />
                    <input type="file" style={{ display: 'none' }} />
                  </label>
                </div>
                <div style={{ textAlign: isMobile ? 'center' : 'left' }}>
                  <h3 style={{ margin: '0 0 5px 0', color: COLORS.navy, fontSize: '1.5rem', fontWeight: 800 }}>System Administrator</h3>
                  <p style={{ margin: 0, color: COLORS.primary, fontWeight: 700, fontSize: '0.9rem' }}>CHANGE AVATAR</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px' }}>
                <div style={formGroup}>
                  <label style={labelStyle}>First Name</label>
                  <input type="text" defaultValue="Admin" style={inputStyle} />
                </div>
                <div style={formGroup}>
                  <label style={labelStyle}>Last Name</label>
                  <input type="text" defaultValue="User" style={inputStyle} />
                </div>
              </div>

              <div style={formGroup}>
                <label style={labelStyle}>Bio / Professional Summary</label>
                <textarea 
                  placeholder="Tell us about your role..."
                  style={{...inputStyle, minHeight: '100px', resize: 'none'}} 
                />
              </div>
            </div>
          )}

          {/* SECURITY SETTINGS */}
          {activeTab === 'security' && (
            <div>
              <h2 style={sectionTitle}>Security & Credentials</h2>
              
              <div style={formGroup}>
                <label style={labelStyle}>Account Email</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <input type="email" defaultValue="admin@grandline-maritime.ph" style={{...inputStyle, flex: 1}} />
                    <button style={{...secondaryBtn, whiteSpace: 'nowrap'}}>Update Email</button>
                </div>
              </div>

              <div style={divider}></div>

              <h3 style={subHeader}><Icons.Key /> Change Password</h3>
              <div style={formGroup}>
                <label style={labelStyle}>Current Password</label>
                <input type="password" placeholder="••••••••••••" style={inputStyle} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px' }}>
                <div style={formGroup}>
                  <label style={labelStyle}>New Password</label>
                  <input type="password" placeholder="New password" style={inputStyle} />
                </div>
                <div style={formGroup}>
                  <label style={labelStyle}>Confirm New Password</label>
                  <input type="password" placeholder="Confirm password" style={inputStyle} />
                </div>
              </div>
              <button style={{...primaryBtn, width: isMobile ? '100%' : 'auto', padding: '12px 30px'}}>Update Password</button>

              <div style={{...divider, marginTop: '40px'}}></div>

              <div style={settingRow}>
                <div>
                  <h4 style={settingHeader}>Two-Factor Authentication</h4>
                  <p style={settingSub}>Extra layer of security for your maritime account.</p>
                </div>
                <label className="switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .switch { position: relative; display: inline-block; width: 50px; height: 26px; }
          .switch input { opacity: 0; width: 0; height: 0; }
          .slider { position: absolute; cursor: pointer; inset: 0; background-color: #e2e8f0; transition: .4s; border-radius: 34px; }
          .slider:before { position: absolute; content: ""; height: 18px; width: 18px; left: 4px; bottom: 4px; background-color: white; transition: .4s; border-radius: 50%; }
          input:checked + .slider { background-color: #d90429; }
          input:checked + .slider:before { transform: translateX(24px); }
          button:hover { filter: brightness(1.1); transform: translateY(-2px); }
          input:focus, select:focus, textarea:focus { border-color: #d90429 !important; box-shadow: 0 0 0 4px rgba(217, 4, 41, 0.1); }
        `}
      </style>
    </div>
  );
};

// Styles
const sectionTitle = { fontSize: '1.4rem', fontWeight: 900, color: '#001d3d', marginBottom: '30px', textTransform: 'uppercase' };
const subHeader = { fontSize: '1.1rem', fontWeight: 800, color: '#001d3d', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' };
const formGroup = { marginBottom: '25px' };
const labelStyle = { display: 'block', marginBottom: '10px', fontSize: '0.85rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' };
const inputStyle = {
  width: '100%', padding: '15px 20px', borderRadius: '15px', border: '2px solid #f1f5f9',
  background: '#f8fafc', fontSize: '1rem', fontWeight: '600', color: '#001d3d', outline: 'none', transition: '0.3s',
  boxSizing: 'border-box'
};

const divider = { height: '1px', background: '#f1f5f9', margin: '30px 0' };

const settingRow = { 
  display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
  padding: '25px 0', borderBottom: '1px solid #f1f5f9' 
};
const settingHeader = { margin: '0 0 5px 0', fontSize: '1rem', fontWeight: 800, color: '#001d3d' };
const settingSub = { margin: 0, fontSize: '0.85rem', color: '#64748b', fontWeight: '500' };

const primaryBtn = {
  background: '#d90429', color: '#fff', border: 'none', padding: '14px 25px',
  borderRadius: '18px', fontWeight: '800', cursor: 'pointer', fontSize: '0.85rem',
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', textTransform: 'uppercase',
  boxShadow: '0 8px 25px rgba(217, 4, 41, 0.3)', transition: '0.3s'
};

const secondaryBtn = {
    background: '#001d3d', color: '#fff', border: 'none', padding: '0 20px',
    borderRadius: '15px', fontWeight: '700', cursor: 'pointer', fontSize: '0.8rem',
    textTransform: 'uppercase', transition: '0.3s'
};

export default AdminSettings;