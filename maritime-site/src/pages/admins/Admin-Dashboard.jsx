import React, { useState, useEffect } from 'react';

const AdminDashboard = ({ userName = "Administrator", isSidebarExpanded = false }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const [isTablet, setIsTablet] = useState(window.innerWidth <= 768);

  // Constants from your CSS variables
  const COLORS = {
    primary: '#d90429',
    primaryGlow: '#ef233c',
    navy: '#001d3d',
    navyLight: '#003566',
    white: '#ffffff',
    lightBg: '#f4f7fa',
    redGrad: 'linear-gradient(135deg, #d90429 0%, #8d021f 100%)',
    navyGrad: 'linear-gradient(135deg, #001d3d 0%, #003566 100%)'
  };

  const SIDEBAR_EXPANDED_WIDTH = '280px';
  const SIDEBAR_COLLAPSED_WIDTH = '95px';
  
  const currentMargin = isMobile ? '0px' : (isSidebarExpanded ? SIDEBAR_EXPANDED_WIDTH : SIDEBAR_COLLAPSED_WIDTH);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1024);
      setIsTablet(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(timer);
    };
  }, []);

  const Icons = {
    Users: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>,
    Book: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
    Revenue: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    Growth: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  };

  const stats = [
    { label: 'Total Students', value: '4,284', icon: <Icons.Users />, color: COLORS.navy, bg: 'rgba(0, 29, 61, 0.1)', trend: '+12%' },
    { label: 'Active Courses', value: '86', icon: <Icons.Book />, color: COLORS.primary, bg: 'rgba(217, 4, 41, 0.1)', trend: '+4' },
    { label: 'Monthly Revenue', value: '₱248.5K', icon: <Icons.Revenue />, color: COLORS.navy, bg: 'rgba(0, 29, 61, 0.1)', trend: '+18.2%' },
    { label: 'Avg. Progress', value: '76.4%', icon: <Icons.Growth />, color: COLORS.primary, bg: 'rgba(217, 4, 41, 0.1)', trend: '+5.4%' },
  ];

  const recentEnrollments = [
    { name: 'Monkey D. Luffy', course: 'Advanced Navigation', date: 'Oct 24', status: 'Paid', amount: '₱4,500' },
    { name: 'Roronoa Zoro', course: 'Master Swordplay', date: 'Oct 23', status: 'Pending', amount: '₱5,200' },
    { name: 'Nami Swan', course: 'Weather Science', date: 'Oct 23', status: 'Paid', amount: '₱3,800' },
    { name: 'Vinsmoke Sanji', course: 'Culinary Arts', date: 'Oct 22', status: 'Paid', amount: '₱4,100' },
  ];

  return (
    <div style={{ background: COLORS.lightBg, minHeight: '100vh', display: 'flex', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      
      <main style={{ 
        flex: 1,
        marginLeft: currentMargin, 
        padding: isMobile ? '15px' : '30px 40px',
        transition: 'all 0.4s cubic-bezier(0.2, 1, 0.3, 1)',
        maxWidth: `calc(100vw - ${currentMargin})`,
        boxSizing: 'border-box'
      }}>

        {/* HERO SECTION - Updated to Navy Grad from CSS */}
        <section style={{...heroBanner, background: COLORS.navyGrad}}>
          <div style={{ zIndex: 2, position: 'relative', display: 'flex', flexDirection: 'column', height: '100%' }}>
            
            <div style={heroHeaderRow}>
                <div style={userInfo}>
                    <div style={{...avatarCircle, background: COLORS.primary}}>
                        <span style={{ color: 'white', fontWeight: 800, fontSize: '1rem' }}>{userName.charAt(0)}</span>
                    </div>
                    <div>
                        <p style={welcomeLabel}>Logged in as</p>
                        <h4 style={userNameText}>{userName}</h4>
                    </div>
                </div>

                <div style={clockContainer}>
                    <div style={timeText}>{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</div>
                    <div style={dateText}>{currentTime.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</div>
                </div>
            </div>

            <hr style={divider} />

            <div style={{ marginTop: '5px' }}>
                <h2 style={{...heroTitle, fontFamily: 'Montserrat, sans-serif'}}>Welcome back, Dean {userName}! 🎓</h2>
                <p style={heroSub}>Your academy has grown by 12% this month. System is running at optimal capacity.</p>
                <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                    <button style={{...primaryBtn, background: COLORS.primary}}>Create New Course</button>
                    <button style={secondaryBtn}>Financial Reports</button>
                </div>
            </div>
          </div>
          <div style={{...heroCircle1, background: 'rgba(217, 4, 41, 0.15)'}}></div>
          <div style={{...heroCircle2, background: 'rgba(255, 255, 255, 0.05)'}}></div>
        </section>

        {/* STATS CARDS */}
        <div style={statsGrid}>
          {stats.map((stat, i) => (
            <div key={i} className="card-hover" style={statCard}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ ...iconBox, background: stat.bg, color: stat.color }}>{stat.icon}</div>
                <span style={{...trendBadge, color: COLORS.primary, background: 'rgba(217, 4, 41, 0.1)'}}>{stat.trend}</span>
              </div>
              <div style={{ marginTop: '15px' }}>
                <p style={statLabel}>{stat.label}</p>
                <h3 style={{...statValue, color: COLORS.navy}}>{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* ANALYTICS SECTION */}
        <div style={{ display: 'grid', gap: '25px', gridTemplateColumns: isMobile ? '1fr' : '1.5fr 1fr', marginBottom: '25px' }}>
          
          <div style={contentBlock}>
            <div style={blockHeader}>
              <h3 style={{...blockTitle, color: COLORS.navy}}>Revenue Analytics</h3>
              <select style={selectInput}><option>Last 7 Days</option></select>
            </div>
            <div style={{ height: '180px', width: '100%', marginTop: '10px', position: 'relative' }}>
              <svg width="100%" height="100%" viewBox="0 0 400 100" preserveAspectRatio="none">
                <path d="M0,80 Q50,20 100,50 T200,30 T300,60 T400,10" fill="none" stroke={COLORS.primary} strokeWidth="3" />
                <path d="M0,80 Q50,20 100,50 T200,30 T300,60 T400,10 V100 H0 Z" fill="url(#grad)" opacity="0.1" />
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={COLORS.primary} />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
              </svg>
              <div style={graphLabels}>
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>
          </div>

          <div style={contentBlock}>
            <h3 style={{...blockTitle, color: COLORS.navy}}>Course Popularity</h3>
            <div style={{ marginTop: '20px' }}>
              {[
                { name: 'STCW Mandatory', val: 85, color: COLORS.navy },
                { name: 'In-House Training', val: 62, color: COLORS.primary },
                { name: 'Technical Skills', val: 45, color: COLORS.navyLight }
              ].map((c, i) => (
                <div key={i} style={{ marginBottom: '15px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '5px', fontWeight: 600 }}>
                    <span style={{color: COLORS.navy}}>{c.name}</span>
                    <span style={{color: COLORS.primary}}>{c.val}%</span>
                  </div>
                  <div style={progBase}>
                    <div style={{ ...progFill, width: `${c.val}%`, background: c.color }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RECENT ENROLLMENTS */}
        <section style={contentBlock}>
          <div style={blockHeader}>
            <h3 style={{...blockTitle, color: COLORS.navy}}>Recent Enrollments</h3>
            <button style={{...textBtn, color: COLORS.primary}}>View All</button>
          </div>
          
          {isTablet ? (
            <div style={{ display: 'grid', gap: '12px' }}>
              {recentEnrollments.map((row, i) => (
                <div key={i} style={mobileCard}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontWeight: 800, color: COLORS.navy }}>{row.name}</span>
                    <span style={{ ...statusTag, background: row.status === 'Paid' ? 'rgba(6, 214, 160, 0.1)' : 'rgba(217, 4, 41, 0.1)', color: row.status === 'Paid' ? '#06d6a0' : COLORS.primary }}>
                      {row.status}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{row.course}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '0.75rem', fontWeight: 700 }}>
                    <span style={{ opacity: 0.6 }}>{row.date}</span>
                    <span style={{ color: COLORS.navy }}>{row.amount}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Student</th>
                    <th style={thStyle}>Course</th>
                    <th style={thStyle}>Date</th>
                    <th style={thStyle}>Amount</th>
                    <th style={thStyle}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentEnrollments.map((row, i) => (
                    <tr key={i} className="row-hover">
                      <td style={tdStyle}><b style={{color: COLORS.navy}}>{row.name}</b></td>
                      <td style={tdStyle}>{row.course}</td>
                      <td style={tdStyle}>{row.date}</td>
                      <td style={tdStyle}><b>{row.amount}</b></td>
                      <td style={tdStyle}>
                        <span style={{ ...statusTag, background: row.status === 'Paid' ? 'rgba(6, 214, 160, 0.1)' : 'rgba(217, 4, 41, 0.1)', color: row.status === 'Paid' ? '#06d6a0' : COLORS.primary }}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

      </main>

      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700;900&display=swap');
          .card-hover:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,29,61,0.1) !important; }
          .row-hover:hover { background: #f8fafc; }
          button:hover { filter: brightness(1.1); transform: translateY(-1px); transition: 0.3s; }
          button:active { transform: scale(0.97); }
        `}
      </style>
    </div>
  );
};

// --- STYLES (Dynamic parts handled above) ---
const heroBanner = {
  padding: '30px 40px', borderRadius: '24px', color: 'white', position: 'relative',
  overflow: 'hidden', marginBottom: '25px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
};

const heroHeaderRow = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' };
const userInfo = { display: 'flex', alignItems: 'center', gap: '15px' };
const avatarCircle = { width: '45px', height: '45px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid rgba(255,255,255,0.3)' };
const welcomeLabel = { margin: 0, fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' };
const userNameText = { margin: 0, fontSize: '1rem', fontWeight: 800, color: 'white' };
const clockContainer = { textAlign: 'right' };
const timeText = { fontSize: '1.2rem', fontWeight: 800, color: 'white', letterSpacing: '0.5px' };
const dateText = { fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', fontWeight: 600 };
const divider = { border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)', margin: '15px 0 20px' };
const heroTitle = { margin: 0, fontSize: '1.7rem', fontWeight: 900, textTransform: 'uppercase' };
const heroSub = { opacity: 0.8, margin: '10px 0 0', fontSize: '0.95rem', maxWidth: '450px' };
const heroCircle1 = { position: 'absolute', right: '-30px', top: '-30px', width: '200px', height: '200px', borderRadius: '50%', filter: 'blur(50px)' };
const heroCircle2 = { position: 'absolute', left: '20%', bottom: '-50px', width: '150px', height: '150px', borderRadius: '50%', filter: 'blur(50px)' };

const primaryBtn = { color: 'white', border: 'none', padding: '12px 25px', borderRadius: '50px', fontWeight: 800, cursor: 'pointer', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px' };
const secondaryBtn = { background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', padding: '12px 25px', borderRadius: '50px', fontWeight: 800, cursor: 'pointer', textTransform: 'uppercase', fontSize: '0.8rem' };

const statsGrid = { display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', marginBottom: '25px' };
const statCard = { background: 'white', padding: '22px', borderRadius: '25px', border: '1px solid rgba(0, 29, 61, 0.05)', transition: 'all 0.3s' };
const iconBox = { width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' };
const trendBadge = { fontSize: '0.65rem', fontWeight: 800, padding: '4px 10px', borderRadius: '50px' };
const statLabel = { margin: 0, fontSize: '0.75rem', fontWeight: 700, color: '#666', textTransform: 'uppercase' };
const statValue = { margin: '4px 0 0', fontSize: '1.5rem', fontWeight: 900 };

const contentBlock = { background: 'white', padding: '25px', borderRadius: '25px', border: '1px solid rgba(0, 29, 61, 0.05)', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' };
const blockHeader = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' };
const blockTitle = { margin: 0, fontSize: '1.1rem', fontWeight: 900, textTransform: 'uppercase', fontFamily: 'Montserrat, sans-serif' };
const textBtn = { background: 'none', border: 'none', fontWeight: 800, cursor: 'pointer', fontSize: '0.8rem', textTransform: 'uppercase' };
const selectInput = { padding: '8px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '0.75rem', outline: 'none', fontWeight: 600 };
const graphLabels = { display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700 };

const progBase = { height: '10px', background: '#f1f5f9', borderRadius: '50px', overflow: 'hidden' };
const progFill = { height: '100%', borderRadius: '50px', transition: 'width 1s ease' };

const tableStyle = { width: '100%', borderCollapse: 'collapse' };
const thStyle = { textAlign: 'left', padding: '15px 12px', fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 800 };
const tdStyle = { padding: '18px 12px', fontSize: '0.9rem', color: '#334155', borderTop: '1px solid #f1f5f9' };
const statusTag = { padding: '5px 12px', borderRadius: '50px', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase' };

const mobileCard = { padding: '18px', borderRadius: '20px', background: '#f8fafc', border: '1px solid #e2e8f0' };

export default AdminDashboard;