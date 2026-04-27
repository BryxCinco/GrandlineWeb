import React, { useState } from 'react';

const ViewBatch = ({ batchId, onBack }) => {
  // --- THEME COLORS (Consistent with your Admin Suite) ---
  const COLORS = {
    primary: '#d90429',
    primaryGlow: '#ef233c',
    navy: '#001d3d',
    navyLight: '#003566',
    white: '#ffffff',
    lightBg: '#f4f7fa',
    success: '#059669',
    warning: '#f59e0b',
    danger: '#ef4444',
    navyGrad: 'linear-gradient(135deg, #001d3d 0%, #003566 100%)',
  };

  // --- MOCK DATA PARA SA ENROLLED TRAINEES ---
  const [trainees] = useState([
    { id: 1, name: "Juan Dela Cruz", srn: "2024-0012", rank: "Deck Cadet", status: "Present", payment: "Paid" },
    { id: 2, name: "Maria Clara", srn: "2024-0045", rank: "Engine Cadet", status: "Excused", payment: "Partial" },
    { id: 3, name: "Bong Go", srn: "2024-0089", rank: "Oiler", status: "Present", payment: "Paid" },
    { id: 4, name: "Liza Soberano", srn: "2024-0102", rank: "Messman", status: "Absent", payment: "Paid" },
  ]);

  // --- ICONS (SVG) ---
  const Icons = {
    Back: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>,
    UserPlus: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>,
    Printer: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>,
    Check: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
  };

  return (
    <div style={{ 
      background: COLORS.lightBg, 
      minHeight: '100vh', 
      fontFamily: "'Montserrat', sans-serif",
      paddingBottom: '50px' 
    }}>
      
      {/* HEADER SECTION */}
      <div style={headerStyle(COLORS)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
          <button onClick={onBack} style={backBtnStyle}>
            <Icons.Back />
          </button>
          <div>
            <h1 style={{ margin: 0, fontSize: '2.2rem', fontWeight: '900', letterSpacing: '-1px', textTransform: 'uppercase' }}>
                Batch Details
            </h1>
            <p style={{ opacity: 0.8, margin: '5px 0 0', fontWeight: '500' }}>
                Managing Enrollment for ID: <span style={{ color: COLORS.warning, fontWeight: 800 }}>#{batchId || '101'}</span>
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={secondaryBtn}><Icons.Printer /> Print Attendance</button>
          <button style={primaryBtn}><Icons.UserPlus /> Add Trainee</button>
        </div>
      </div>

      <main style={{ padding: '0 60px', marginTop: '-50px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '30px' }}>
          
          {/* LEFT: TRAINEE LIST TABLE */}
          <div style={glassCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h3 style={{ margin: 0, fontWeight: 900, color: COLORS.navy, fontSize: '1.4rem' }}>Enrolled Trainees</h3>
                <span style={countBadge}>{trainees.length} Students</span>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: `2px solid ${COLORS.lightBg}` }}>
                        <th style={thStyle}>Trainee Name</th>
                        <th style={thStyle}>SRN / ID</th>
                        <th style={thStyle}>Rank</th>
                        <th style={thStyle}>Attendance</th>
                        <th style={thStyle}>Payment</th>
                        <th style={thStyle}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {trainees.map((t) => (
                        <tr key={t.id} style={trStyle} className="table-row-hover">
                            <td style={tdStyle}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={avatarMini(COLORS)}>{t.name.charAt(0)}</div>
                                    <span style={{ fontWeight: 800, color: COLORS.navy }}>{t.name}</span>
                                </div>
                            </td>
                            <td style={tdStyle}><code style={srnStyle}>{t.srn}</code></td>
                            <td style={tdStyle}>{t.rank}</td>
                            <td style={tdStyle}>
                                <StatusChip status={t.status} type="attendance" COLORS={COLORS} />
                            </td>
                            <td style={tdStyle}>
                                <StatusChip status={t.payment} type="payment" COLORS={COLORS} />
                            </td>
                            <td style={tdStyle}>
                                <button style={actionBtn}>Edit</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
          </div>

          {/* RIGHT: BATCH INFO & STATS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            <div style={infoCard(COLORS)}>
                <h4 style={infoTitle}>Batch Schedule</h4>
                <div style={infoItem}>📅 <b>Date:</b> May 15, 2026</div>
                <div style={infoItem}>⏰ <b>Time:</b> 08:00 AM - 05:00 PM</div>
                <div style={infoItem}>📍 <b>Room:</b> Simulator Lab A</div>
                <div style={{ ...infoItem, borderBottom: 'none' }}>👤 <b>Instructor:</b> Capt. Rodrigo Dela Cruz</div>
            </div>

            <div style={{ ...glassCard, padding: '30px' }}>
                <h4 style={{ ...infoTitle, color: COLORS.navy }}>Quick Stats</h4>
                <div style={statRow}>
                    <span>Available Slots</span>
                    <span style={{ fontWeight: 900, color: COLORS.success }}>12 / 30</span>
                </div>
                <div style={progressBarContainer}>
                    <div style={{ ...progressBar, width: '60%', background: COLORS.success }} />
                </div>
                <div style={statRow}>
                    <span>Attendance Rate</span>
                    <span style={{ fontWeight: 900, color: COLORS.navy }}>85%</span>
                </div>
            </div>
          </div>

        </div>
      </main>

      <style>{`
          .table-row-hover:hover { background: #f8fafc; }
          button { transition: all 0.3s ease; cursor: pointer; }
          button:active { transform: scale(0.95); }
      `}</style>
    </div>
  );
};

// --- HELPER COMPONENTS ---
const StatusChip = ({ status, type, COLORS }) => {
    let color = COLORS.navy;
    if (status === 'Present' || status === 'Paid') color = COLORS.success;
    if (status === 'Excused' || status === 'Partial') color = COLORS.warning;
    if (status === 'Absent') color = COLORS.danger;

    return (
        <span style={{
            padding: '6px 12px', borderRadius: '8px', fontSize: '0.7rem', fontWeight: 900,
            background: `${color}15`, color: color, textTransform: 'uppercase'
        }}>
            {status}
        </span>
    );
};

// --- STYLES ---
const headerStyle = (COLORS) => ({
    background: COLORS.navyGrad, padding: '50px 60px 100px', color: 'white',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
});

const backBtnStyle = {
    background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)',
    color: 'white', width: '50px', height: '50px', borderRadius: '15px',
    display: 'flex', alignItems: 'center', justifyContent: 'center'
};

const primaryBtn = {
    background: '#d90429', color: 'white', border: 'none', padding: '14px 25px',
    borderRadius: '15px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '10px'
};

const secondaryBtn = {
    background: 'white', color: '#001d3d', border: 'none', padding: '14px 25px',
    borderRadius: '15px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '10px'
};

const glassCard = {
    background: 'white', borderRadius: '30px', padding: '40px',
    boxShadow: '0 20px 50px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9'
};

const thStyle = { textAlign: 'left', padding: '15px', color: '#94a3b8', fontSize: '0.75rem', fontWeight: 900, textTransform: 'uppercase' };
const tdStyle = { padding: '20px 15px', fontSize: '0.9rem', color: '#475569', fontWeight: 600 };
const trStyle = { borderBottom: '1px solid #f1f5f9' };

const avatarMini = (COLORS) => ({
    width: '35px', height: '35px', borderRadius: '10px', background: COLORS.navyGrad,
    color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.8rem'
});

const srnStyle = { background: '#fff1f2', color: '#d90429', padding: '4px 8px', borderRadius: '6px', fontWeight: 800, fontSize: '0.8rem' };
const countBadge = { background: '#f1f5f9', padding: '6px 15px', borderRadius: '10px', color: '#001d3d', fontWeight: 800, fontSize: '0.8rem' };

const infoCard = (COLORS) => ({
    background: COLORS.navy, borderRadius: '30px', padding: '30px', color: 'white',
    boxShadow: '0 15px 30px rgba(0,29,61,0.2)'
});

const infoTitle = { margin: '0 0 20px 0', fontSize: '1.1rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1px' };
const infoItem = { padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.1)', fontSize: '0.85rem', opacity: 0.9 };
const statRow = { display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 700, marginBottom: '10px' };
const progressBarContainer = { height: '8px', background: '#f1f5f9', borderRadius: '10px', marginBottom: '20px', overflow: 'hidden' };
const progressBar = { height: '100%', borderRadius: '10px' };
const actionBtn = { background: 'none', border: '1px solid #e2e8f0', padding: '6px 12px', borderRadius: '8px', fontWeight: 800, fontSize: '0.7rem', color: '#64748b' };

export default ViewBatch;