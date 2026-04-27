import React, { useState, useEffect } from 'react';

// --- LOGOUT MODAL COMPONENT ---
const LogoutModal = ({ isOpen, onCancel, onConfirm, userName }) => {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(10px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 20000, animation: 'fadeIn 0.3s ease'
    }}>
      <div style={{
        background: 'white', padding: '40px', borderRadius: '24px',
        width: '90%', maxWidth: '450px', textAlign: 'center',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        animation: 'slideUp 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
      }}>
        <h2 style={{ color: '#0f172a', fontSize: '1.8rem', fontWeight: '800', marginBottom: '10px' }}>Confirm Logout</h2>
        <p style={{ color: '#475569', fontSize: '1.05rem', lineHeight: '1.5', marginBottom: '30px' }}>
          Sigurado ka bang gusto mong mag-sign out, <br/>
          <span style={{ fontWeight: '700', color: '#d90429' }}>ADMIN {userName || 'Brian'}</span>?
        </p>

        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
          <button onClick={onCancel} style={{ flex: 1, padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', color: '#0f172a', fontWeight: '700', cursor: 'pointer' }}>Cancel</button>
          <button onClick={onConfirm} style={{ flex: 1, padding: '14px', borderRadius: '12px', border: 'none', background: '#d90429', color: 'white', fontWeight: '700', cursor: 'pointer' }}>Logout</button>
        </div>
      </div>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      `}</style>
    </div>
  );
};

// --- MAIN ADMIN SIDEBAR COMPONENT ---
const AdminSidebar = ({ navigateTo, currentPage, onLogout, userName }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (isMobile) return null;

  const Icon = ({ d }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );

  const adminMenuItems = [
    { id: 'admin-dashboard', label: 'Admin Overview', icon: "M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z" },
    { id: 'manage-users', label: 'User Management', icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" },
    { id: 'approvals', label: 'Registrations', icon: "M9 11l3 3L22 4 M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" },
    { id: 'batch-management', label: 'Batch Records', icon: "M4 7h16M4 12h16M4 17h16" },
    { id: 'course-editor', label: 'Course Catalog', icon: "M11 4H4v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5 M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" },
    { id: 'reports', label: 'System Reports', icon: "M21.21 15.89A10 10 0 1 1 8 2.83 M22 12A10 10 0 0 0 12 2v10z" },
  ];

  return (
    <>
      <LogoutModal 
        isOpen={showLogoutModal} 
        userName={userName}
        onCancel={() => setShowLogoutModal(false)}
        onConfirm={() => { setShowLogoutModal(false); onLogout(); }}
      />

      {/* Overlay Kapag Expanded */}
      <div 
        onClick={() => setIsExpanded(false)}
        style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.4)', backdropFilter: isExpanded ? 'blur(4px)' : 'none',
          zIndex: 999, opacity: isExpanded ? 1 : 0, visibility: isExpanded ? 'visible' : 'hidden',
          transition: 'all 0.3s ease-in-out',
        }}
      />

      <aside 
        style={{
          width: isExpanded ? '280px' : '85px', background: '#0a0a0c',
          height: '75vh', position: 'fixed', left: '20px', top: '50%', 
          transform: 'translateY(-50%)', // Ito ang nag-ga-gitna sa vertical axis
          display: 'flex', flexDirection: 'column', borderRadius: '24px',
          transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          border: '1px solid rgba(255,255,255,0.1)', zIndex: 1000,
          boxShadow: isExpanded ? '0 30px 60px rgba(0,0,0,0.8)' : '10px 10px 30px rgba(0,0,0,0.3)',
        }}
      >
        {/* CENTERED TOGGLE BUTTON */}
        <button onClick={() => setIsExpanded(!isExpanded)} style={{
            position: 'absolute', right: '-15px', 
            top: '50%', transform: 'translateY(-50%)', // Gitna ng sidebar height
            width: '32px', height: '32px',
            background: '#d90429', border: '4px solid #0a0a0c', borderRadius: '50%',
            color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', zIndex: 1100, padding: 0, 
            boxShadow: '0 0 15px rgba(217,4,41,0.5)',
            transition: '0.3s'
        }}>
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="4" fill="none" 
            style={{ 
              transform: isExpanded ? 'rotate(0deg)' : 'rotate(180deg)', 
              transition: '0.4s cubic-bezier(0.4, 0, 0.2, 1)' 
            }}>
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        {/* Header: Admin Profile */}
        <div style={{ padding: '25px 15px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ 
            padding: isExpanded ? '12px' : '10px 0', 
            background: isExpanded ? 'rgba(255,255,255,0.03)' : 'transparent', 
            borderRadius: '16px', display: 'flex', alignItems: 'center', 
            justifyContent: isExpanded ? 'flex-start' : 'center', gap: '15px' 
          }}>
            <div style={{ 
              width: '45px', height: '45px', borderRadius: '12px', 
              background: 'linear-gradient(135deg, #d90429, #ef233c)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', 
              color: 'white', fontWeight: 800, flexShrink: 0, fontSize: '1.2rem',
              boxShadow: '0 5px 15px rgba(217,4,41,0.3)'
            }}>
              {userName ? userName.charAt(0).toUpperCase() : 'B'}
            </div>
            {isExpanded && (
              <div style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
                <p style={{ color: 'white', fontSize: '0.9rem', fontWeight: 700, margin: 0 }}>{userName || 'Brian'}</p>
                <p style={{ color: '#ef233c', fontSize: '0.7rem', margin: 0, fontWeight: 800, textTransform: 'uppercase' }}>Administrator</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: '20px 12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {adminMenuItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button key={item.id} onClick={() => { navigateTo(item.id); setIsExpanded(false); }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: isExpanded ? 'flex-start' : 'center',
                  gap: '15px', padding: '14px 18px', borderRadius: '14px', border: 'none', cursor: 'pointer',
                  background: isActive ? 'rgba(217, 4, 41, 0.15)' : 'transparent',
                  color: isActive ? '#ff4d6d' : '#94a3b8', 
                  transition: '0.2s ease', width: '100%'
                }}
              >
                <Icon d={item.icon} />
                {isExpanded && <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.label}</span>}
                {isActive && isExpanded && (
                   <div style={{ marginLeft: 'auto', width: '5px', height: '5px', borderRadius: '50%', background: '#d90429' }} />
                )}
              </button>
            );
          })}
        </nav>

        {/* Logout Section */}
        <div style={{ padding: '15px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <button 
            onClick={() => { setShowLogoutModal(true); setIsExpanded(false); }}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: isExpanded ? 'flex-start' : 'center',
              gap: '15px', padding: '14px 18px', background: 'rgba(217, 4, 41, 0.05)',
              border: '1px solid rgba(217, 4, 41, 0.1)', borderRadius: '14px', color: '#ef233c',
              cursor: 'pointer', width: '100%', fontWeight: 700, fontSize: '0.8rem'
            }}
          >
            <Icon d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9" />
            {isExpanded && <span style={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}>Logout Admin</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;