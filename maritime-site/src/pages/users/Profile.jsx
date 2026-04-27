import React, { useState, useEffect } from 'react';

/**
 * TRAINEE PROFILE COMPONENT - FULL WIDTH
 * Updated with Real SVG Icons (Professional Look)
 */
function Profile({ userName = "Brian", isSidebarExpanded = false }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const SIDEBAR_EXPANDED_WIDTH = '280px';
  const SIDEBAR_COLLAPSED_WIDTH = '95px';
  const currentMargin = isMobile ? '0px' : (isSidebarExpanded ? SIDEBAR_EXPANDED_WIDTH : SIDEBAR_COLLAPSED_WIDTH);

  const theme = {
    redGrad: 'linear-gradient(135deg, #d90429 0%, #8d021f 100%)',
    navy: '#001d3d',
    lightBg: '#f4f7fa',
    white: '#ffffff',
    border: '#eef2f6',
    textLight: '#94a3b8'
  };

  const userData = {
    fullName: userName,
    rank: "Deck Officer / 3rd Mate",
    email: "brian.seaman@grandline.com",
    srn: "SRN-2024-8812",
    contact: "+63 912 345 6789",
    address: "Guiguinto, Bulacan, Philippines",
    birthdate: "May 15, 1995",
    vessel: "MV Global Explorer",
    company: "Maritime Shipping Corp.",
    emergencyContact: "Maria Dela Cruz (Wife) - 0917-xxx-xxxx",
    stats: { completed: 12, ongoing: 2, certificates: 8, points: 1450 }
  };

  return (
    <div style={{
      marginLeft: currentMargin,
      background: theme.lightBg,
      minHeight: '100vh',
      transition: 'all 0.4s cubic-bezier(0.2, 1, 0.3, 1)',
      width: `calc(100vw - ${currentMargin})`,
      fontFamily: "'Montserrat', sans-serif",
      display: 'flex',
      flexDirection: 'column'
    }}>
      
      {/* 1. HERO HEADER */}
      <header style={headerStyle(isMobile, theme.redGrad)}>
        <div style={headerLayout}>
          <div style={avatarWrapper}>
            <img 
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.fullName}`} 
              alt="Profile" 
              style={avatarImg} 
            />
            <div style={editBadge}>
              <IconEdit size={16} />
            </div>
          </div>
          <div style={userHeroText}>
            <div style={badgeRow}>
              <span style={rankTag}>{userData.rank}</span>
              <span style={statusBadge}>Active Trainee</span>
            </div>
            <h1 style={nameStyle(isMobile)}>{userData.fullName}</h1>
            <div style={quickStats}>
              <span style={quickStatItem}><IconMail size={16} /> {userData.email}</span>
              <span style={quickStatItem}><IconId size={16} /> {userData.srn}</span>
              <span style={quickStatItem}><IconMap size={16} /> {userData.address}</span>
            </div>
          </div>
          {!isMobile && (
            <div style={pointsCard}>
              <span style={{ fontSize: '0.7rem', fontWeight: 800, opacity: 0.8 }}>LOYALTY POINTS</span>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <IconStar size={24} color="#ffd60a" /> {userData.stats.points}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* 2. MAIN CONTENT AREA */}
      <main style={contentArea}>
        
        <div style={statsGrid}>
          <StatBox label="Courses Completed" val={userData.stats.completed} color="#10b981" icon={<IconCheck size={28} />} />
          <StatBox label="Ongoing Training" val={userData.stats.ongoing} color="#3b82f6" icon={<IconClock size={28} />} />
          <StatBox label="Valid Certificates" val={userData.stats.certificates} color="#f59e0b" icon={<IconFileText size={28} />} />
          <StatBox label="Profile Strength" val="85%" color="#d90429" icon={<IconShield size={28} />} />
        </div>

        <div style={masterGrid(isMobile)}>
          
          <div style={infoCard}>
            <h3 style={cardTitle}>Personal & Contact</h3>
            <div style={detailsList}>
              <InfoItem label="Full Legal Name" value={userData.fullName} />
              <InfoItem label="Date of Birth" value={userData.birthdate} />
              <InfoItem label="Mobile Number" value={userData.contact} />
              <InfoItem label="Email Address" value={userData.email} />
              <InfoItem label="Residential Address" value={userData.address} />
            </div>
          </div>

          <div style={infoCard}>
            <h3 style={cardTitle}>Professional Profile</h3>
            <div style={detailsList}>
              <InfoItem label="SRN (Seafarer Record No.)" value={userData.srn} />
              <InfoItem label="Current Affiliation" value={userData.company} />
              <InfoItem label="Last Assigned Vessel" value={userData.vessel} />
              <InfoItem label="Emergency Contact Person" value={userData.emergencyContact} />
              <div style={{ marginTop: '10px', padding: '15px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <p style={{ margin: 0, fontSize: '0.7rem', fontWeight: 800, color: theme.navy }}>VESSEL TYPE PREFERENCE</p>
                  <p style={{ margin: '5px 0 0', fontSize: '0.85rem', color: '#64748b' }}>Oil/Chemical Tankers, Bulk Carriers</p>
              </div>
            </div>
          </div>

          <div style={{ ...infoCard, display: 'flex', flexDirection: 'column' }}>
            <h3 style={cardTitle}>Account Settings</h3>
            <div style={detailsList}>
               <div style={actionRow}>
                  <div>
                    <div style={actionLabel}>Password</div>
                    <div style={actionSub}>Last changed 3 months ago</div>
                  </div>
                  <button style={smallBtn}>Update</button>
               </div>
               <div style={actionRow}>
                  <div>
                    <div style={actionLabel}>Two-Factor Auth</div>
                    <div style={actionSub}>Enabled (SMS)</div>
                  </div>
                  <button style={smallBtn}>Manage</button>
               </div>
               <div style={actionRow}>
                  <div>
                    <div style={actionLabel}>Notification Prefs</div>
                    <div style={actionSub}>Email & Push Alerts</div>
                  </div>
                  <button style={smallBtn}>Edit</button>
               </div>
            </div>
            
            <div style={{ marginTop: 'auto', paddingTop: '20px' }}>
              <button style={primaryActionBtn}>Edit Full Profile</button>
              <button style={secondaryActionBtn}>Download Data Sheet (PDF)</button>
            </div>
          </div>

        </div>
      </main>

      <style>{`
        button { transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1); cursor: pointer; }
        button:hover { filter: brightness(1.1); transform: translateY(-2px); }
        .info-item-container:hover { background: #f1f5f9; }
      `}</style>
    </div>
  );
}

/* --- SVG ICON COMPONENTS (REAL ICONS) --- */
const IconMail = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);
const IconId = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 8h10"/><path d="M7 12h10"/><path d="M7 16h6"/></svg>
);
const IconMap = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
);
const IconCheck = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
);
const IconClock = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
);
const IconFileText = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14.5 2 14.5 7.5 20 7.5"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
);
const IconShield = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
);
const IconStar = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
);
const IconEdit = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
);

/* --- SUB-COMPONENTS --- */
function StatBox({ label, val, color, icon }) {
  return (
    <div style={statBoxStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
        <span style={{ fontSize: '1.8rem', fontWeight: 900, color }}>{val}</span>
        <span style={{ color }}>{icon}</span>
      </div>
      <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginTop: '5px' }}>{label}</span>
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div className="info-item-container" style={infoItemStyle}>
      <label style={labelStyle}>{label}</label>
      <div style={infoValueStyle}>{value}</div>
    </div>
  );
}

/* --- STYLES --- */
const headerStyle = (isMobile, grad) => ({
  background: grad,
  padding: isMobile ? '40px 20px 60px' : '50px 4% 80px',
  color: 'white',
  borderRadius: isMobile ? '0' : '0 0 40px 40px',
  boxShadow: '0 15px 30px rgba(217, 4, 41, 0.12)',
});

const headerLayout = { display: 'flex', alignItems: 'center', gap: '35px', width: '100%', position: 'relative' };
const avatarWrapper = { position: 'relative', width: '130px', height: '130px', flexShrink: 0 };
const avatarImg = { width: '100%', height: '100%', borderRadius: '50%', border: '5px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.1)' };
const editBadge = { position: 'absolute', bottom: '5px', right: '5px', background: '#001d3d', color: 'white', width: '35px', height: '35px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid #fff' };

const userHeroText = { flex: 1 };
const badgeRow = { display: 'flex', gap: '10px', marginBottom: '10px' };
const rankTag = { background: 'rgba(255,255,255,0.2)', padding: '5px 15px', borderRadius: '10px', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' };
const statusBadge = { background: '#10b981', padding: '5px 15px', borderRadius: '10px', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase' };

const nameStyle = (isMobile) => ({ fontSize: isMobile ? '1.8rem' : '2.8rem', fontWeight: 900, margin: '0 0 10px' });
const quickStats = { display: 'flex', gap: '20px', flexWrap: 'wrap', opacity: 0.9, fontSize: '0.9rem' };
const quickStatItem = { display: 'flex', alignItems: 'center', gap: '8px' };

const pointsCard = { background: 'rgba(255,255,255,0.15)', padding: '20px 30px', borderRadius: '25px', backdropFilter: 'blur(10px)', textAlign: 'center', border: '1px solid rgba(255,255,255,0.2)' };

const contentArea = { padding: '0 4% 50px', marginTop: '-40px' };
const statsGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' };
const statBoxStyle = { background: 'white', padding: '25px', borderRadius: '22px', boxShadow: '0 10px 25px rgba(0,0,0,0.03)', border: '1px solid #eef2f6' };

const masterGrid = (isMobile) => ({ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1.2fr 1fr', gap: '25px', alignItems: 'stretch' });

const infoCard = { background: 'white', padding: '30px', borderRadius: '28px', boxShadow: '0 10px 30px rgba(0,0,0,0.02)', border: '1px solid #eef2f6' };
const cardTitle = { fontSize: '1rem', fontWeight: 900, color: '#001d3d', textTransform: 'uppercase', marginBottom: '25px', borderBottom: '2px solid #f1f5f9', paddingBottom: '12px', letterSpacing: '0.5px' };

const detailsList = { display: 'flex', flexDirection: 'column', gap: '12px' };
const infoItemStyle = { padding: '12px 15px', borderRadius: '14px', transition: '0.2s', border: '1px solid transparent' };
const labelStyle = { fontSize: '0.65rem', fontWeight: 800, color: '#94a3b8', letterSpacing: '0.8px', display: 'block', marginBottom: '4px', textTransform: 'uppercase' };
const infoValueStyle = { fontSize: '0.95rem', fontWeight: 700, color: '#001d3d' };

const actionRow = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f1f5f9' };
const actionLabel = { fontSize: '0.85rem', fontWeight: 700, color: '#001d3d' };
const actionSub = { fontSize: '0.7rem', color: '#94a3b8' };
const smallBtn = { padding: '6px 12px', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', fontSize: '0.7rem', fontWeight: 800, color: '#64748b' };

const primaryActionBtn = { width: '100%', padding: '16px', background: '#001d3d', color: 'white', border: 'none', borderRadius: '15px', fontWeight: 800, fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: '12px', boxShadow: '0 8px 20px rgba(0,29,61,0.15)' };
const secondaryActionBtn = { width: '100%', padding: '16px', background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '15px', fontWeight: 800, fontSize: '0.9rem', textTransform: 'uppercase' };

export default Profile;