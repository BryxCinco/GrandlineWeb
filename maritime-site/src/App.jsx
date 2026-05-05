import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './pages/Login'; 
import Footer from './components/footer'; 
import Header from './components/Header'; 
import About from './pages/About'; 
import Courses from './pages/Courses'; 
import Contact from './pages/Contact'; 

// USER PAGES IMPORTS
import UserHome from './pages/users/Userhome'; 
import MyCourses from './pages/users/MyCourse'; 
import Profile from './pages/users/Profile'; 
import FAQ from './pages/FAQ'; 
import DocumentVault from './pages/users/DocumentVault'; 
import Certificates from './pages/users/Certificates'; 
import Payments from './pages/users/Payments'; 

// ADMIN PAGE IMPORTS
import AdminDashboard from './pages/admins/Admin-Dashboard'; 
import AdminUserManagement from './pages/admins/AdminUserManagement'; 
import AdminEnrollments from './pages/admins/AdminEnrollments'; 
import AdminCourseEditor from './pages/admins/AdminCourseEditor'; 

// NEW ADMIN PAGES IMPORTS
import AdminCompliance from './pages/admins/AdminCompliance';
import AdminHR from './pages/admins/AdminHR';
import AdminMarketing from './pages/admins/AdminMarketing';
import AdminSettings from './pages/admins/AdminSettings';

// SIDEBAR IMPORTS
import Sidebar from './components/Sidebar';

// Core Assets
import GrandlineBanner from './assets/images/GrandlineBanner.png'; 
import ModelImage from './assets/images/model2.png'; 
import ModelImageSecondary from './assets/images/model3.png'; 

