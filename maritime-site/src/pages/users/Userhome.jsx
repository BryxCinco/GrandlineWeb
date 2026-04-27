import React, { useState, useEffect } from 'react';

const Icons = {
  Book: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>,
  Trophy: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 22V8a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v14"></path></svg>,
  Upload: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>,
  Check: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>,
  Alert: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>,
  X: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>,
  Calendar: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>,
  Info: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>,
  ChevronLeft: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>,
  ChevronRight: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>,
  MapPin: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>,
};

function Userhome({ userName = "Brian", isSidebarExpanded = false }) {
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth <= 1024 : false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [calDate, setCalDate] = useState(new Date());

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(timer);
    };
  }, []);

  const theme = {
    redGrad: 'linear-gradient(135deg, #d90429 0%, #8d021f 100%)',
    navy: '#001d3d',
    lightBg: '#f4f7fa',
    white: '#ffffff',
    border: '#eef2f6',
    textLight: '#94a3b8'
  };

  const currentMargin = isMobile ? '0px' : (isSidebarExpanded ? '280px' : '95px');

  const enrolledCourses = [
    { name: "Medical First Aid (MEFA)", regDate: "Apr 2, 2026", start: "Apr 2, 2026", end: "Apr 2, 2026", status: "Enrolled", payment: "Paid" },
    { name: "Medical Care (MECA)", regDate: "Apr 5, 2026", start: "Apr 5, 2026", end: "Apr 6, 2026", status: "Enrolled", payment: "Paid" },
    { name: "Ship Security Officer", regDate: "Apr 7, 2026", start: "Apr 7, 2026", end: "Apr 9, 2026", status: "Enrolled", payment: "Downpayment" },
  ];

  const completedCourses = [
    { name: "Basic Safety Training", regDate: "Mar 2, 2026", start: "Mar 2, 2026", end: "Mar 2, 2026", status: "Completed", payment: "Paid" },
    { name: "Crowd Management", regDate: "Mar 5, 2026", start: "Mar 5, 2026", end: "Mar 6, 2026", status: "Completed", payment: "Paid" },
  ];

  const changeMonth = (offset) => setCalDate(new Date(calDate.getFullYear(), calDate.getMonth() + offset, 1));
  const daysInMonth = new Date(calDate.getFullYear(), calDate.getMonth() + 1, 0).getDate();
  const firstDayIndex = new Date(calDate.getFullYear(), calDate.getMonth(), 1).getDay();
  const monthName = calDate.toLocaleString('default', { month: 'long' });

  return (
    <div style={{
      marginLeft: currentMargin,
      background: theme.lightBg,
      minHeight: '100vh',
      transition: 'all 0.4s cubic-bezier(0.2, 1, 0.3, 1)',
      width: isMobile ? '100%' : `calc(100vw - ${currentMargin})`,
      fontFamily: "'Montserrat', sans-serif",
      display: 'flex',
      flexDirection: 'column',
      overflowX: 'hidden'
    }}>
      
      {/* BANNER / HERO SECTION */}
      <header style={headerWrapper(isMobile, theme.redGrad)}>
        <div style={headerContent}>
          <div style={avatarWrapper}>
            <div style={avatarCircle}>
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}`} 
                alt="Profile" 
                style={{ width: '100%', borderRadius: '50%' }} 
              />
            </div>
          </div>

          <div style={heroText}>
            <span style={portalLabel}>GRANDLINE MARITIME • SEAFARER'S PORTAL</span>
            <h1 style={welcomeTitle(isMobile)}>Hi, {userName}! ⚓</h1>
            {!isMobile && (
              <div style={guideBox}>
                <Icons.Info />
                <span>Manage your training schedules, track completions, and monitor payment statuses for seamless deployment.</span>
              </div>
            )}
          </div>

          {!isMobile && (
            <div style={clockCard}>
              <div style={{ fontSize: '1.8rem', fontWeight: 900 }}>
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </div>
              <div style={{ fontSize: '0.7rem', fontWeight: 800, opacity: 0.8, textTransform: 'uppercase', marginTop: '5px' }}>
                {currentTime.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main style={mainContent}>
        
        {/* STATS ROW */}
        <div style={statsGrid}>
          <StatBox label="Active Enrollments" val="03" color="#3b82f6" icon={<Icons.Book />} />
          <StatBox label="Completed Courses" val="12" color="#10b981" icon={<Icons.Trophy />} />
          <StatBox label="Compliance Rate" val="100%" color="#f59e0b" icon={<Icons.Check />} />
          <StatBox label="Upcoming Expiry" val="12 Days" color="#d90429" icon={<Icons.Alert />} />
        </div>

        <div style={layoutGrid(isMobile)}>
          
          {/* LEFT SIDE */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            
            <section style={whiteCard}>
              <h3 style={cardTitle}>Your Enrolled Courses</h3>
              {isMobile ? (
                <div style={cardStack}>
                  {enrolledCourses.map((c, idx) => (
                    <div key={idx} style={mobileCourseCard} onClick={() => setSelectedCourse(c)}>
                      <div style={flexSpace}>
                        <strong style={{ color: theme.navy, fontSize: '0.95rem' }}>{c.name}</strong>
                        <span style={{ fontWeight: 800, color: c.payment === 'Paid' ? '#10b981' : '#f59e0b', fontSize: '0.7rem' }}>{c.payment.toUpperCase()}</span>
                      </div>
                      <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={statusBadge('#3b82f6')}>{c.start}</span>
                        <span style={{ fontSize: '0.75rem', color: theme.textLight }}>Reg: {c.regDate}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={tableLayout}>
                    <thead>
                      <tr>
                        <th style={thStyle}>Course Name</th>
                        <th style={thStyle}>Registration</th>
                        <th style={thStyle}>Schedule</th>
                        <th style={thStyle}>Payment</th>
                      </tr>
                    </thead>
                    <tbody>
                      {enrolledCourses.map((c, idx) => (
                        <tr key={idx} style={trStyle} onClick={() => setSelectedCourse(c)}>
                          <td style={tdStyle}><strong>{c.name}</strong></td>
                          <td style={tdStyle}>{c.regDate}</td>
                          <td style={tdStyle}><span style={statusBadge('#3b82f6')}>{c.start}</span></td>
                          <td style={tdStyle}>
                            <span style={{ fontWeight: 800, color: c.payment === 'Paid' ? '#10b981' : '#f59e0b', fontSize: '0.75rem' }}>{c.payment.toUpperCase()}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section style={whiteCard}>
              <h3 style={cardTitle}>Recent Completions</h3>
              {isMobile ? (
                <div style={cardStack}>
                  {completedCourses.map((c, idx) => (
                    <div key={idx} style={mobileCourseCard} onClick={() => setSelectedCourse(c)}>
                      <div style={flexSpace}>
                        <strong style={{ color: theme.navy, fontSize: '0.95rem' }}>{c.name}</strong>
                        <span style={statusBadge('#10b981')}>COMPLETED</span>
                      </div>
                      <p style={{ margin: '10px 0 0', fontSize: '0.75rem', color: theme.textLight }}>Completed on: <strong>{c.start}</strong></p>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={tableLayout}>
                    <thead>
                      <tr>
                        <th style={thStyle}>Course Name</th>
                        <th style={thStyle}>Date Completed</th>
                        <th style={thStyle}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {completedCourses.map((c, idx) => (
                        <tr key={idx} style={trStyle} onClick={() => setSelectedCourse(c)}>
                          <td style={tdStyle}><strong>{c.name}</strong></td>
                          <td style={tdStyle}>{c.start}</td>
                          <td style={tdStyle}><span style={statusBadge('#10b981')}>COMPLETED</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>

          {/* RIGHT SIDE: TOOLS, CALENDAR, MAP */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <div style={whiteCard}>
              <h3 style={cardTitle}>Quick Actions</h3>
              <button style={actionBtn}><Icons.Upload /> UPLOAD DOCUMENTS</button>
              <div style={actionGrid}>
                <div style={actionSubItem}>💳 Billing</div>
                <div style={actionSubItem}>📄 Records</div>
              </div>
            </div>

            <div style={whiteCard}>
              <div style={flexSpace}>
                <h3 style={cardTitle}><Icons.Calendar /> Schedule</h3>
                <div style={{ display: 'flex', gap: '5px' }}>
                   <button onClick={() => changeMonth(-1)} style={calBtn}><Icons.ChevronLeft /></button>
                   <button onClick={() => changeMonth(1)} style={calBtn}><Icons.ChevronRight /></button>
                </div>
              </div>
              <div style={calContainer}>
                <div style={calMonthName}>{monthName} {calDate.getFullYear()}</div>
                <div style={calGrid}>
                  {['S','M','T','W','T','F','S'].map(d => <div key={d} style={calLabel}>{d}</div>)}
                  {Array(firstDayIndex).fill(null).map((_, i) => <div key={`e-${i}`} />)}
                  {[...Array(daysInMonth)].map((_, i) => {
                    const day = i + 1;
                    const isApril26 = calDate.getMonth() === 3 && calDate.getFullYear() === 2026;
                    const isToday = isApril26 && (day === 2 || day === 5 || day === 7);
                    return (
                      <div key={i} style={{
                        ...calDay, 
                        background: isToday ? theme.redGrad : 'transparent',
                        color: isToday ? 'white' : theme.navy,
                        fontWeight: isToday ? 900 : 600,
                        boxShadow: isToday ? '0 5px 15px rgba(217, 4, 41, 0.3)' : 'none'
                      }}>{day}</div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* NEW MAP SECTION */}
<div style={{ ...whiteCard, padding: '20px' }}>
  <h3 style={{ ...cardTitle, marginBottom: '15px' }}><Icons.MapPin /> Center Location</h3>
  <div style={{ borderRadius: '20px', overflow: 'hidden', height: '180px', border: '1px solid #eef2f6' }}>
    <iframe 
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.3413809627725!2d120.97931217585507!3d14.58021008589998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397ca2399999999%3A0x7d2870428d09598a!2sTM%20Kalaw%20Center!5e0!3m2!1sen!2sph!4v1711111111111!5m2!1sen!2sph" 
      width="100%" 
      height="100%" 
      style={{ border: 0 }} 
      allowFullScreen="" 
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      title="Grandline Maritime Location"
    ></iframe>
  </div>
  <p style={{ fontSize: '0.65rem', color: theme.textLight, marginTop: '12px', textAlign: 'center', fontWeight: 600 }}>
    TM Kalaw Center Bldg, Ermita, Manila
  </p>
</div>

            <div style={expiryAlert}>
              <Icons.Alert />
              <div>
                <div style={{fontSize: '0.75rem', fontWeight: 900}}>MEDICAL EXPIRING</div>
                <div style={{fontSize: '0.7rem', opacity: 0.8}}>Please renew within 12 days.</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* MODAL VIEW */}
      {selectedCourse && (
        <div style={overlay} onClick={() => setSelectedCourse(null)}>
          <div style={modal} onClick={e => e.stopPropagation()}>
            <div style={modalHeader}>
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 900 }}>COURSE DETAILS</h2>
              <button onClick={() => setSelectedCourse(null)} style={closeBtn}><Icons.X /></button>
            </div>
            <div style={{ padding: '30px' }}>
              <ModalRow label="Course" val={selectedCourse.name} />
              <ModalRow label="Registration" val={selectedCourse.regDate} />
              <ModalRow label="Schedule" val={`${selectedCourse.start} - ${selectedCourse.end}`} />
              <ModalRow label="Status" val={selectedCourse.status} />
              <button style={closeModalBtn} onClick={() => setSelectedCourse(null)}>CLOSE WINDOW</button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        button { cursor: pointer; border: none; transition: 0.3s; }
        button:hover { transform: translateY(-2px); filter: brightness(1.1); }
        tr:hover { background: #f8fafc; cursor: pointer; }
        .course-card:active { transform: scale(0.98); }
      `}</style>
    </div>
  );
}

