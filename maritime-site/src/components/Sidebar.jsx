import React, { useState, useEffect } from 'react';

// --- LOGOUT MODAL COMPONENT ---
const LogoutModal = ({ isOpen, onCancel, onConfirm, userName }) => {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: 'rgba(2, 6, 23, 0.85)', backdropFilter: 'blur(12px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 20000, animation: 'modalFadeIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
    }}>
      <div style={{
        background: '#ffffff', padding: '40px', borderRadius: '30px',
        width: '90%', maxWidth: '400px', textAlign: 'center',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      }}>
        <div style={{ 
          width: '80px', height: '80px', background: '#fee2e2', borderRadius: '50%', 
          display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 25px',
          color: '#ef233c', boxShadow: '0 10px 20px rgba(239, 35, 60, 0.2)'
        }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </div>
        <h2 style={{ color: '#0f172a', fontSize: '1.8rem', fontWeight: '900', marginBottom: '10px' }}>Sign Out?</h2>
        <p style={{ color: '#64748b', fontSize: '1rem', marginBottom: '35px', lineHeight: '1.5' }}>
          Are you sure you want to log out, <br/> <span style={{ fontWeight: '800', color: '#0f172a' }}>{userName || 'User'}</span>?
        </p>

        <div style={{ display: 'flex', gap: '15px' }}>
          <button onClick={onCancel} className="modal-btn-secondary">CANCEL</button>
          <button onClick={onConfirm} className="modal-btn-primary">LOGOUT</button>
        </div>
      </div>
    </div>
  );
};