// Course Assets
import GMDSSImg1 from './assets/images/GMDSS.jpg';  
import GMDSSImg2 from './assets/images/GMDSS2.jpg'; 
import MEFAImg from './assets/images/MEFA.jpg';      
import CMTImg from './assets/images/CMT.jpg';          
import HAZMATImg from './assets/images/HAZMAT.jpg'; 

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  
  // States initialized from localStorage to persist session
  const [currentPage, setCurrentPage] = useState(localStorage.getItem('currentPage') || 'home');
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');
  const [userName, setUserName] = useState(localStorage.getItem('userName') || '');
  const [userRole, setUserRole] = useState(localStorage.getItem('userRole') || 'guest');
  
  // Mahahalagang state para sa Header profile display
  const [userData, setUserData] = useState(JSON.parse(localStorage.getItem('userData')) || null);

  // ANIMATION LOGIC: Intersection Observer for Scroll Reveal
  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [currentPage]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  
  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const navigateTo = (page) => {
    setCurrentPage(page);
    localStorage.setItem('currentPage', page); 
    setIsMenuOpen(false); 
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /**
   * HANDLE LOGIN: Tinatawag ito kapag success ang login sa Login.jsx
   * Sinisiguro nito na ang data object ay may firstName at lastName
   */
  const handleLogin = (data) => {
    // Kinukuha ang name (para sa Sidebar) at role
    const user = data.name || `${data.firstName} ${data.lastName}`;
    const role = data.role; // 'admin' o 'user'

    setIsLoggedIn(true);
    setUserName(user);
    setUserRole(role);
    setUserData(data); // Sine-save ang buong user object para sa Header[cite: 2]
    
    // Redirect logic base sa role
    const targetPage = role === 'admin' ? 'admin-dashboard' : 'dashboard';
    setCurrentPage(targetPage); 

    // Persistence: Sine-save sa LocalStorage para hindi mawala kapag ni-refresh
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userName', user);
    localStorage.setItem('userRole', role);
    localStorage.setItem('userData', JSON.stringify(data)); 
    localStorage.setItem('currentPage', targetPage);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
    setUserRole('guest');
    setUserData(null);
    setCurrentPage('home'); 
    localStorage.clear(); // Nililinis ang lahat ng session data
  };

  const handleEnrollAction = () => {
    if (isLoggedIn) {
      navigateTo(userRole === 'admin' ? 'admin-dashboard' : 'my-courses'); 
    } else {
      navigateTo('login');
    }
  };

  const featuredCourses = [
    { title: "GMDSS Restricted Operator's Certificate", desc: "Designed for officers operating on vessels trading exclusively in sea area A1.", img: GMDSSImg1 },
    { title: "Medical Emergency First Aid (MEFA)", desc: "Training for designated officers to provide immediate first aid at sea.", img: MEFAImg },
    { title: "Security Duties for Seafarers (SDSD)", desc: "Training for seafarers with designated security duties.", img: GMDSSImg2 }
  ];

  const faqData = [
    { q: "How do I enroll?", a: "Visit our office at TM Kalaw center or click Enroll Now on our homepage." },
    { q: "Are courses MARINA accredited?", a: "Yes, all our elite programs and safety training modules are fully accredited." },
    { q: "What are the requirements for registration?", a: "Basic requirements include a valid Seaman's Book, medical fitness certificate, and previous training records." },
    { q: "Do you offer online or blended learning?", a: "We offer blended learning for theoretical modules, while practical assessments are on-site." }
  ];

  // Kapag ang user ay nasa Login page at hindi pa naka-log in
  if (currentPage === 'login' && !isLoggedIn) {
    return <Login onLogin={handleLogin} onBack={() => navigateTo('home')} />;
  }

  return (
    <>
      {/* HEADER: Dito ipinapasa ang userData para maipakita ang pangalan[cite: 2] */}
      <Header 
        isMenuOpen={isMenuOpen} 
        toggleMenu={toggleMenu} 
        navigateTo={navigateTo} 
        currentPage={currentPage} 
        userType={isLoggedIn ? userRole : 'guest'} 
        onLogout={handleLogout}
        onBack={() => navigateTo('home')}
        user={userData} 
      />

      <div className="wrapper" style={{ position: 'relative', display: 'flex' }}>
        
        {/* SIDEBAR: Lumalabas lang kapag naka-login */}
        {isLoggedIn && (
            <Sidebar 
              navigateTo={navigateTo} 
              currentPage={currentPage} 
              onLogout={handleLogout} 
              userName={userName} 
              userRole={userRole} 
            />
        )}

        <main style={{ width: '100%', flex: 1 }}>
          
          {/* PUBLIC PAGES */}
          {currentPage === 'about' && <About onBack={() => navigateTo('home')} />}
          {currentPage === 'contact' && <Contact onBack={() => navigateTo('home')} isPage={true} />}
          {currentPage === 'courses' && (
            <Courses 
              navigateTo={navigateTo} 
              onEnroll={handleEnrollAction} 
              isLoggedIn={isLoggedIn} 
            />
          )}

          {/* LOGGED IN VIEWS */}
          {isLoggedIn ? (
            <div className="authenticated-view" style={{ width: '100%' }}>
              
              {/* ADMIN-ONLY ROUTES */}
              {userRole === 'admin' && (
                <>
                  {(currentPage === 'admin-dashboard' || currentPage === 'home') && <AdminDashboard userName={userName} navigateTo={navigateTo} />}
                  {currentPage === 'manage-users' && <AdminUserManagement />}
                  {currentPage === 'enrollments' && <AdminEnrollments />}
                  {currentPage === 'course-editor' && <AdminCourseEditor />}
                  {currentPage === 'compliance' && <AdminCompliance />}
                  {currentPage === 'hr-staffing' && <AdminHR />}
                  {currentPage === 'marketing' && <AdminMarketing />}
                  {currentPage === 'settings' && <AdminSettings />}
                </>
              )}

              {/* STUDENT/USER-ONLY ROUTES */}
              {userRole === 'user' && (
                <>
                  {(currentPage === 'dashboard' || currentPage === 'home') && <UserHome userName={userName} navigateTo={navigateTo} />}
                  {currentPage === 'my-courses' && <MyCourses userName={userName} navigateTo={navigateTo} />}
                  {currentPage === 'profile' && <Profile userName={userName} navigateTo={navigateTo} />}
                  {currentPage === 'document-vault' && <DocumentVault />}
                  {currentPage === 'certificates' && <Certificates />}
                  {currentPage === 'payments' && <Payments />}
                </>
              )}

              {/* SHARED LOGGED-IN PAGES */}
              {currentPage === 'faq' && <FAQ />}

            </div>
          ) : (
            /* GUEST/HOME VIEW (Lumalabas lang kung naka-logout) */
            <div className="guest-view">
              {currentPage === 'home' && (
                <>
                  <header className="hero reveal active">
                    <img src={GrandlineBanner} alt="Hero Banner" className="hero-img" />
                    <div className="hero-overlay"></div>
                    <img src={ModelImage} alt="Maritime Professional" className="hero-model" />
                    <img src={ModelImageSecondary} alt="Maritime Expert" className="hero-model-secondary" />

                    <div className="hero-content">
                      <span style={{letterSpacing: '3px', fontWeight: 800, color: '#ffccd5', textTransform: 'uppercase'}}>#BeAMaritimePro</span>
                      <h1>Shaping the Next Gen of Maritime Professionals</h1>
                      <p style={{fontSize: '1.2rem', opacity: 0.9, marginBottom: '30px', maxWidth: '700px', color: 'white'}}>
                        Grandline Maritime Training and Development Center Inc. sets sail toward your maritime career with MARINA accredited programs.
                      </p>
                      <button className="btn-primary" onClick={() => navigateTo('courses')}>
                        View Courses
                      </button>
                    </div>
                  </header>

                  {/* Section: Who We Are */}
                  <section className="section reveal" style={{background: 'white'}}>
                    <span style={{color: 'var(--primary)', fontWeight: 800, letterSpacing: '2px'}}>WHO WE ARE</span>
                    <h2 className="section-title">Navigating Excellence Since 2010</h2>
                    <p style={{maxWidth: '900px', fontSize: '1.1rem', lineHeight: '1.8', color: '#444'}}>
                      At Grandline Maritime, we bridge the gap between traditional seafaring expertise and modern maritime technology. We provide world-class training in the heart of Manila.
                    </p>
                    <button className="btn-primary" style={{marginTop: '20px'}} onClick={() => navigateTo('about')}>Read Our Full Story</button>
                  </section>

                  {/* Section: Featured Programs */}
                  <section className="section reveal" style={{background: '#f9f9f9'}}>
                    <div style={{textAlign: 'center', marginBottom: '40px'}}>
                      <h2 className="section-title" style={{textAlign: 'center'}}>Featured Programs</h2>
                    </div>
                    <div className="course-grid">
                      {featuredCourses.map((course, index) => (
                        <div key={index} className="course-card-new">
                          <div className="course-img-wrapper"><img src={course.img} alt={course.title} /></div>
                          <div className="course-info">
                            <h3>{course.title}</h3>
                            <p>{course.desc}</p>
                            <button className="btn-primary" onClick={handleEnrollAction}>
                              Enroll Now
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* STATS SECTION */}
                  <section className="section impact-section reveal" style={{background: '#fff', textAlign: 'center'}}>
                    <div className="impact-badge" style={{display: 'inline-flex', alignItems: 'center', gap: '8px'}}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
                      Our Impact
                    </div>
                    <h2 className="impact-title">Empowering the Next Generation of <br/><span style={{color: 'var(--primary)'}}>Maritime Professionals</span></h2>
                    
                    <div className="impact-grid">
                      <div className="impact-card">
                        <div className="impact-icon icon-blue">
                          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22V8M5 12H2a10 10 0 0 0 20 0h-3M12 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z"/></svg>
                        </div>
                        <h2 className="impact-number">50+</h2>
                        <p className="impact-label">Expert-Led Courses</p>
                      </div>
                      <div className="impact-card">
                        <div className="impact-icon icon-navy">
                          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                        </div>
                        <h2 className="impact-number">100%</h2>
                        <p className="impact-label">Legally Compliant</p>
                      </div>
                      <div className="impact-card">
                        <div className="impact-icon icon-red">
                          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                        </div>
                        <h2 className="impact-number">100%</h2>
                        <p className="impact-label">Unified Learning Platform</p>
                      </div>
                    </div>
                  </section>

                  {/* PREVIEW SECTION */}
                  <section className="section reveal" style={{ background: '#fff', borderTop: '1px solid #eee' }}>
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                      <h2 style={{ fontFamily: 'Montserrat', fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 900, color: '#0d1321' }}>Advanced Learning Platform</h2>
                      <h3 style={{ fontSize: '1.2rem', color: '#d90429', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px' }}>Set Sail for Mastery</h3>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '50px', alignItems: 'center', justifyContent: 'center', maxWidth: '1200px', margin: '0 auto' }}>
                      <div style={{ flex: '1', minWidth: '320px', height: '400px', background: '#0d1321', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: 'white', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', position: 'relative', overflow: 'hidden' }}>
                        <span style={{zIndex: 2, fontWeight: 800, color: 'white', textAlign: 'center'}}>PLATFORM PREVIEW VIDEO</span>
                        <div style={{position: 'absolute', inset: 0, background: '#d90429', opacity: 0.1}}></div>
                      </div>

                      <div style={{ flex: '1', minWidth: '320px' }}>
                        <ul style={{ listStyle: 'none', padding: 0, marginBottom: '40px' }}>
                          <li style={{ marginBottom: '20px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '15px', color: '#333' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d90429" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            <span>Adaptive learning that moves at your pace</span>
                          </li>
                          <li style={{ marginBottom: '20px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '15px', color: '#333' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d90429" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            <span>Real-time progress tracking and insights</span>
                          </li>
                          <li style={{ marginBottom: '20px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '15px', color: '#333' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d90429" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            <span>Hands-on, interactive assessments</span>
                          </li>
                          <li style={{ marginBottom: '20px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '15px', color: '#333' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d90429" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            <span>24/7 support from seasoned instructors</span>
                          </li>
                        </ul>
                        <button className="btn-primary" onClick={() => navigateTo('courses')}>
                          Explore Courses
                        </button>
                      </div>
                    </div>
                  </section>

                  {/* MAPS SECTION */}
                  <section className="section reveal" style={{ background: '#f4f7f9', padding: '80px 20px' }}>
                    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 style={{ fontFamily: 'Montserrat', fontSize: '2.5rem', fontWeight: 900, color: 'var(--navy)' }}>Visit Our Training Center</h2>
                        <p style={{ color: '#666', fontSize: '1.1rem' }}>Located at the heart of Manila's Maritime District</p>
                      </div>
                      
                      <div style={{ 
                        background: 'white', 
                        borderRadius: '30px', 
                        overflow: 'hidden', 
                        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                        display: 'flex',
                        flexWrap: 'wrap'
                      }}>
                        <div style={{ flex: '1.5', minWidth: '350px', height: '450px' }}>
                          <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.272186358316!2d120.9796!3d14.5826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDM0JzU3LjQiTiAxMjDCsDU4JzQ2LjYiRQ!5e0!3m2!1sen!2sph!4v1650000000000" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen="" 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Campus Location"
                          ></iframe>
                        </div>

                        <div style={{ flex: '1', padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: '#0d1321', color: 'white' }}>
                          <div style={{ marginBottom: '30px' }}>
                            <h3 style={{ color: '#d90429', marginBottom: '10px', fontSize: '1.5rem' }}>Main Training Center</h3>
                            <p style={{ opacity: 0.9, lineHeight: '1.6', color: 'white' }}>
                              UNIT 307-310 3rd Floor TM KALAW CENTER BLDG <br/>
                              667 TM KALAW ST. Ermita, Manila, 1000 <br/>
                              Philippines
                            </p>
                          </div>
                          
                          <div style={{ display: 'flex', gap: '15px', marginBottom: '30px' }}>
                             <div style={{ background: 'rgba(255,255,255,0.1)', padding: '15px', borderRadius: '15px', flex: 1 }}>
                               <span style={{ display: 'block', fontWeight: 800, color: '#d90429' }}>Monday - Friday</span>
                               <span style={{ fontSize: '0.9rem', color: 'white' }}>8:00 AM - 5:00 PM</span>
                             </div>
                             <div style={{ background: 'rgba(255,255,255,0.1)', padding: '15px', borderRadius: '15px', flex: 1 }}>
                               <span style={{ display: 'block', fontWeight: 800, color: '#d90429' }}>Saturday</span>
                               <span style={{ fontSize: '0.9rem', color: 'white' }}>9:00 AM - 12:00 PM</span>
                             </div>
                          </div>

                          <a 
                            href="#" 
                            className="btn-primary" 
                            style={{ textAlign: 'center', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                          >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                            Get Directions
                          </a>
                        </div>
                      </div>
                    </div>
                  </section>
                </>
              )}

              {/* GUEST FAQ */}
              {currentPage === 'faq' && (
                <section className="section reveal" style={{minHeight: '80vh', background: 'var(--light-bg)'}}>
                  <h2 className="section-title" style={{textAlign: 'center'}}>Frequently Asked Questions</h2>
                  <div className="faq-container" style={{margin: '0 auto'}}>
                    {faqData.map((item, index) => (
                      <div key={index} className="faq-item reveal">
                        <button className="faq-question" onClick={() => toggleFaq(index)}>
                          {item.q} 
                          <span className={`faq-icon ${openFaq === index ? 'active' : ''}`}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              {openFaq === index ? <line x1="5" y1="12" x2="19" y2="12"></line> : <><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></>}
                            </svg>
                          </span>
                        </button>
                        {openFaq === index && (
                          <div className="faq-answer">
                              <p>{item.a}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </main>
        
        <Footer navigateTo={navigateTo} userType={isLoggedIn ? userRole : 'guest'} />
      </div>
    </>
  );
}

export default App;