/* --- COMPONENTS --- */
const StatBox = ({ label, val, color, icon }) => (
  <div style={statCard}>
    <div style={flexSpace}>
      <span style={{ fontSize: '1.8rem', fontWeight: 900, color }}>{val}</span>
      <div style={{ color, opacity: 0.8 }}>{icon}</div>
    </div>
    <span style={statLabelStyle}>{label}</span>
  </div>
);

const ModalRow = ({ label, val }) => (
  <div style={mRow}>
    <span style={mLabel}>{label}</span>
    <span style={mVal}>{val}</span>
  </div>
);

/* --- STYLES --- */
const headerWrapper = (isMobile, grad) => ({
  background: grad,
  padding: isMobile ? '40px 20px 60px' : '50px 4% 80px',
  color: 'white',
  borderRadius: isMobile ? '0' : '0 0 40px 40px',
  boxShadow: '0 15px 30px rgba(217, 4, 41, 0.12)',
});

const headerContent = { display: 'flex', alignItems: 'center', gap: '35px', width: '100%', position: 'relative' };
const avatarWrapper = { position: 'relative', width: '100px', height: '100px', flexShrink: 0 };
const avatarCircle = { width: '100%', height: '100%', borderRadius: '50%', border: '4px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.1)', padding: '4px' };
const heroText = { flex: 1 };
const portalLabel = { fontSize: '0.65rem', fontWeight: 900, letterSpacing: '1.5px', opacity: 0.8, display: 'block', marginBottom: '8px' };
const welcomeTitle = (isMobile) => ({ fontSize: isMobile ? '1.8rem' : '2.6rem', fontWeight: 900, margin: 0, letterSpacing: '-1px' });
const guideBox = { display: 'flex', alignItems: 'center', gap: '10px', marginTop: '15px', background: 'rgba(255,255,255,0.15)', padding: '12px 20px', borderRadius: '15px', fontSize: '0.8rem', maxWidth: '600px', backdropFilter: 'blur(5px)' };
const clockCard = { background: 'rgba(255,255,255,0.15)', padding: '20px 30px', borderRadius: '25px', backdropFilter: 'blur(10px)', textAlign: 'right', border: '1px solid rgba(255,255,255,0.2)' };