const Sidebar = ({ navigateTo, currentPage, onLogout, userName, userRole }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavigation = (id) => {
    navigateTo(id);
    setIsExpanded(false); 
  };

  if (isMobile) return null;

  const Icon = ({ d, size = 28 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      {d.map((path, index) => <path key={index} d={path} />)}
    </svg>
  );

  const traineeItems = [
    { id: 'dashboard', label: 'DASHBOARD', icon: ["M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"] },
    { id: 'my-courses', label: 'MY TRAINING', icon: ["M22 10v6M2 10l10-5 10 5-10 5z", "M6 12v5c3 3 9 3 12 0v-5"] },
    { id: 'document-vault', label: 'DOCUMENT VAULT', icon: ["M12 10v6M9 13l3 3 3-3", "M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2z"] },
    { id: 'certificates', label: 'CERTIFICATES', icon: ["M12 15l-2 5L12 18l2 2-2-5z", "M12 2a8 8 0 0 1 8 8c0 4.418-3.582 8-8 8s-8-3.582-8-8a8 8 0 0 1 8-8z", "M12 6v6l4 2"] },
    { id: 'payments', label: 'PAYMENTS', icon: ["M21 4H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z", "M1 10h22", "M7 15h0M11 15h0"] },
    { id: 'profile', label: 'MY IDENTITY', icon: ["M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2", "M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"] },
    { id: 'faq', label: 'SUPPORT', icon: ["M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"] },
  ];

  const adminItems = [
    { id: 'admin-dashboard', label: 'OVERVIEW', icon: ["M18 20V10", "M12 20V4", "M6 20v-6"] },
    { id: 'manage-users', label: 'TRAINEE LIST', icon: ["M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2", "M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M23 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"] },
    { id: 'course-editor', label: 'TRAINING & CURRICULUM', icon: ["M12 2L2 7l10 5 10-5-10-5z", "M2 17l10 5 10-5", "M2 12l10 5 10-5"] },
    { id: 'compliance', label: 'COMPLIANCE & CERTS', icon: ["M9 12l2 2 4-4", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"] },
    { id: 'hr-staffing', label: 'HR & STAFFING', icon: ["M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2", "M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"] },
    { id: 'marketing', label: 'MARKETING', icon: ["M11 5h8M11 9h8M11 13h8M11 17h8", "M3 5h4v4H3z", "M3 13h4v4H3z"] },
    { id: 'settings', label: 'SYSTEM SETTINGS', icon: ["M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"] },
  ];

  const menuItems = userRole === 'admin' ? adminItems : traineeItems;
  const themeColor = userRole === 'admin' ? '#3a86ff' : '#ef233c';

  return (
    <>
      <LogoutModal 
        isOpen={showLogoutModal} 
        userName={userName}
        onCancel={() => setShowLogoutModal(false)}
        onConfirm={() => { setShowLogoutModal(false); onLogout(); }}
      />

      {isExpanded && (
        <div 
          onClick={() => setIsExpanded(false)}
          style={{
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            backdropFilter: 'blur(4px)',
            zIndex: 999,
            transition: 'opacity 0.5s ease'
          }}
        />
      )}

      <aside 
        style={{
          width: isExpanded ? '280px' : '100px', 
          background: '#0a0f1d',
          height: '100vh', 
          position: 'fixed', left: 0, top: 0, 
          display: 'flex', flexDirection: 'column', 
          transition: 'width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
          zIndex: 1000,
          boxShadow: '10px 0 40px rgba(0,0,0,0.6)',
          borderRight: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <button 
          onClick={() => setIsExpanded(!isExpanded)} 
          className="toggle-btn"
          style={{ border: `3px solid ${themeColor}`, zIndex: 1100 }}
        >
          <svg 
            width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
            style={{ 
              transform: isExpanded ? 'rotate(0deg)' : 'rotate(180deg)', 
              transition: '0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          
          <div style={{ padding: '60px 10px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ 
              width: isExpanded ? '100px' : '60px', 
              height: isExpanded ? '100px' : '60px', 
              borderRadius: '50%', 
              background: `linear-gradient(135deg, ${themeColor}, #000)`, 
              display: 'flex', alignItems: 'center', justifyContent: 'center', 
              color: 'white', fontWeight: 900, fontSize: isExpanded ? '2.5rem' : '1.5rem',
              boxShadow: `0 0 30px ${themeColor}44`,
              transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
              border: `4px solid ${isExpanded ? 'rgba(255,255,255,0.1)' : 'transparent'}`,
              position: 'relative',
              overflow: 'hidden'
            }}>
              {userName ? userName.charAt(0).toUpperCase() : 'A'}
              <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '100%', height: '100%', background: 'rgba(255,255,255,0.1)', transform: 'rotate(45deg)' }}></div>
            </div>
            
            {isExpanded && (
              <div style={{ marginTop: '20px', textAlign: 'center', animation: 'slideUp 0.5s ease forwards' }}>
                <p style={{ color: 'white', fontSize: '1.2rem', fontWeight: '900', margin: 0, letterSpacing: '0.5px' }}>
                  {userName || 'ADMINISTRATOR'}
                </p>
                <div style={{ 
                  background: `${themeColor}22`, color: themeColor, 
                  fontSize: '0.65rem', fontWeight: '800', marginTop: '8px', 
                  padding: '4px 12px', borderRadius: '20px', letterSpacing: '1.5px',
                  border: `1px solid ${themeColor}44`, display: 'inline-block'
                }}>
                  {userRole === 'admin' ? 'FLEET MANAGER' : 'MARITIME CREW'}
                </div>
              </div>
            )}
          </div>

          <nav style={{ flex: 1, padding: '10px 15px', display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto' }}>
            {menuItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button key={item.id} onClick={() => handleNavigation(item.id)}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  style={{
                    justifyContent: isExpanded ? 'flex-start' : 'center',
                    background: isActive ? themeColor : 'transparent',
                    color: isActive ? 'white' : '#64748b',
                    padding: isExpanded ? '16px 20px' : '16px 0',
                    minHeight: '56px'
                  }}
                >
                  <Icon d={item.icon} size={isExpanded ? 26 : 30} />
                  {isExpanded && <span style={{ fontWeight: '800', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>{item.label}</span>}
                  {isActive && <div className="active-glow" style={{ background: 'white' }}></div>}
                </button>
              );
            })}
          </nav>

          <div style={{ padding: '30px 15px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <button 
              onClick={() => { setShowLogoutModal(true); setIsExpanded(false); }}
              className="logout-btn"
              style={{
                justifyContent: isExpanded ? 'flex-start' : 'center',
                padding: isExpanded ? '16px 20px' : '16px 0',
              }}
            >
              <Icon d={["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", "M16 17l5-5-5-5", "M21 12H9"]} size={isExpanded ? 24 : 28} />
              {isExpanded && <span style={{ fontWeight: '900', fontSize: '0.9rem' }}>SIGN OUT</span>}
            </button>
          </div>
        </div>
      </aside>

      <style>
        {`
          @keyframes modalFadeIn {
            from { opacity: 0; transform: translateY(20px) scale(0.9); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          .toggle-btn {
            position: absolute; right: -18px; top: 50%; transform: translateY(-50%);
            width: 36px; height: 36px; background: #0a0f1d; color: white;
            display: flex; align-items: center; justify-content: center;
            cursor: pointer; border-radius: 50%; padding: 0; transition: 0.3s;
          }
          .toggle-btn:hover { background: #1e293b; scale: 1.1; box-shadow: 0 0 15px rgba(0,0,0,0.5); }

          .nav-item {
            display: flex; align-items: center; gap: 20px; border: none; border-radius: 18px;
            cursor: pointer; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); width: 100%;
            position: relative; overflow: hidden; flex-shrink: 0;
          }
          .nav-item:hover:not(.active) {
            background: rgba(255,255,255,0.05);
            color: white;
            transform: translateX(5px);
          }
          .nav-item.active {
            box-shadow: 0 10px 20px rgba(0,0,0,0.3);
          }
          .active-glow {
            position: absolute; right: -10px; width: 20px; height: 20px; 
            border-radius: 50%; filter: blur(15px); opacity: 0.5;
          }

          .logout-btn {
            display: flex; align-items: center; gap: 20px; width: 100%; border: none;
            background: rgba(239, 35, 60, 0.1); color: #ef233c; border-radius: 18px;
            cursor: pointer; transition: 0.3s;
          }
          .logout-btn:hover {
            background: #ef233c;
            color: white;
            box-shadow: 0 10px 20px rgba(239, 35, 60, 0.3);
          }

          .modal-btn-primary {
            flex: 1; padding: 16px; border-radius: 15px; border: none;
            background: #ef233c; color: white; font-weight: 800; cursor: pointer;
            transition: 0.3s;
          }
          .modal-btn-secondary {
            flex: 1; padding: 16px; border-radius: 15px; border: 2px solid #e2e8f0;
            background: white; color: #64748b; font-weight: 800; cursor: pointer;
            transition: 0.3s;
          }
          .modal-btn-primary:hover { background: #d90429; transform: translateY(-2px); }
          .modal-btn-secondary:hover { background: #f8fafc; border-color: #cbd5e1; }

          nav::-webkit-scrollbar {
            width: 4px;
          }
          nav::-webkit-scrollbar-track {
            background: transparent;
          }
          nav::-webkit-scrollbar-thumb {
            background: rgba(255,255,255,0.1);
            border-radius: 10px;
          }
        `}
      </style>
    </>
  );
};

export default Sidebar;