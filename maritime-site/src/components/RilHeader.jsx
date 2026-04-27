import { useState, useEffect, useRef } from 'react';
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
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const isLoginPage = currentPage === 'login';

  // Responsive state para sa screen size
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const confirmLogout = () => {
    setShowLogoutModal(false);
    setShowProfileDropdown(false);
    if (isMenuOpen) toggleMenu();
    onLogout();
  };

  const menuLinkStyle = {
    display: 'block',
    padding: '12px 0',
    color: '#001d3d',
    textDecoration: 'none',
    fontWeight: '800',
    fontSize: '1.1rem',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  };

  return (
    <>
      <nav className="navbar" style={{ 
        boxShadow: '0 10px 30px rgba(0, 29, 61, 0.08)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: isMobile ? '8px 4%' : '20px 5%',
        position: 'relative',
        zIndex: 1000,
        background: '#fff',
        minHeight: isMobile ? '60px' : '100px'
      }}>
        {/* LOGO SECTION - COMPACT FOR MOBILE */}
        <div 
          className="logo-container" 
          onClick={isLoginPage ? onBack : () => navigateTo('home')} 
          style={{
            display: 'flex', 
            alignItems: 'center', 
            gap: isMobile ? '8px' : '15px', 
            cursor: 'pointer', 
            transition: 'transform 0.3s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <img 
            src={Grandlogo} 
            alt="Grandline Logo" 
            className="nav-logo-img" 
            style={{ 
              height: isMobile ? '35px' : '65px', 
              borderRadius: isMobile ? '5px' : '10px' 
            }} 
          />
          <div className="brand-text-wrapper">
            <div className="brand-main" style={{ 
              fontWeight: '950', 
              fontSize: isMobile ? '1.2rem' : '2.8rem', 
              lineHeight: '0.9',
              fontFamily: "'Montserrat', sans-serif",
              letterSpacing: isMobile ? '-0.3px' : '-1px'
            }}>
              <span className="text-blue" style={{ color: '#001d3d' }}>GRAND</span><span className="text-red" style={{ color: '#d90429' }}>LINE</span>
            </div>
            <div className="brand-sub" style={{ 
              textTransform: 'uppercase', 
              opacity: 0.9, 
              fontSize: isMobile ? '0.42rem' : '0.75rem', 
              fontWeight: '800', 
              letterSpacing: isMobile ? '0.2px' : '1.5px',
              marginTop: isMobile ? '1px' : '5px',
              color: '#555',
              maxWidth: isMobile ? '95px' : 'none',
              lineHeight: '1.1'
            }}>
              {isLoginPage ? 'LMS Portal Access' : (userType === 'user' || userType === 'admin') ? 'Student Portal' : 'Maritime Training Center'}
            </div>
          </div>
        </div>
        
        {/* MOBILE TOGGLE BUTTON */}
        {isMobile && (
          <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle Menu" style={{ 
            position: 'relative', 
            width: '40px', 
            height: '40px', 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            borderRadius: '10px', 
            background: isMenuOpen ? '#fdf2f2' : 'transparent',
            border: 'none',
            cursor: 'pointer',
            zIndex: 1001
          }}>
            <div style={{ width: '22px', position: 'relative' }}>
                <span style={isMenuOpen ? {transform: 'rotate(45deg) translate(5px, 5px)', background: '#d90429', width: '22px', height: '2px', display: 'block', transition: '0.3s'} : {background: '#001d3d', width: '22px', height: '2px', display: 'block', marginBottom: '5px', transition: '0.3s'}}></span>
                {!isMenuOpen && <span style={{background: '#001d3d', width: '22px', height: '2px', display: 'block', marginBottom: '5px', transition: '0.3s'}}></span>}
                <span style={isMenuOpen ? {transform: 'rotate(-45deg) translate(5px, -5px)', background: '#d90429', width: '22px', height: '2px', display: 'block', transition: '0.3s'} : {background: '#001d3d', width: '22px', height: '2px', display: 'block', transition: '0.3s'}}></span>
            </div>
          </button>
        )}

        {/* NAVIGATION LINKS CONTAINER */}
        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`} style={!isMobile ? {
          display: 'flex',
          alignItems: 'center',
          gap: '2.5rem'
        } : {
          display: isMenuOpen ? 'flex' : 'none',
          position: 'fixed',
          top: '0',
          left: '0',
          width: '100%',
          height: '100vh',
          padding: '100px 30px 40px', 
          background: 'rgba(255, 255, 255, 0.98)', 
          backdropFilter: 'blur(20px)',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 999
        }}>
          {isLoginPage ? (
            <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center', gap: '20px' }}>
              <span className="lms-indicator" style={{ background: '#f0f2f5', padding: '10px 25px', borderRadius: '50px', fontWeight: '900', color: '#001d3d', letterSpacing: '2px', fontSize: '0.85rem' }}>LMS PORTAL</span>
              <button className="btn-primary" onClick={() => { onBack(); if(isMenuOpen) toggleMenu(); }} style={{ padding: '12px 30px', borderRadius: '50px', background: '#d90429', color: 'white', border: 'none', fontWeight: '900', cursor: 'pointer' }}>Back to Site</button>
            </div>
          ) : (
            <>
              {(userType === 'user' || userType === 'admin') ? (
                <>
                  {/* MOBILE SIDEBAR VIEW KAPAG LOGGED IN */}
                  {isMobile && (
                    <div className="mobile-profile-card" style={{ width: '100%', marginBottom: '30px' }}>
                      <div className="mobile-avatar-container" style={{ 
                        position: 'relative', width: '80px', height: '80px', margin: '0 auto 20px',
                        padding: '4px', background: 'linear-gradient(135deg, #d90429, #001d3d)', borderRadius: '50%' 
                      }}>
                        <div style={{
                          width: '100%', height: '100%', borderRadius: '50%', background: '#fff',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'
                        }}>
                          <span style={{ fontSize: '2rem', fontWeight: '900', color: '#001d3d' }}>{user.name.charAt(0)}</span>
                        </div>
                      </div>
                      <h2 style={{ fontSize: '1.4rem', fontWeight: '900', color: '#001d3d', marginBottom: '5px' }}>Hi, {user.name}!</h2>
                      <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '25px' }}>{user.email}</p>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
                        <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('dashboard'); toggleMenu(); }} style={menuLinkStyle}>Dashboard</a>
                        <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('my-courses'); toggleMenu(); }} style={menuLinkStyle}>My Courses</a>
                        <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('profile'); toggleMenu(); }} style={menuLinkStyle}>Settings</a>
                        <button onClick={() => setShowLogoutModal(true)} style={{ marginTop: '10px', padding: '15px', borderRadius: '12px', border: 'none', background: '#d90429', color: 'white', fontWeight: '800', textTransform: 'uppercase' }}>Sign Out</button>
                      </div>
                    </div>
                  )}

                  {/* DESKTOP DROPDOWN */}
                  {!isMobile && (
                    <div className="profile-dropdown-container" style={{ position: 'relative' }} ref={dropdownRef}>
                      <div className="profile-trigger" onClick={() => setShowProfileDropdown(!showProfileDropdown)} style={{ 
                        display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer',
                        padding: '8px 16px', background: '#f8f9fa', borderRadius: '50px', border: '1px solid #eee'
                      }}>
                        <div style={{ width: '35px', height: '35px', borderRadius: '50%', background: '#001d3d', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '900', fontSize: '0.9rem' }}>
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <span style={{ fontWeight: '800', color: '#001d3d', fontSize: '1rem' }}>{user.name}</span>
                        <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>▼</span>
                      </div>

                      {showProfileDropdown && (
                        <div className="dropdown-menu" style={{ 
                          position: 'absolute', top: '120%', right: 0, 
                          background: 'white', minWidth: '240px', borderRadius: '18px', 
                          boxShadow: '0 20px 50px rgba(0,0,0,0.18)', padding: '15px', zIndex: 1000,
                          border: '1px solid #eee'
                        }}>
                          <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('profile'); setShowProfileDropdown(false); }} style={{...menuLinkStyle, fontSize: '0.95rem', padding: '12px'}}>Profile Settings</a>
                          <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('dashboard'); setShowProfileDropdown(false); }} style={{...menuLinkStyle, fontSize: '0.95rem', padding: '12px'}}>Student Dashboard</a>
                          <button onClick={() => setShowLogoutModal(true)} style={{ width: '100%', padding: '12px', background: '#fdf2f2', color: '#d90429', border: 'none', borderRadius: '10px', cursor: 'pointer', marginTop: '10px', fontWeight: '800', fontSize: '0.9rem' }}>Logout</button>
                        </div>
                      )}
                    </div>
                  )}
                </>
              ) : (
                <>
                  {/* GUEST VIEW */}
                  <div className="guest-nav-wrapper" style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: isMobile ? '25px' : '2.5rem',
                    flexDirection: isMobile ? 'column' : 'row',
                    width: isMobile ? '100%' : 'auto'
                  }}>
                    <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('home'); if(isMenuOpen) toggleMenu(); }} style={{ color: '#001d3d', textDecoration: 'none', fontWeight: '800', fontSize: '1rem', textTransform: 'uppercase' }}>Home</a>
                    <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('about'); if(isMenuOpen) toggleMenu(); }} style={{ color: '#001d3d', textDecoration: 'none', fontWeight: '800', fontSize: '1rem', textTransform: 'uppercase' }}>About</a>
                    <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('courses'); if(isMenuOpen) toggleMenu(); }} style={{ color: '#001d3d', textDecoration: 'none', fontWeight: '800', fontSize: '1rem', textTransform: 'uppercase' }}>Courses</a>
                    
                    {isMobile && (
                      <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('faq'); toggleMenu(); }} style={{ color: '#001d3d', textDecoration: 'none', fontWeight: '800', fontSize: '1rem', textTransform: 'uppercase' }}>FAQ</a>
                    )}
                    
                    <button className="btn-primary" onClick={() => { navigateTo('login'); if(isMenuOpen) toggleMenu(); }} style={{ 
                      padding: '12px 30px', 
                      borderRadius: '50px', 
                      background: '#d90429', 
                      color: 'white', 
                      border: 'none', 
                      fontWeight: '900', 
                      cursor: 'pointer',
                      fontSize: '0.95rem',
                      boxShadow: '0 8px 20px rgba(217, 4, 41, 0.25)',
                      textTransform: 'uppercase'
                    }}>
                      Portal Login
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </nav>

      {/* LOGOUT MODAL */}
      {showLogoutModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0, 29, 61, 0.85)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10000 }}>
          <div style={{ background: 'white', padding: '35px', borderRadius: '25px', maxWidth: '380px', width: '90%', textAlign: 'center', boxShadow: '0 30px 70px rgba(0,0,0,0.4)' }}>
            <h2 style={{ color: '#001d3d', fontWeight: '900', marginBottom: '10px', fontSize: '1.6rem' }}>Confirm Logout</h2>
            <p style={{ color: '#666', marginBottom: '25px', fontSize: '1rem' }}>Sigurado ka bang gusto mong mag-sign out, <strong>{user.name}</strong>?</p>
            <div style={{ display: 'flex', gap: '15px' }}>
              <button onClick={() => setShowLogoutModal(false)} style={{ flex: 1, padding: '14px', borderRadius: '12px', border: '1px solid #ddd', background: '#f8f9fa', fontWeight: '800', cursor: 'pointer', color: '#555' }}>Cancel</button>
              <button onClick={confirmLogout} style={{ flex: 1, padding: '14px', borderRadius: '12px', border: 'none', background: '#d90429', color: 'white', fontWeight: '900', cursor: 'pointer' }}>Logout</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;