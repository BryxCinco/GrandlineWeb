import { useState, useEffect } from 'react';
import Grandlogo from '../assets/images/Grandlogo.jpg';

function Header({ 
  isMenuOpen, 
  toggleMenu, 
  navigateTo, 
  currentPage, 
  onBack, 
  userType = 'guest', 
  onLogout,
  user = { name: 'Brian', email: 'bp.francisco1003@gmail.com' } 
}) {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const isLoginPage = currentPage === 'login';
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const confirmLogout = () => {
    setShowLogoutModal(false);
    if (isMenuOpen) toggleMenu();
    onLogout();
  };

  const menuLinkStyle = {
    display: 'block',
    padding: '12px 0',
    color: '#001d3d',
    textDecoration: 'none',
    fontWeight: '800',
    fontSize: '1.05rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    borderBottom: '1px solid #f0f0f0'
  };

  const isInternalUser = userType === 'user' || userType === 'admin' || userType === 'student';
  const desktopLeftMargin = (!isMobile && isInternalUser) ? '120px' : (isMobile ? '20px' : '6%');

  return (
    <>
      <nav className="navbar" style={{ 
        boxShadow: '0 15px 40px rgba(0, 29, 61, 0.12)',
        borderBottom: '2px solid rgba(0, 29, 61, 0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: isMobile ? '12px 20px' : `0 6% 0 ${desktopLeftMargin}`,
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(15px)',
        minHeight: isMobile ? '80px' : '105px',
        transition: 'padding 0.4s ease'
      }}>
        
        {/* LOGO SECTION */}
        <div 
          className="logo-container" 
          onClick={isLoginPage ? onBack : () => navigateTo('home')} 
          style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '12px' : '18px', cursor: 'pointer' }}
        >
          <img 
            src={Grandlogo} 
            alt="Grandline Logo" 
            style={{ 
              height: isMobile ? '52px' : '72px', 
              borderRadius: isMobile ? '8px' : '14px',
              boxShadow: '0 8px 20px rgba(0, 29, 61, 0.15)'
            }} 
          />
          <div className="brand-text-wrapper" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ 
              fontWeight: '900', 
              fontSize: isMobile ? '1.7rem' : '2.8rem',
              lineHeight: '0.85',
              fontFamily: "'Montserrat', sans-serif",
              letterSpacing: '-1.5px',
              background: 'linear-gradient(135deg, #001d3d 30%, #d90429 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              GRANDLINE
            </div>
            <div style={{ 
              textTransform: 'uppercase', 
              fontSize: isMobile ? '0.55rem' : '0.78rem',
              fontWeight: '900', 
              color: '#4a4e69',
              marginTop: isMobile ? '4px' : '6px',
              letterSpacing: isMobile ? '1px' : '3px',
              opacity: 0.8
            }}>
              {isLoginPage ? 'LMS Portal Access' : userType === 'admin' ? 'ADMINISTRATIVE PANEL' : 'Maritime Training Center'}
            </div>
          </div>
        </div>
        
        {/* MOBILE TOGGLE BUTTON */}
        {isMobile && !isLoginPage && (
          <button onClick={toggleMenu} style={{ 
            width: '48px', height: '48px', display: 'flex', flexDirection: 'column',
            justifyContent: 'center', alignItems: 'center', borderRadius: '12px', 
            background: isMenuOpen ? '#d90429' : '#f8f9fa',
            border: 'none', cursor: 'pointer', zIndex: 1001, gap: '6px', transition: '0.3s'
          }}>
            <span style={{ width: '26px', height: '3px', background: isMenuOpen ? '#fff' : '#001d3d', borderRadius: '4px', transition: '0.3s', transform: isMenuOpen ? 'rotate(45deg) translate(6px, 6px)' : 'none' }}></span>
            {!isMenuOpen && <span style={{ width: '26px', height: '3px', background: '#001d3d', borderRadius: '4px' }}></span>}
            <span style={{ width: '26px', height: '3px', background: isMenuOpen ? '#fff' : '#001d3d', borderRadius: '4px', transition: '0.3s', transform: isMenuOpen ? 'rotate(-45deg) translate(6px, -6px)' : 'none' }}></span>
          </button>
        )}

        {/* DESKTOP NAV LINKS */}
        {!isMobile && !isLoginPage && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
            {userType === 'guest' ? (
              <>
                <button onClick={() => navigateTo('home')} className="nav-btn">Home</button>
                <button onClick={() => navigateTo('about')} className="nav-btn">About</button>
                <button onClick={() => navigateTo('courses')} className="nav-btn">Courses</button>
                <button onClick={() => navigateTo('login')} className="portal-btn" style={{
                   padding: '12px 30px', borderRadius: '50px', background: '#d90429', color: 'white', border: 'none', fontWeight: '900', cursor: 'pointer'
                }}>PORTAL LOGIN</button>
              </>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', background: '#f8f9fa', padding: '8px 20px', borderRadius: '100px' }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: '900', color: '#001d3d', fontSize: '0.9rem' }}>{user.name}</div>
                  <div style={{ fontSize: '0.7rem', fontWeight: '800', color: '#d90429' }}>{userType.toUpperCase()}</div>
                </div>
                <div onClick={() => setShowLogoutModal(true)} style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#001d3d', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', cursor: 'pointer' }}>
                  {user.name.charAt(0)}
                </div>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* MOBILE MENU DROPDOWN */}
      <div style={{
        display: isMobile && isMenuOpen ? 'block' : 'none',
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh',
        background: 'white', zIndex: 999, padding: '100px 30px 40px', overflowY: 'auto'
      }}>
        {userType !== 'guest' && (
          <div style={{ marginBottom: '30px', padding: '20px', background: '#f8fafc', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(135deg, #001d3d, #d90429)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '1.5rem' }}>
              {user.name.charAt(0)}
            </div>
            <div>
              <div style={{ fontWeight: '900', fontSize: '1.2rem', color: '#001d3d' }}>{user.name}</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '700' }}>{user.email}</div>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {/* GUEST LINKS ONLY (Home, About, Courses are hidden for logged-in users) */}
          {userType === 'guest' && (
            <>
              <span style={menuLinkStyle} onClick={() => { navigateTo('home'); toggleMenu(); }}>Home</span>
              <span style={menuLinkStyle} onClick={() => { navigateTo('about'); toggleMenu(); }}>About Us</span>
              <span style={menuLinkStyle} onClick={() => { navigateTo('courses'); toggleMenu(); }}>Available Courses</span>
              <span style={menuLinkStyle} onClick={() => { navigateTo('faq'); toggleMenu(); }}>Help & FAQ</span>
              <span style={menuLinkStyle} onClick={() => { navigateTo('contact'); toggleMenu(); }}>Contact Us</span>
              <button onClick={() => { navigateTo('login'); toggleMenu(); }} style={{ marginTop: '30px', padding: '18px', borderRadius: '15px', background: '#d90429', color: 'white', border: 'none', fontWeight: '900' }}>LOGIN TO PORTAL</button>
            </>
          )}

          {/* STUDENT / USER LINKS */}
          {(userType === 'student' || userType === 'user') && (
            <>
              <span style={menuLinkStyle} onClick={() => { navigateTo('dashboard'); toggleMenu(); }}>Dashboard</span>
              <span style={menuLinkStyle} onClick={() => { navigateTo('my-courses'); toggleMenu(); }}>My Enrollments</span>
              <span style={menuLinkStyle} onClick={() => { navigateTo('document-vault'); toggleMenu(); }}>Document Vault</span>
              <span style={menuLinkStyle} onClick={() => { navigateTo('certificates'); toggleMenu(); }}>Certificates</span>
              <span style={menuLinkStyle} onClick={() => { navigateTo('payments'); toggleMenu(); }}>Payments</span>
              <span style={menuLinkStyle} onClick={() => { navigateTo('profile'); toggleMenu(); }}>My Profile</span>
            </>
          )}

          {/* ADMIN LINKS */}
          {userType === 'admin' && (
            <>
              <span style={menuLinkStyle} onClick={() => { navigateTo('admin-dashboard'); toggleMenu(); }}>Admin Overview</span>
              <span style={menuLinkStyle} onClick={() => { navigateTo('manage-users'); toggleMenu(); }}>User Management</span>
              <span style={menuLinkStyle} onClick={() => { navigateTo('compliance'); toggleMenu(); }}>Compliance & MARINA</span>
              <span style={menuLinkStyle} onClick={() => { navigateTo('hr-staffing'); toggleMenu(); }}>HR Staffing</span>
              <span style={menuLinkStyle} onClick={() => { navigateTo('marketing'); toggleMenu(); }}>Marketing & Leads</span>
              <span style={menuLinkStyle} onClick={() => { navigateTo('course-editor'); toggleMenu(); }}>Course Management</span>
              <span style={menuLinkStyle} onClick={() => { navigateTo('settings'); toggleMenu(); }}>System Settings</span>
            </>
          )}

          {/* LOGOUT BUTTON FOR MOBILE */}
          {userType !== 'guest' && (
            <button 
              onClick={() => setShowLogoutModal(true)}
              style={{ marginTop: '40px', padding: '18px', borderRadius: '15px', background: '#fff5f5', color: '#d90429', border: '2px solid #ffebeb', fontWeight: '900', fontSize: '1rem' }}
            >
              SIGN OUT
            </button>
          )}
        </div>
      </div>

      {/* LOGOUT MODAL */}
      {showLogoutModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0, 8, 20, 0.9)', backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10000 }}>
          <div style={{ 
            background: 'white', padding: '45px 35px', borderRadius: '35px', maxWidth: '420px', width: '92%', textAlign: 'center',
            boxShadow: '0 25px 70px rgba(0,0,0,0.4)'
          }}>
            <div style={{ width: '90px', height: '90px', background: '#fff5f5', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 25px', fontSize: '3rem' }}>⚓</div>
            <h2 style={{ color: '#001d3d', fontWeight: '900', fontSize: '2rem', marginBottom: '12px' }}>Fair Winds?</h2>
            <p style={{ color: '#555', marginBottom: '35px', fontSize: '1.05rem', lineHeight: '1.6' }}>Sigurado ka bang gusto mong lumabas ng portal, <br/><span style={{ color: '#d90429', fontWeight: '800' }}>{user.name}</span>?</p>
            <div style={{ display: 'flex', gap: '15px' }}>
              <button onClick={() => setShowLogoutModal(false)} style={{ flex: 1, padding: '18px', borderRadius: '18px', border: '2px solid #f0f0f0', background: '#fff', fontWeight: '800', cursor: 'pointer', color: '#666' }}>Stay</button>
              <button onClick={confirmLogout} style={{ flex: 1, padding: '18px', borderRadius: '18px', border: 'none', background: '#d90429', color: 'white', fontWeight: '900', cursor: 'pointer' }}>Logout</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;