const mainContent = { padding: '0 4% 50px', marginTop: '-40px' };
const statsGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' };
const statCard = { background: 'white', padding: '25px', borderRadius: '22px', boxShadow: '0 10px 25px rgba(0,0,0,0.03)', border: '1px solid #eef2f6', display: 'flex', flexDirection: 'column' };
const statLabelStyle = { fontSize: '0.65rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginTop: '8px', letterSpacing: '0.5px' };

const layoutGrid = (isMobile) => ({ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr', gap: '25px' });
const whiteCard = { background: 'white', padding: '30px', borderRadius: '28px', boxShadow: '0 10px 30px rgba(0,0,0,0.02)', border: '1px solid #eef2f6' };
const cardTitle = { fontSize: '0.9rem', fontWeight: 900, color: '#001d3d', textTransform: 'uppercase', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' };

const tableLayout = { width: '100%', borderCollapse: 'collapse' };
const thStyle = { textAlign: 'left', padding: '12px 15px', fontSize: '0.65rem', color: '#94a3b8', borderBottom: '2px solid #f1f5f9', textTransform: 'uppercase', fontWeight: 800 };
const tdStyle = { padding: '15px', fontSize: '0.85rem', color: '#1e293b', borderBottom: '1px solid #f1f5f9' };
const trStyle = { transition: '0.2s' };
const statusBadge = (color) => ({ background: `${color}10`, color, padding: '5px 12px', borderRadius: '10px', fontSize: '0.65rem', fontWeight: 800, border: `1px solid ${color}20` });

const cardStack = { display: 'flex', flexDirection: 'column', gap: '15px' };
const mobileCourseCard = { background: '#f8fafc', padding: '20px', borderRadius: '18px', border: '1px solid #eef2f6', cursor: 'pointer', transition: '0.2s' };

const actionBtn = { width: '100%', background: '#d90429', color: 'white', padding: '16px', borderRadius: '15px', fontWeight: 800, fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', boxShadow: '0 8px 20px rgba(217, 4, 41, 0.2)' };
const actionGrid = { marginTop: '15px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' };
const actionSubItem = { padding: '15px', background: '#f8fafc', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 800, color: '#001d3d', border: '1px solid #eef2f6', textAlign: 'center' };

const calContainer = { padding: '15px', background: '#f8fafc', borderRadius: '20px' };
const calMonthName = { textAlign: 'center', fontWeight: 900, color: '#001d3d', marginBottom: '15px', fontSize: '0.8rem', textTransform: 'uppercase' };
const calGrid = { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' };
const calLabel = { textAlign: 'center', fontSize: '0.65rem', fontWeight: 900, color: '#94a3b8', paddingBottom: '8px' };
const calDay = { height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', borderRadius: '10px' };
const calBtn = { background: 'white', border: '1px solid #eef2f6', borderRadius: '8px', padding: '5px', color: '#001d3d' };
const flexSpace = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' };

const expiryAlert = { padding: '20px', borderRadius: '22px', background: '#fff5f5', color: '#d90429', display: 'flex', alignItems: 'center', gap: '15px', border: '1px solid #ffebeb' };

const overlay = { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(8px)' };
const modal = { background: 'white', width: '90%', maxWidth: '450px', borderRadius: '35px', overflow: 'hidden', boxShadow: '0 25px 50px rgba(0,0,0,0.1)' };
const modalHeader = { padding: '25px 30px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' };
const closeBtn = { background: 'none', color: '#94a3b8' };
const mRow = { display: 'flex', justifyContent: 'space-between', padding: '15px 0', borderBottom: '1px solid #f1f5f9' };
const mLabel = { fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' };
const mVal = { fontSize: '0.9rem', fontWeight: 700, color: '#001d3d' };
const closeModalBtn = { width: '100%', marginTop: '20px', padding: '15px', borderRadius: '15px', background: '#001d3d', color: 'white', fontWeight: 800, fontSize: '0.8rem' };

export default Userhome;