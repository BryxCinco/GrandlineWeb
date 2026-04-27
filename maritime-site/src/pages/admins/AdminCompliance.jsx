import React, { useState, useEffect } from 'react';

// --- VIEWUSER COMPONENT (Trainee Profile) ---
const ViewUser = ({ user, onBack }) => {
  const COLORS = {
    primary: '#d90429',
    navy: '#001d3d',
    navyLight: '#003566',
    white: '#ffffff',
    lightBg: '#f4f7fa',
    success: '#06d6a0',
    warning: '#ffd60a',
    danger: '#ef4444',
    navyGrad: 'linear-gradient(135deg, #001d3d 0%, #003566 100%)'
  };

  if (!user) return null;

  const ongoingCourses = [
    { id: 2, name: "Security Awareness Training (SDSD)", schedule: "Mon-Wed (08:00 AM)", instructor: "Capt. Rogers" },
  ];

  return (
    <div style={{ background: COLORS.lightBg, minHeight: '100vh', fontFamily: "'Montserrat', sans-serif", paddingBottom: '50px' }}>
      <div style={{ background: COLORS.navyGrad, padding: '40px 50px 100px 50px', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
          {/* MALINAW NA BACK BUTTON SA PROFILE */}
          <button onClick={onBack} style={backBtnInProfile}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px'}}><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            BACK TO LIST
          </button>
          <div>
            <h1 style={{ margin: 0, fontSize: '2.2rem', fontWeight: '900' }}>Trainee Profile</h1>
            <p style={{ opacity: 0.8, margin: 0 }}>SRN: <span style={{ color: COLORS.warning }}>{user.id || "N/A"}</span></p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '-60px', padding: '0 50px', display: 'grid', gridTemplateColumns: '380px 1fr', gap: '30px' }}>
        <div style={{ background: 'white', borderRadius: '35px', padding: '40px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
          <div style={{ width: '100px', height: '100px', borderRadius: '30px', background: COLORS.navyGrad, margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2.5rem', fontWeight: '900' }}>
            {user.name.charAt(0)}
          </div>
          <h2 style={{ textAlign: 'center', color: COLORS.navy, margin: 0 }}>{user.name}</h2>
          <p style={{ textAlign: 'center', color: COLORS.primary, fontWeight: '800' }}>DECK OFFICER</p>
          <div style={{ marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
            <DetailItem label="Email" value={user.email} />
            <DetailItem label="Status" value={user.status} />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
             <div style={{ background: 'white', borderRadius: '30px', padding: '30px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                <h3 style={{ color: COLORS.navy }}>Active Enrollments</h3>
                {ongoingCourses.map(c => (
                    <div key={c.id} style={{ padding: '20px', background: '#f8fafc', borderRadius: '15px', marginBottom: '10px', borderLeft: `5px solid ${COLORS.primary}` }}>
                        <div style={{ fontWeight: '800', color: COLORS.navy }}>{c.name}</div>
                        <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '5px' }}>Instructor: <b>{c.instructor}</b></div>
                    </div>
                ))}
             </div>
        </div>
      </div>
    </div>
  );
};

const DetailItem = ({ label, value }) => (
    <div style={{ marginBottom: '15px' }}>
        <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: '800', textTransform: 'uppercase' }}>{label}</div>
        <div style={{ fontWeight: '700', color: '#001d3d' }}>{value}</div>
    </div>
);

const backBtnInProfile = {
    background: '#ffffff', border: 'none', color: '#001d3d', padding: '12px 24px', 
    borderRadius: '15px', cursor: 'pointer', fontWeight: '900', display: 'flex', 
    alignItems: 'center', boxShadow: '0 10px 20px rgba(0,0,0,0.1)', fontSize: '0.8rem'
};


// --- MAIN ADMIN COMPLIANCE COMPONENT ---
const AdminCompliance = ({ isSidebarExpanded = false }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const [searchTerm, setSearchTerm] = useState("");
  
  const [view, setView] = useState('courses'); 
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [selectedTrainee, setSelectedTrainee] = useState(null);

  const COLORS = {
    primary: '#d90429',
    navy: '#001d3d',
    navyLight: '#003566',
    white: '#ffffff',
    lightBg: '#f4f7fa',
    gold: '#ffc300',
    navyGrad: 'linear-gradient(135deg, #001d3d 0%, #003566 100%)'
  };

  // DAGDAG NA COURSES PARA SA OJT PROJECT MO
  const data = [
    {
      id: 'BT',
      name: 'Basic Training (BT)',
      batches: [
        { 
          batchNo: 'BT-2024-001', instructor: 'Capt. Eduardo Riva', 
          trainees: [
            { id: 'T-101', name: 'Juan Dela Cruz', status: 'Valid', expiry: '2028-10-15', email: 'juan@example.com' },
            { id: 'T-102', name: 'Maria Santos', status: 'Expiring Soon', expiry: '2024-05-20', email: 'maria@example.com' }
          ]
        },
        { 
          batchNo: 'BT-2024-002', instructor: 'C/M Ricardo Jose', 
          trainees: [
            { id: 'T-104', name: 'Antonio Luna', status: 'Valid', expiry: '2029-01-05', email: 'antonio@example.com' }
          ]
        }
      ]
    },
    {
      id: 'PSCRB',
      name: 'Proficiency in Survival Craft (PSCRB)',
      batches: [
        { 
          batchNo: 'PSC-2024-A', instructor: '2/M Robert Wilson', 
          trainees: [
            { id: 'T-201', name: 'Pedro Penduko', status: 'Valid', expiry: '2027-12-10', email: 'pedro@example.com' }
          ]
        }
      ]
    },
    {
      id: 'SDSD',
      name: 'Ship Security Duties (SDSD)',
      batches: [
        { 
          batchNo: 'SD-2024-01', instructor: 'Sgt. Keroro', 
          trainees: [
            { id: 'T-401', name: 'Bong Go', status: 'Expiring Soon', expiry: '2024-06-12', email: 'bong@senate.com' }
          ]
        }
      ]
    },
    {
      id: 'GMDSS',
      name: 'GMDSS Radio Operator',
      batches: [
        { 
          batchNo: 'GMD-2024-01', instructor: 'Engr. Manuel L. Quezon', 
          trainees: [
            { id: 'T-501', name: 'Ramon Magsaysay', status: 'Valid', expiry: '2030-12-30', email: 'ramon@gov.ph' }
          ]
        }
      ]
    },
    {
      id: 'AFF',
      name: 'Advanced Fire Fighting (AFF)',
      batches: [
        { 
          batchNo: 'AFF-009', instructor: 'Capt. Burner', 
          trainees: [
            { id: 'T-601', name: 'Fireman Sam', status: 'Valid', expiry: '2029-05-05', email: 'sam@fire.com' }
          ]
        }
      ]
    }
  ];

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const currentMargin = isMobile ? '0px' : (isSidebarExpanded ? '280px' : '95px');

  const Icons = {
    ShieldCheck: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>,
    Back: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
    ChevronRight: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
    Search: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  };

  const handleBack = () => {
    if (view === 'profile') setView('trainees');
    else if (view === 'trainees') { setView('batches'); setSelectedBatch(null); }
    else if (view === 'batches') { setView('courses'); setSelectedCourse(null); }
  };

  const filteredCourses = data.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));

  if (view === 'profile') {
      return <ViewUser user={selectedTrainee} onBack={handleBack} />;
  }

  return (
    <div style={{ marginLeft: currentMargin, background: COLORS.lightBg, minHeight: '100vh', transition: 'all 0.5s', display: 'flex', flexDirection: 'column', maxWidth: `calc(100vw - ${currentMargin})`, fontFamily: "'Montserrat', sans-serif" }}>
      
      {/* HEADER SECTION */}
      <div style={{ padding: isMobile ? '30px 20px' : '50px 40px', background: COLORS.navyGrad, color: 'white', borderRadius: isMobile ? '0' : '0 0 50px 50px', boxShadow: '0 15px 40px rgba(0, 29, 61, 0.25)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
            {view !== 'courses' && (
                <button onClick={handleBack} style={backBtnStyle} title="Go Back">
                  <Icons.Back />
                </button>
            )}
            <div>
                <h1 style={{ fontSize: '2.2rem', fontWeight: 900, margin: 0, textTransform: 'uppercase', letterSpacing: '-1px' }}>
                    {view === 'courses' && "Compliance Monitor"}
                    {view === 'batches' && selectedCourse?.name}
                    {view === 'trainees' && `Batch: ${selectedBatch?.batchNo}`}
                </h1>
                <p style={{ fontSize: '1rem', opacity: 0.8, margin: '5px 0 0' }}>
                    {view === 'courses' && `Displaying ${filteredCourses.length} active maritime programs`}
                    {view === 'batches' && "Select a specific batch to view trainees"}
                    {view === 'trainees' && `Managed by: ${selectedBatch?.instructor}`}
                </p>
            </div>
        </div>
      </div>

      <div style={{ padding: isMobile ? '20px' : '40px' }}>

        {view === 'courses' && (
            <div style={{ position: 'relative', marginBottom: '35px', maxWidth: '600px' }}>
                <div style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: COLORS.navy }}><Icons.Search /></div>
                <input 
                    type="text" 
                    placeholder="Search for a course (e.g. Basic Training)..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={searchInputStyle}
                />
            </div>
        )}
        
        {/* VIEW: COURSES */}
        {view === 'courses' && (
          <div style={gridStyle}>
            {filteredCourses.map(course => (
              <div key={course.id} style={cardStyle} onClick={() => { setSelectedCourse(course); setView('batches'); }}>
                <div style={{ ...iconBox, background: 'rgba(217, 4, 41, 0.1)', color: COLORS.primary }}><Icons.ShieldCheck /></div>
                <div style={{ flex: 1 }}>
                  <h3 style={cardTitle}>{course.name}</h3>
                  <p style={cardSub}>{course.batches.length} Batches Found</p>
                </div>
                <Icons.ChevronRight />
              </div>
            ))}
          </div>
        )}

        {/* VIEW: BATCHES */}
        {view === 'batches' && (
          <div style={gridStyle}>
            {selectedCourse?.batches.map(batch => (
              <div key={batch.batchNo} style={cardStyle} onClick={() => { setSelectedBatch(batch); setView('trainees'); }}>
                <div style={{ flex: 1 }}>
                  <p style={statLabel}>Ref No.</p>
                  <h3 style={cardTitle}>{batch.batchNo}</h3>
                  <p style={{ ...cardSub, color: COLORS.navy, fontWeight: '700' }}>{batch.instructor}</p>
                </div>
                <div style={countBadge}>{batch.trainees.length} Trainees</div>
              </div>
            ))}
          </div>
        )}

        {/* VIEW: TRAINEES */}
        {view === 'trainees' && (
          <div style={tableWrapper}>
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
              <thead>
                <tr>
                  <th style={thStyle}>Full Name</th>
                  <th style={thStyle}>Email Address</th>
                  <th style={thStyle}>Expiry Date</th>
                  <th style={thStyle}>Status</th>
                  <th style={{ ...thStyle, textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {selectedBatch?.trainees.map(trainee => (
                  <tr key={trainee.id} className="row-item">
                    <td style={tdStyle}>
                      <div style={{ fontWeight: '800', color: COLORS.navy }}>{trainee.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>SRN: {trainee.id}</div>
                    </td>
                    <td style={tdStyle}>{trainee.email}</td>
                    <td style={tdStyle}><b>{trainee.expiry}</b></td>
                    <td style={tdStyle}>
                      <StatusBadge status={trainee.status} colors={COLORS} />
                    </td>
                    <td style={{ ...tdStyle, textAlign: 'right' }}>
                      <button 
                        style={actionBtnStyle}
                        onClick={() => { setSelectedTrainee(trainee); setView('profile'); }}
                      >
                        VIEW FULL PROFILE
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <style>{`
          .row-item:hover { background: #f8fafc; }
          .row-item td { padding: 25px 20px; border-bottom: 1px solid #f1f5f9; }
          button { transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1); }
          button:hover { transform: translateY(-3px); opacity: 0.95; cursor: pointer; }
          button:active { transform: translateY(0); }
      `}</style>
    </div>
  );
};

// --- STYLES ---
const StatusBadge = ({ status, colors }) => {
  let bgColor = 'rgba(6, 214, 160, 0.15)';
  let textColor = '#06d6a0';
  if (status === 'Expired') { bgColor = 'rgba(217, 4, 41, 0.15)'; textColor = colors.primary; }
  else if (status === 'Expiring Soon') { bgColor = 'rgba(255, 195, 0, 0.2)'; textColor = '#b8860b'; }
  return (
    <span style={{ padding: '8px 16px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '900', background: bgColor, color: textColor, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
      {status}
    </span>
  );
};

const searchInputStyle = {
    width: '100%', padding: '18px 20px 18px 60px', borderRadius: '25px', border: '2px solid #edf2f7',
    outline: 'none', fontWeight: '600', fontSize: '1rem', boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
    transition: '0.3s'
};
const gridStyle = { display: 'grid', gap: '25px', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' };
const cardStyle = { background: '#fff', padding: '30px', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer', boxShadow: '0 15px 35px rgba(0,0,0,0.04)', border: '1px solid rgba(0,0,0,0.02)' };
const cardTitle = { margin: 0, fontSize: '1.1rem', fontWeight: '900', color: '#001d3d' };
const cardSub = { margin: '5px 0 0', fontSize: '0.85rem', color: '#94a3b8', fontWeight: '600' };
const iconBox = { width: '55px', height: '55px', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' };
const countBadge = { background: '#001d3d', color: '#fff', padding: '10px 20px', borderRadius: '15px', fontSize: '0.8rem', fontWeight: '900' };
const tableWrapper = { background: '#fff', padding: '15px', borderRadius: '35px', boxShadow: '0 25px 60px rgba(0,0,0,0.06)', overflow: 'hidden' };
const thStyle = { textAlign: 'left', padding: '20px', color: '#94a3b8', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 900, borderBottom: '2px solid #f8fafc' };
const tdStyle = { verticalAlign: 'middle', fontSize: '0.9rem' };
const actionBtnStyle = { background: '#001d3d', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '14px', fontWeight: '900', fontSize: '0.7rem', cursor: 'pointer', letterSpacing: '1px' };
const backBtnStyle = { background: '#ffffff', border: 'none', color: '#001d3d', width: '50px', height: '50px', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' };
const statLabel = { margin: 0, fontSize: '0.65rem', color: '#94a3b8', fontWeight: '900', textTransform: 'uppercase' };

export default AdminCompliance;