import React, { useState, useEffect } from 'react';

const AdminMarketing = ({ isSidebarExpanded = false }) => {
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth <= 1024 : false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState('dashboard');
  const [dateFilter, setDateFilter] = useState({ start: '2026-04-01', end: '2026-04-30' });
  
  // State for Folders/Expenses
  const [folders, setFolders] = useState([
    { id: 1, name: 'Enrollment Fees', amount: 620000, color: '#003566', count: 45, type: 'income' },
    { id: 2, name: 'Certificate Fees', amount: 150400, color: '#d90429', count: 120, type: 'income' },
    { id: 3, name: 'Marketing & Ads', amount: 45000, color: '#ffc300', count: 4, type: 'expense' },
    { id: 4, name: 'Payroll & Salaries', amount: 180000, color: '#7209b7', count: 12, type: 'expense' },
    { id: 5, name: 'Office Supplies', amount: 12000, color: '#64748b', count: 15, type: 'expense' }
  ]);

  // Theme Colors
  const COLORS = {
    primary: '#d90429', 
    primaryGlow: '#ef233c',
    navy: '#001d3d', 
    navyLight: '#003566',
    white: '#ffffff',
    lightBg: '#f4f7fa',
    gold: '#ffc300',
    navyGrad: 'linear-gradient(135deg, #001d3d 0%, #003566 100%)',
    success: '#06d6a0',
    purple: '#7209b7'
  };

  const currentMargin = isMobile ? '0px' : (isSidebarExpanded ? '280px' : '95px');

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleAddFolder = () => {
    const folderName = prompt("Enter Folder/Category Name:");
    if (folderName) {
      const newFolder = {
        id: Date.now(),
        name: folderName,
        amount: 0,
        color: COLORS.navyLight,
        count: 0,
        type: 'expense'
      };
      setFolders([...folders, newFolder]);
    }
  };

  const Icons = {
    Dashboard: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    Folder: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>,
    Calendar: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    Search: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    Plus: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    File: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>
  };

  const dailyIncome = [
    { day: 'Mon', amount: 45000 },
    { day: 'Tue', amount: 52000 },
    { day: 'Wed', amount: 38000 },
    { day: 'Thu', amount: 65000 },
    { day: 'Fri', amount: 48000 },
    { day: 'Sat', amount: 22000 },
    { day: 'Sun', amount: 15000 },
  ];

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
      
      {/* HEADER */}
      <div style={{
        padding: isMobile ? '30px 20px' : '50px 40px', background: COLORS.navyGrad, 
        color: 'white', borderRadius: isMobile ? '0' : '0 0 50px 50px',
        boxShadow: '0 15px 40px rgba(0, 29, 61, 0.25)', position: 'relative', zIndex: 10
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 900, margin: 0, textTransform: 'uppercase', letterSpacing: '-1.5px' }}>Grandline Marketing</h1>
            <p style={{ fontSize: '1rem', opacity: 0.7, margin: '8px 0 0', fontWeight: 500 }}>Maritime Financial Analytics & Expenses</p>
          </div>
          
          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.1)', padding: '10px 20px', borderRadius: '15px', gap: '15px', alignItems: 'center', border: '1px solid rgba(255,255,255,0.2)' }}>
            <Icons.Calendar />
            <input type="date" value={dateFilter.start} style={dateInputStyle} onChange={(e) => setDateFilter({...dateFilter, start: e.target.value})} />
            <span style={{ fontWeight: 800 }}>TO</span>
            <input type="date" value={dateFilter.end} style={dateInputStyle} onChange={(e) => setDateFilter({...dateFilter, end: e.target.value})} />
          </div>
        </div>
      </div>

      <div style={{ padding: isMobile ? '20px' : '40px' }}>
        
        {/* TAB NAVIGATION */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', background: '#e2e8f0', padding: '5px', borderRadius: '15px' }}>
            {[
              { id: 'dashboard', label: 'Financial Overview', icon: <Icons.Dashboard /> },
              { id: 'expenses', label: 'Expense Folders', icon: <Icons.Folder /> }
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '12px 25px', borderRadius: '12px', border: 'none', cursor: 'pointer',
                  fontWeight: '800', textTransform: 'uppercase', fontSize: '0.75rem',
                  background: activeTab === tab.id ? COLORS.white : 'transparent',
                  color: activeTab === tab.id ? COLORS.navy : '#64748b',
                  transition: '0.3s', boxShadow: activeTab === tab.id ? '0 4px 12px rgba(0,0,0,0.05)' : 'none'
                }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
            <div style={{ position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', display: 'flex' }}><Icons.Search /></div>
            <input 
              type="text" 
              placeholder="Search reports or folders..." 
              style={searchInputStyle}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {activeTab === 'dashboard' && (
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(12, 1fr)', gap: '30px' }}>
            
            {/* LEFT COLUMN: PIE CHART */}
            <div style={{ gridColumn: isMobile ? 'span 1' : 'span 5', ...statCardStyle, flexDirection: 'column', alignItems: 'center' }}>
              <h3 style={{ ...statLabel, marginBottom: '20px', alignSelf: 'flex-start' }}>Revenue vs Expense Breakdown</h3>
              <div style={{
                width: '220px', height: '220px', borderRadius: '50%',
                background: `conic-gradient(
                  ${COLORS.navyLight} 0% 60%, 
                  ${COLORS.primary} 60% 80%, 
                  ${COLORS.gold} 80% 90%, 
                  ${COLORS.purple} 90% 100%
                )`,
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative'
              }}>
                <div style={{ width: '140px', height: '140px', background: '#fff', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8' }}>TOTAL NET</span>
                  <span style={{ fontSize: '1.2rem', fontWeight: 900, color: COLORS.navy }}>₱770,400</span>
                </div>
              </div>
              <div style={{ marginTop: '25px', width: '100%' }}>
                <LegendItem color={COLORS.navyLight} label="Enrollments" value="60%" />
                <LegendItem color={COLORS.primary} label="Certificates" value="20%" />
                <LegendItem color={COLORS.gold} label="Marketing" value="10%" />
                <LegendItem color={COLORS.purple} label="Payroll" value="10%" />
              </div>
            </div>

            {/* RIGHT COLUMN: BAR GRAPH */}
            <div style={{ gridColumn: isMobile ? 'span 1' : 'span 7', ...statCardStyle, flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '30px' }}>
                <h3 style={statLabel}>Weekly Income Analysis</h3>
                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.success }}>+12.5% vs Last Week</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '250px', width: '100%', paddingBottom: '20px', borderBottom: '2px solid #f1f5f9' }}>
                {dailyIncome.map((data, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, gap: '10px' }}>
                    <div style={{ 
                        width: '70%', 
                        height: `${(data.amount / 70000) * 100}%`, 
                        background: COLORS.navyGrad, 
                        borderRadius: '8px 8px 0 0',
                        transition: '0.5s ease',
                        position: 'relative'
                      }}>
                        <div className="bar-hover" style={{ position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)', background: COLORS.navy, color: '#fff', padding: '4px 8px', borderRadius: '5px', fontSize: '0.6rem', fontWeight: 800 }}>
                          ₱{data.amount / 1000}k
                        </div>
                    </div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8' }}>{data.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* FOLDERS SECTION */}
        <div style={{ marginTop: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: COLORS.navy, textTransform: 'uppercase' }}>
              {activeTab === 'expenses' ? 'Expense & Document Management' : 'Recent Folders'}
            </h2>
            <button 
              onClick={handleAddFolder}
              style={{ 
                background: COLORS.navyGrad, color: 'white', border: 'none', 
                padding: '12px 20px', borderRadius: '15px', fontWeight: 800, 
                display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer',
                boxShadow: '0 10px 20px rgba(0, 29, 61, 0.2)'
              }}>
              <Icons.Plus /> ADD FOLDER
            </button>
          </div>

          <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            {folders.map(cat => (
              <div key={cat.id} style={{ ...folderCard, borderTop: `6px solid ${cat.color}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                  <div style={{ color: cat.color }}><Icons.Folder /></div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                     <label style={{ cursor: 'pointer', color: '#94a3b8' }} title="Attach File">
                        <Icons.File />
                        <input type="file" style={{ display: 'none' }} onChange={() => alert('File attached to ' + cat.name)} />
                     </label>
                     <span style={{ fontSize: '0.7rem', fontWeight: 900, color: '#94a3b8' }}>{cat.count} FILES</span>
                  </div>
                </div>
                <h4 style={{ margin: '0 0 5px 0', fontSize: '0.9rem', color: COLORS.navy }}>{cat.name}</h4>
                <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: cat.type === 'income' ? COLORS.success : COLORS.primary }}>
                  {cat.type === 'income' ? '+' : '-'}₱{cat.amount.toLocaleString()}
                </p>
                <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between' }}>
                   <button style={{ background: 'none', border: 'none', fontSize: '0.65rem', fontWeight: 800, color: COLORS.navyLight, cursor: 'pointer' }}>OPEN FOLDER</button>
                   <span style={{ fontSize: '0.6rem', color: '#cbd5e1', fontWeight: 700 }}>LAST UPDATED: TODAY</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>
        {`
          .bar-hover { opacity: 0; transition: 0.3s; }
          div:hover > .bar-hover { opacity: 1; }
          button:active { transform: scale(0.95); }
        `}
      </style>
    </div>
  );
};

// Internal Sub-components
const LegendItem = ({ color, label, value }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: color }}></div>
      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b' }}>{label}</span>
    </div>
    <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#001d3d' }}>{value}</span>
  </div>
);

// Styles
const dateInputStyle = {
    background: 'transparent', border: 'none', color: 'white', fontWeight: '700',
    outline: 'none', cursor: 'pointer', fontFamily: 'inherit'
};

const folderCard = {
    background: '#fff', padding: '25px', borderRadius: '25px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.03)', transition: '0.3s',
    cursor: 'pointer', border: '1px solid rgba(0,0,0,0.02)'
};

const statCardStyle = {
  background: '#fff', padding: '30px', borderRadius: '35px', display: 'flex',
  border: '1px solid rgba(0, 29, 61, 0.05)', boxShadow: '0 15px 35px rgba(0,0,0,0.03)'
};

const searchInputStyle = {
    width: '100%', padding: '14px 20px 14px 50px', borderRadius: '18px',
    border: '2px solid transparent', background: '#fff', outline: 'none',
    fontSize: '0.9rem', fontWeight: '600', color: '#001d3d', 
    boxShadow: '0 10px 25px rgba(0,0,0,0.04)'
};

const statLabel = { margin: 0, fontSize: '0.75rem', color: '#94a3b8', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' };

export default AdminMarketing;