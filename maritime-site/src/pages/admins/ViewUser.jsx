import React from 'react';

const ViewUser = ({ user, onBack }) => {
  // Theme Colors (Consistent with Admin Dashboard)
  const COLORS = {
    primary: '#d90429', // Red
    navy: '#001d3d',    // Deep Navy
    navyLight: '#003566',
    white: '#ffffff',
    lightBg: '#f4f7fa',
    success: '#06d6a0',
    warning: '#ffd60a',
    danger: '#ef4444',
    navyGrad: 'linear-gradient(135deg, #001d3d 0%, #003566 100%)'
  };

  if (!user) return null;

  // Mock data for Courses
  const completedCourses = [
    { id: 1, name: "Basic Safety Training (BST)", date: "Mar 05, 2026", score: "95%" },
    { id: 4, name: "Crowd Management", date: "Feb 20, 2026", score: "88%" }
  ];

  const ongoingCourses = [
    { id: 2, name: "Security Awareness Training (SDSD)", schedule: "Mon-Wed (08:00 AM)", instructor: "Capt. Rogers" },
    { id: 3, name: "Advanced Firefighting", schedule: "Tue-Thu (01:00 PM)", instructor: "Engr. Smith" }
  ];

  return (
    <div style={{ 
      background: COLORS.lightBg, 
      minHeight: '100vh', 
      fontFamily: "'Montserrat', sans-serif",
      paddingBottom: '50px' 
    }}>
      {/* HEADER SECTION */}
      <div style={{
        background: COLORS.navyGrad,
        padding: '40px 50px 100px 50px',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
          <button 
            onClick={onBack}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'white',
              padding: '12px 20px',
              borderRadius: '15px',
              cursor: 'pointer',
              fontWeight: '700',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: '0.3s'
            }}
          >
            ← Back to Directory
          </button>
          <div>
            <h1 style={{ margin: 0, fontSize: '2.2rem', fontWeight: '900', letterSpacing: '-1px' }}>Trainee Profile</h1>
            <p style={{ opacity: 0.8, margin: 0, fontWeight: '500' }}>Viewing record for SRN: <span style={{ color: COLORS.warning }}>{user.srn}</span></p>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{ background: COLORS.white, color: COLORS.navy, border: 'none', padding: '14px 28px', borderRadius: '15px', fontWeight: '800', cursor: 'pointer', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>Edit Information</button>
            <button style={{ background: COLORS.primary, color: 'white', border: 'none', padding: '14px 28px', borderRadius: '15px', fontWeight: '800', cursor: 'pointer', boxShadow: '0 10px 20px rgba(217, 4, 41, 0.3)' }}>Download Transcript</button>
        </div>
      </div>

      {/* PROFILE CONTENT */}
      <div style={{ marginTop: '-60px', padding: '0 50px', display: 'grid', gridTemplateColumns: '380px 1fr', gap: '30px' }}>
        
        {/* LEFT COLUMN: IDENTIFICATION & BIO */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          <div style={{ background: 'white', borderRadius: '35px', padding: '40px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', textAlign: 'center' }}>
            <div style={{ 
              width: '130px', height: '130px', borderRadius: '45px', 
              background: COLORS.navyGrad, margin: '0 auto 25px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontSize: '3.5rem', fontWeight: '900',
              boxShadow: '0 15px 30px rgba(0,29,61,0.2)'
            }}>
              {user.name.charAt(0)}
            </div>
            <h2 style={{ color: COLORS.navy, margin: '0 0 5px 0', fontSize: '1.7rem', fontWeight: '900' }}>{user.name}</h2>
            <div style={{ color: COLORS.primary, fontWeight: '800', fontSize: '0.95rem', marginBottom: '25px', letterSpacing: '1px' }}>{user.rank.toUpperCase()}</div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left', borderTop: '1px solid #f1f5f9', paddingTop: '25px' }}>
              <DetailItem label="Official SRN" value={user.srn} isCode />
              <DetailItem label="Email Address" value={user.email} />
              <DetailItem label="Mobile Number" value={user.phone} />
              <DetailItem label="Date Registered" value={user.dateRegistered} />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: PROGRESS, COURSES & DOCUMENTS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* TOP STATS ROW */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
            <StatBlock label="Assigned Dept" value="Maritime Deck" color={COLORS.navy} />
            <StatBlock label="Courses Complete" value={`${completedCourses.length} Modules`} color={COLORS.success} />
            <StatBlock label="Account Status" value={user.status} color={user.status === 'Active' ? COLORS.success : COLORS.warning} />
          </div>

          {/* ONGOING COURSES SECTION */}
          <div style={{ background: 'white', borderRadius: '35px', padding: '35px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color: COLORS.navy, marginTop: 0, marginBottom: '25px', fontSize: '1.3rem', fontWeight: '800' }}>Ongoing Enrollment (Admin Management)</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {ongoingCourses.map((c) => (
                    <div key={c.id} style={{ padding: '20px', borderRadius: '25px', background: '#f8fafc', border: '1px solid #e2e8f0', position: 'relative' }}>
                        <div style={{ fontWeight: '800', color: COLORS.navy, fontSize: '1rem', marginBottom: '10px', paddingRight: '40px' }}>{c.name}</div>
                        <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '5px' }}><strong>Schedule:</strong> {c.schedule}</div>
                        <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '15px' }}><strong>Instructor:</strong> {c.instructor}</div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button style={{ ...actionMiniBtn, background: COLORS.navyLight, color: 'white', border: 'none' }}>Assign Batch</button>
                            <button style={{ ...actionMiniBtn, color: COLORS.danger, borderColor: COLORS.danger }}>Cancel Enrollment</button>
                        </div>
                        <div style={{ position: 'absolute', top: '20px', right: '20px' }}>
                             <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: COLORS.warning, display: 'inline-block', animation: 'pulse 1.5s infinite' }} />
                        </div>
                    </div>
                ))}
            </div>
          </div>

          {/* COMPLETED COURSES SECTION */}
          <div style={{ background: 'white', borderRadius: '35px', padding: '35px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color: COLORS.navy, marginTop: 0, marginBottom: '25px', fontSize: '1.3rem', fontWeight: '800' }}>Completed Courses</h3>
            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr>
                            <th style={miniTh}>Course Name</th>
                            <th style={miniTh}>Completion Date</th>
                            <th style={miniTh}>Final Grade</th>
                        </tr>
                    </thead>
                    <tbody>
                        {completedCourses.map((c) => (
                            <tr key={c.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                <td style={{ padding: '15px 0', fontWeight: '700', color: COLORS.navyLight }}>{c.name}</td>
                                <td style={{ padding: '15px 0', color: '#64748b', fontSize: '0.9rem' }}>{c.date}</td>
                                <td style={{ padding: '15px 0', fontWeight: '800', color: COLORS.success }}>{c.score}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          </div>

          {/* DOCUMENT VERIFICATION SECTION */}
          <div style={{ background: 'white', borderRadius: '35px', padding: '35px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color: COLORS.navy, marginTop: 0, marginBottom: '25px', fontSize: '1.3rem', fontWeight: '800' }}>Document Verification</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                {user.requirements.map((req, i) => (
                    <div key={i} style={{ 
                        display: 'flex', flexDirection: 'column', gap: '12px',
                        padding: '20px', background: '#f8fafc', borderRadius: '20px',
                        border: '1px solid #edf2f7'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <span style={{ fontWeight: '800', color: COLORS.navy, fontSize: '0.95rem' }}>{req.name}</span>
                            <StatusChip status={req.status} />
                        </div>
                        <div style={{ display: 'flex', gap: '8px', marginTop: '5px' }}>
                            <button style={actionMiniBtn}>View File</button>
                            <button style={{ ...actionMiniBtn, background: COLORS.navy, color: 'white' }}>Verify Now</button>
                            {/* Reject Button Added */}
                            <button 
                              title="Reject Document"
                              style={{ 
                                ...actionMiniBtn, 
                                flex: '0 0 45px', 
                                background: COLORS.white, 
                                color: COLORS.danger, 
                                borderColor: COLORS.danger,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.1rem'
                              }}
                            >
                              ✕
                            </button>
                        </div>
                    </div>
                ))}
            </div>
          </div>

        </div>
      </div>

      <style>
        {`
          @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.3; }
            100% { opacity: 1; }
          }
        `}
      </style>
    </div>
  );
};

// --- HELPER COMPONENTS ---
const DetailItem = ({ label, value, isCode }) => (
    <div style={{ marginBottom: '15px' }}>
        <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>{label}</div>
        {isCode ? (
            <code style={{ fontSize: '1rem', color: '#d90429', fontWeight: '800', background: '#fff1f2', padding: '4px 10px', borderRadius: '8px', display: 'inline-block' }}>{value}</code>
        ) : (
            <div style={{ fontSize: '1rem', color: '#001d3d', fontWeight: '700' }}>{value}</div>
        )}
    </div>
);

const StatBlock = ({ label, value, color }) => (
    <div style={{ padding: '25px', borderRadius: '25px', background: 'white', borderLeft: `6px solid ${color}`, boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
        <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '700', marginBottom: '8px', textTransform: 'uppercase' }}>{label}</div>
        <div style={{ fontSize: '1.4rem', color: '#001d3d', fontWeight: '900' }}>{value}</div>
    </div>
);

const StatusChip = ({ status }) => {
    let color = '#d90429';
    if (status === 'Verified' || status === 'Active' || status === 'Completed') color = '#06d6a0';
    else if (status === 'Pending' || status === 'Ongoing') color = '#ffd60a';
    
    return (
      <span style={{
        padding: '6px 14px', borderRadius: '10px', fontSize: '0.7rem', fontWeight: '800',
        background: `${color}15`, color: color, display: 'inline-flex', alignItems: 'center', gap: '6px',
        textTransform: 'uppercase'
      }}>
        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: color }} />
        {status}
      </span>
    );
};

// --- STYLES ---
const miniTh = {
    textAlign: 'left', paddingBottom: '15px', color: '#94a3b8', fontSize: '0.75rem', fontWeight: '800', textTransform: 'uppercase'
};

const actionMiniBtn = {
    flex: 1, padding: '10px', borderRadius: '12px', border: '1px solid #e2e8f0', background: 'white',
    color: '#475569', fontWeight: '700', fontSize: '0.8rem', cursor: 'pointer', transition: '0.2s'
};

export default ViewUser;