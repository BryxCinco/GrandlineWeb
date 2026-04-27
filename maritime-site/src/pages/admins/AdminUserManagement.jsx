import React, { useState, useEffect } from 'react';
import ViewUser from './ViewUser'; // Siguraduhin na nasa parehong folder ito

const AdminUserManagement = ({ isSidebarExpanded = false }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedUser, setSelectedUser] = useState(null);

  // Theme Colors
  const COLORS = {
    primary: '#d90429', // Red
    navy: '#001d3d',    // Deep Navy
    navyLight: '#003566',
    white: '#ffffff',
    lightBg: '#f4f7fa',
    success: '#06d6a0',
    warning: '#ffd60a',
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

  // Mock Data - Updated keys to match SRN, Rank, and Date Registered
  const [users] = useState([
    { 
      srn: "GL-2026-001", name: "Juan Dela Cruz", email: "juan.dc@gmail.com", 
      rank: "Cadet", status: "Active", dateRegistered: "Mar 10, 2026",
      phone: "0912-345-6789", 
      requirements: [
        { name: "Seaman's Book", status: "Verified" },
        { name: "Medical Certificate", status: "Verified" },
        { name: "PSA Birth Cert", status: "Verified" }
      ],
      progress: "100%"
    },
    { 
      srn: "GL-2026-002", name: "Maria Clara", email: "m.clara@outlook.com", 
      rank: "Trainee", status: "Pending", dateRegistered: "Mar 12, 2026",
      phone: "0998-765-4321",
      requirements: [
        { name: "Seaman's Book", status: "Verified" },
        { name: "Medical Certificate", status: "Pending" },
        { name: "PSA Birth Cert", status: "Missing" }
      ],
      progress: "45%"
    },
    { 
        srn: "GL-2026-005", name: "Brian Francisco", email: "bp.francisco1003@gmail.com", 
        rank: "Fleet Manager", status: "Active", dateRegistered: "Jan 01, 2026",
        phone: "N/A",
        requirements: [{ name: "Internship Agreement", status: "Verified" }],
        progress: "90%"
    }
  ]);

  const stats = {
    total: users.length,
    active: users.filter(u => u.status === 'Active').length,
    pending: users.filter(u => u.status === 'Pending').length,
  };

  // --- ICONS COMPONENTS ---
  const Icons = {
    Search: () => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
    ),
    Plus: () => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
    ),
    Edit: () => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
      </svg>
    ),
    View: () => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
      </svg>
    ),
    Delete: () => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
        <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
      </svg>
    ),
    Filter: () => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
      </svg>
    ),
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          u.srn.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "All" || u.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // --- NAVIGATION LOGIC ---
  if (selectedUser) {
    return (
      <div style={{ marginLeft: currentMargin, transition: 'all 0.5s ease' }}>
        <ViewUser 
          user={selectedUser} 
          onBack={() => setSelectedUser(null)} 
        />
      </div>
    );
  }

  return (
    <div style={{
      marginLeft: currentMargin,
      background: COLORS.lightBg,
      minHeight: '100vh',
      transition: 'all 0.5s cubic-bezier(0.3, 1, 0.2, 1)',
      fontFamily: "'Montserrat', sans-serif",
      paddingBottom: '50px',
      boxSizing: 'border-box'
    }}>
      
      <style>
        {`
          * { box-sizing: border-box; }
          .table-row:hover { background-color: #fcfdfe; }
          .view-btn:hover { background-color: #e0f2fe; color: #0369a1 !important; border-color: #0369a1; }
          .edit-btn:hover { background-color: #f1f5f9; color: #334155 !important; border-color: #334155; }
          .delete-btn:hover { background-color: #fef2f2; color: #dc2626 !important; border-color: #dc2626; }
        `}
      </style>
      
      {/* TOP HEADER */}
      <div style={{
        padding: isMobile ? '30px 20px' : '60px 50px',
        background: COLORS.navyGrad,
        color: 'white',
        borderRadius: isMobile ? '0' : '0 0 60px 60px',
        boxShadow: '0 20px 50px rgba(0, 29, 61, 0.3)',
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        justifyContent: 'space-between',
        alignItems: isMobile ? 'flex-start' : 'center',
        gap: '20px'
      }}>
        <div>
          <h1 style={{ fontSize: isMobile ? '1.8rem' : '2.5rem', fontWeight: 900, margin: 0, letterSpacing: '-1.5px' }}>
            USER DIRECTORY
          </h1>
          <p style={{ opacity: 0.8, fontWeight: 500, marginTop: '5px' }}>Grandline Maritime Student & Trainee Database</p>
        </div>
        <button 
          style={{
            background: COLORS.primary, color: 'white', border: 'none', padding: '16px 32px',
            borderRadius: '20px', fontWeight: '800', cursor: 'pointer', display: 'flex',
            alignItems: 'center', gap: '12px', boxShadow: '0 10px 25px rgba(217, 4, 41, 0.4)',
            textTransform: 'uppercase', fontSize: '0.85rem'
          }}>
          <Icons.Plus /> Add New Trainee
        </button>
      </div>

      <div style={{ padding: isMobile ? '20px' : '40px 50px' }}>
        {/* QUICK STATS CAPSULES */}
        <div style={{ display: 'flex', gap: '15px', overflowX: 'auto', paddingBottom: '20px', marginBottom: '20px' }}>
            <StatCapsule label="All Users" count={stats.total} active={filterStatus === "All"} onClick={() => setFilterStatus("All")} color={COLORS.navy} />
            <StatCapsule label="Active" count={stats.active} active={filterStatus === "Active"} onClick={() => setFilterStatus("Active")} color={COLORS.success} />
            <StatCapsule label="Pending" count={stats.pending} active={filterStatus === "Pending"} onClick={() => setFilterStatus("Pending")} color={COLORS.warning} />
        </div>

        {/* SEARCH AND FILTER BAR */}
        <div style={{ 
          background: 'white', padding: '15px', borderRadius: '25px', marginBottom: '30px',
          display: 'flex', flexWrap: 'wrap', gap: '15px', alignItems: 'center',
          boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
        }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '250px' }}>
            <span style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', pointerEvents: 'none' }}><Icons.Search /></span>
            <input 
              type="text"
              placeholder="Search name, SRN, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%', padding: '15px 15px 15px 55px', borderRadius: '18px',
                border: '1px solid #e2e8f0', outline: 'none', fontSize: '0.95rem', fontWeight: '600',
                background: '#f8fafc', boxSizing: 'border-box'
              }}
            />
          </div>
          <button style={{
            background: '#f1f5f9', border: 'none', padding: '15px 25px', borderRadius: '18px',
            color: COLORS.navy, fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px'
          }}>
            <Icons.Filter /> Filters
          </button>
        </div>

        {/* DATA TABLE CONTAINER */}
        <div style={{ 
          background: 'white', borderRadius: '35px', overflow: 'hidden',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.05)', border: '1px solid #edf2f7'
        }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: isMobile ? '900px' : 'auto' }}>
              <thead>
                <tr style={{ background: '#f8fafc' }}>
                  <th style={thStyle}>Trainee Profile</th>
                  <th style={thStyle}>SRN</th>
                  <th style={thStyle}>RANK</th>
                  <th style={thStyle}>Date Registered</th>
                  <th style={thStyle}>Status</th>
                  <th style={{ ...thStyle, textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user, idx) => (
                  <tr key={user.srn} style={{ 
                    borderBottom: idx === filteredUsers.length - 1 ? 'none' : '1px solid #f1f5f9'
                  }} className="table-row">
                    <td style={tdStyle}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ 
                          width: '45px', height: '45px', borderRadius: '12px', 
                          background: `linear-gradient(45deg, ${COLORS.navy}, ${COLORS.navyLight})`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: 'white', fontWeight: '800', fontSize: '1.1rem'
                        }}>
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <div style={{ fontWeight: '800', color: COLORS.navy, fontSize: '0.95rem' }}>{user.name}</div>
                          <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={tdStyle}>
                       <code style={{ background: '#f1f5f9', padding: '4px 8px', borderRadius: '6px', fontWeight: '700', color: COLORS.navyLight }}>{user.srn}</code>
                    </td>
                    <td style={{ ...tdStyle, fontWeight: '700', color: '#475569' }}>{user.rank}</td>
                    <td style={{ ...tdStyle, color: '#64748b', fontSize: '0.9rem' }}>{user.dateRegistered}</td>
                    <td style={tdStyle}>
                      <StatusChip status={user.status} />
                    </td>
                    <td style={{ ...tdStyle, textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', alignItems: 'center' }}>
                        <button onClick={() => setSelectedUser(user)} style={actionBtn} className="view-btn" title="View Full Page">
                            <Icons.View />
                        </button>
                        <button style={actionBtn} className="edit-btn" title="Edit User">
                            <Icons.Edit />
                        </button>
                        <button style={{ ...actionBtn, color: COLORS.primary }} className="delete-btn" title="Delete User">
                            <Icons.Delete />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- HELPER COMPONENTS ---
const StatCapsule = ({ label, count, active, onClick, color }) => (
  <div 
    onClick={onClick}
    style={{
      padding: '12px 24px', borderRadius: '15px', cursor: 'pointer',
      background: active ? color : 'white',
      color: active ? 'white' : '#64748b',
      boxShadow: active ? `0 10px 20px ${color}44` : '0 4px 6px rgba(0,0,0,0.02)',
      border: `2px solid ${active ? color : '#e2e8f0'}`,
      display: 'flex', alignItems: 'center', gap: '10px', transition: '0.3s',
      whiteSpace: 'nowrap'
    }}>
    <span style={{ fontWeight: '800', fontSize: '0.9rem' }}>{label}</span>
    <span style={{ 
      background: active ? 'rgba(255,255,255,0.2)' : '#f1f5f9', 
      padding: '2px 8px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '900' 
    }}>{count}</span>
  </div>
);

const StatusChip = ({ status }) => {
  const color = status === 'Active' || status === 'Verified' ? '#06d6a0' : status === 'Pending' ? '#ffd60a' : '#d90429';
  return (
    <span style={{
      padding: '6px 14px', borderRadius: '10px', fontSize: '0.75rem', fontWeight: '800',
      textTransform: 'uppercase', background: `${color}15`, color: color,
      display: 'inline-flex', alignItems: 'center', gap: '6px'
    }}>
      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: color }} />
      {status}
    </span>
  );
};

const thStyle = {
  padding: '20px', color: '#94a3b8', fontSize: '0.75rem', fontWeight: '800',
  textTransform: 'uppercase', letterSpacing: '1px', whiteSpace: 'nowrap'
};

const tdStyle = { padding: '20px', verticalAlign: 'middle' };

const actionBtn = {
  width: '42px', 
  height: '42px', 
  borderRadius: '12px', 
  border: '1px solid #e2e8f0',
  background: 'white', 
  cursor: 'pointer', 
  display: 'flex', 
  alignItems: 'center', 
  justifyContent: 'center', 
  color: '#64748b', 
  transition: 'all 0.2s ease',
  padding: '0'
};

export default AdminUserManagement;