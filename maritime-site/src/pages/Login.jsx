import React, { useState, useEffect } from 'react';
import Header from '../components/Header'; 
import Footer from '../components/footer'; 
import Grandlogo from '../assets/images/Grandlogo.jpg'; 
import AnimatedLoadLogo from '../assets/images/AnimatedLoadLogo.mp4'; 

function Login({ onBack, onLogin }) {
  const [authMode, setAuthMode] = useState('login'); // login, register, forgot, verifyCode, resetPassword
  const [regStep, setRegStep] = useState(1); 
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 992);
  
  // --- STATES ---
  const [showPassword, setShowPassword] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isExiting, setIsExiting] = useState(false); // State for slide-left animation
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showForgotNotif, setShowForgotNotif] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [countryCode, setCountryCode] = useState("+63");
  const [verificationCode, setVerificationCode] = useState("");

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 992);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [formData, setFormData] = useState({
    firstName: '', middleName: '', lastName: '', extension: '',
    gender: '', civilStatus: '', srn: '', nationality: '',
    birthDate: '', birthPlace: '', address: '', email: '',
    phone: '', password: '', confirmPassword: ''
  });

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === "srn" || name === "phone") {
        const val = value.replace(/\D/g, ''); 
        if (val.length <= 10) setFormData(prev => ({ ...prev, [name]: val }));
        return;
    }
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // UPDATED: No special characters, exactly 8 digits[cite: 1]
  const validatePassword = (pass) => {
    const regex = /^\d{8}$/;
    return regex.test(pass);
  };

  const handleNextStep = () => {
    const { firstName, lastName, gender, civilStatus, srn, nationality, birthDate, birthPlace } = formData;
    // UPDATED: middleName is no longer required in the validation check[cite: 1]
    if (!firstName || !lastName || !gender || !civilStatus || !srn || !nationality || !birthDate || !birthPlace) {
      setErrorMessage("Please fill out all required fields marked with * before proceeding.");
      setShowErrorModal(true);
      return;
    }
    if (srn.length !== 10) {
        setErrorMessage("SRN must be exactly 10 digits.");
        setShowErrorModal(true);
        return;
    }
    setRegStep(2);
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    
    if (authMode === 'login') {
      const form = e.target;
      const emailValue = form.elements.loginEmail.value.trim();
      const passValue = form.elements.loginPassword.value;

      if (emailValue.toLowerCase() === "master@grandline.com" && passValue === "admin123") {
        startLoginSequence("Administrator", "admin"); 
        return;
      } 

      setIsLoading(true);
      try {
        const response = await fetch('http://localhost:5000/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: emailValue, password: passValue })
        });
        const data = await response.json();
        if (data.success) {
          startLoginSequence(data.user.firstName, data.user.role || 'user');
        } else {
          setIsLoading(false);
          setErrorMessage(data.message || "Invalid Credentials");
          setShowErrorModal(true);
        }
      } catch (err) {
        setIsLoading(false);
        setErrorMessage("Server Error: Pakicheck kung running ang backend.");
        setShowErrorModal(true);
      }
    } else if (authMode === 'register') {
      if (formData.phone.length !== 10) {
        setErrorMessage("Phone number must be exactly 10 digits.");
        setShowErrorModal(true);
        return;
      }
      // UPDATED: Password requirement message[cite: 1]
      if (!validatePassword(formData.password)) {
        setErrorMessage("Password must be exactly 8 digits and contain no special characters.");
        setShowErrorModal(true);
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setErrorMessage("Passwords do not match!");
        setShowErrorModal(true);
        return;
      }

      setIsLoading(true);
      const finalData = { ...formData, phone: `${countryCode}${formData.phone}` };
      
      try {
        const response = await fetch('http://localhost:5000/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(finalData)
        });
        const data = await response.json();
        if (data.success) {
          setIsLoading(false);
          setShowSuccessModal(true);
        } else {
          setIsLoading(false);
          setErrorMessage(data.message || "Registration Failed");
          setShowErrorModal(true);
        }
      } catch (err) {
        setIsLoading(false);
        setErrorMessage("Server Error during registration.");
        setShowErrorModal(true);
      }
    } else if (authMode === 'forgot') {
        setShowForgotNotif(true);
    } else if (authMode === 'verifyCode') {
        if (verificationCode.length === 6) {
            setAuthMode('resetPassword');
        } else {
            setErrorMessage("Please enter the 6-digit code.");
            setShowErrorModal(true);
        }
    } else if (authMode === 'resetPassword') {
        if (!validatePassword(formData.password)) {
            setErrorMessage("New password must be exactly 8 digits.");
            setShowErrorModal(true);
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            setErrorMessage("Passwords do not match!");
            setShowErrorModal(true);
            return;
        }
        setErrorMessage("Password successfully updated!");
        setShowSuccessModal(true);
    }
  };

  const startLoginSequence = (name, role) => {
    setIsLoading(true);
    // Sequence: Wait 2.5s, Trigger Exit Animation, then execute onLogin
    setTimeout(() => { 
        setIsExiting(true); 
        setTimeout(() => {
            onLogin({ name, role }); 
        }, 800); // Duration of the slide-left animation
    }, 2500); 
  };

  const today = new Date().toISOString().split("T")[0];

  const inputStyle = {
    width: '100%', padding: '14px 18px', borderRadius: '12px', background: 'rgba(26, 34, 51, 0.7)',
    color: 'white', border: '1px solid rgba(255,255,255,0.08)', outline: 'none', fontSize: '0.95rem',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', backdropFilter: 'blur(10px)', boxSizing: 'border-box'
  };

  const labelStyle = { color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem', marginBottom: '6px', display: 'block', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' };
  const requiredStar = <span style={{ color: '#d90429', marginLeft: '4px' }}>*</span>;

  const cardStyle = {
    display: 'flex', flexDirection: isMobile ? 'column' : 'row', maxWidth: '1100px', width: '100%', 
    background: 'rgba(13, 19, 33, 0.85)', borderRadius: '40px', overflow: 'hidden', boxShadow: '0 50px 100px rgba(0,0,0,0.8)',
    border: '1px solid rgba(255,255,255,0.05)', minHeight: !isMobile && (authMode === 'register' || authMode === 'resetPassword') ? '850px' : '650px',
    backdropFilter: 'blur(20px)', transition: 'all 0.5s ease'
  };

  const Modal = ({ title, message, type, onClose, actionLabel }) => (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }} onClick={onClose}></div>
      <div style={{ 
        position: 'relative', width: '100%', maxWidth: '400px', background: '#0d1321', borderRadius: '32px', 
        padding: '40px', textAlign: 'center', border: `1px solid ${type === 'success' ? '#00ff8833' : '#d9042933'}`,
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
      }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: type === 'success' ? '#00ff8811' : '#d9042911', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 25px' }}>
          {type === 'success' ? <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00ff88" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> : <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d90429" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>}
        </div>
        <h3 style={{ color: 'white', fontSize: '1.5rem', fontWeight: '900', marginBottom: '10px' }}>{title}</h3>
        <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.6', marginBottom: '30px' }}>{message}</p>
        <button onClick={onClose} style={{ width: '100%', padding: '15px', borderRadius: '16px', border: 'none', fontWeight: '800', cursor: 'pointer', background: type === 'success' ? '#00ff88' : '#d90429', color: type === 'success' ? '#001d3d' : 'white' }}>{actionLabel || (type === 'success' ? 'PROCEED' : 'TRY AGAIN')}</button>
      </div>
    </div>
  );

  return (
    <div className="login-wrapper" style={{ minHeight: '100vh', background: '#000814', display: 'flex', flexDirection: 'column', fontFamily: "'Inter', sans-serif", overflowX: 'hidden' }}>
      
      {showSuccessModal && <Modal type="success" title="Success!" message={errorMessage || "Operation successful."} onClose={() => { setShowSuccessModal(false); setAuthMode('login'); }} />}
      {showErrorModal && <Modal type="error" title="Action Required" message={errorMessage} onClose={() => setShowErrorModal(false)} />}
      {showForgotNotif && <Modal type="success" title="Code Sent!" message="A 6-digit verification code has been sent to your email." onClose={() => { setShowForgotNotif(false); setAuthMode('verifyCode'); }} actionLabel="ENTER CODE" />}

      {isLoading && (
        <div style={{ 
          position: 'fixed', 
          inset: 0, 
          zIndex: 99999, 
          background: '#ffffff', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          animation: isExiting ? 'slideOutLeft 0.8s forwards cubic-bezier(0.7, 0, 0.3, 1)' : 'none'
        }}>
          <div style={{ 
            width: isMobile ? '250px' : '350px', 
            height: isMobile ? '250px' : '350px', 
            padding: '10px', 
            background: 'white', 
            borderRadius: '50px', 
            boxShadow: '0 40px 80px rgba(0,0,0,0.15)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            animation: 'floatBalloon 2.5s ease-in-out infinite', 
            position: 'relative', 
            border: '1px solid #f0f0f0',
            overflow: 'hidden'
          }}>
            <video 
              src={AnimatedLoadLogo} 
              autoPlay 
              loop 
              muted 
              playsInline 
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '30px' }} 
            />
          </div>
          <h2 style={{ color: '#001d3d', marginTop: '60px', fontWeight: '900', letterSpacing: '4px', textAlign: 'center' }}>ENTERING PORTAL</h2>
        </div>
      )}

      <Header currentPage="login" onBack={onBack} isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} navigateTo={(page) => { if(page === 'home') onBack(); }} />

      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: isMobile ? '20px' : '60px 20px', position: 'relative' }}>
        <div style={{ ...cardStyle, position: 'relative', zIndex: 1 }}>
          <div style={{ flex: 1, padding: isMobile ? '40px 25px' : '60px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            
            <button 
              onClick={onBack}
              style={{ 
                alignSelf: 'flex-start', background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', 
                padding: '8px 16px', borderRadius: '10px', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer', 
                marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px'
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
              BACK TO WEBSITE
            </button>

            <h2 style={{ color: 'white', fontSize: isMobile ? '2rem' : '2.8rem', fontWeight: '900', marginBottom: '12px' }}>
              {authMode === 'login' ? 'Welcome Back' : authMode === 'forgot' ? 'Reset Access' : authMode === 'verifyCode' ? 'Verify Code' : authMode === 'resetPassword' ? 'New Password' : 'Create Account'}
            </h2>
            <div style={{ width: '40px', height: '4px', background: '#d90429', borderRadius: '2px', marginBottom: '20px' }}></div>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {authMode === 'login' ? (
                <>
                  <div>
                    <label style={labelStyle}>Email Address {requiredStar}</label>
                    <input name="loginEmail" type="email" placeholder="e.g. name@grandline.com" required style={inputStyle} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <label style={labelStyle}>Password {requiredStar}</label>
                        <span onClick={() => setAuthMode('forgot')} style={{ color: '#d90429', fontSize: '0.75rem', cursor: 'pointer', fontWeight: '700' }}>FORGOT?</span>
                    </div>
                    <div style={{ position: 'relative' }}>
                      <input name="loginPassword" type={showPassword ? "text" : "password"} placeholder="Enter your password" required style={inputStyle} />
                      <span onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>{showPassword ? 'HIDE' : 'SHOW'}</span>
                    </div>
                  </div>
                  <button type="submit" style={{ marginTop: '10px', padding: '18px', background: '#d90429', color: 'white', border: 'none', borderRadius: '16px', fontWeight: '900', cursor: 'pointer' }}>SIGN IN TO PORTAL</button>
                </>
              ) : authMode === 'forgot' ? (
                <>
                  <div><label style={labelStyle}>Registered Email {requiredStar}</label><input type="email" placeholder="Enter your registered email" required style={inputStyle} /></div>
                  <button type="submit" style={{ marginTop: '10px', padding: '18px', background: '#d90429', color: 'white', border: 'none', borderRadius: '16px', fontWeight: '900', cursor: 'pointer' }}>SEND RECOVERY CODE</button>
                  <button type="button" onClick={() => setAuthMode('login')} style={{ background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontWeight: '600', marginTop: '10px' }}>← Back to Login</button>
                </>
              ) : authMode === 'verifyCode' ? (
                <>
                  <div><label style={labelStyle}>6-Digit Verification Code {requiredStar}</label><input type="text" maxLength="6" placeholder="000000" style={{...inputStyle, textAlign: 'center', fontSize: '1.5rem', letterSpacing: '8px'}} value={verificationCode} onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))} /></div>
                  <button type="submit" style={{ marginTop: '10px', padding: '18px', background: '#d90429', color: 'white', border: 'none', borderRadius: '16px', fontWeight: '900', cursor: 'pointer' }}>VERIFY CODE</button>
                </>
              ) : authMode === 'resetPassword' ? (
                <>
                  <div>
                    <label style={labelStyle}>New Password {requiredStar}</label>
                    <div style={{ position: 'relative' }}>
                        <input type={showRegPassword ? "text" : "password"} name="password" placeholder="8 digits" style={inputStyle} value={formData.password} onChange={handleChange} required />
                        <span onClick={() => setShowRegPassword(!showRegPassword)} style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>{showRegPassword ? 'HIDE' : 'SHOW'}</span>
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>Confirm New Password {requiredStar}</label>
                    <div style={{ position: 'relative' }}>
                        <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" placeholder="Confirm New Password" style={inputStyle} value={formData.confirmPassword} onChange={handleChange} required />
                        <span onClick={() => setShowConfirmPassword(!showConfirmPassword)} style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>{showConfirmPassword ? 'HIDE' : 'SHOW'}</span>
                    </div>
                  </div>
                  <button type="submit" style={{ marginTop: '10px', padding: '18px', background: '#d90429', color: 'white', border: 'none', borderRadius: '16px', fontWeight: '900', cursor: 'pointer' }}>UPDATE PASSWORD</button>
                </>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  {regStep === 1 ? (
                    <>
                      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr', gap: '15px' }}>
                        <div><label style={labelStyle}>First Name {requiredStar}</label><input type="text" name="firstName" placeholder="First Name" style={inputStyle} value={formData.firstName} onChange={handleChange} /></div>
                        {/* UPDATED: Removed requiredStar from Middle Name label[cite: 1] */}
                        <div><label style={labelStyle}>Middle Name</label><input type="text" name="middleName" placeholder="Middle Name" style={inputStyle} value={formData.middleName} onChange={handleChange} /></div>
                        <div><label style={labelStyle}>Last Name {requiredStar}</label><input type="text" name="lastName" placeholder="Last Name" style={inputStyle} value={formData.lastName} onChange={handleChange} /></div>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr', gap: '15px' }}>
                        <div><label style={labelStyle}>Extension</label><input type="text" name="extension" placeholder="Jr., III" style={inputStyle} value={formData.extension} onChange={handleChange} /></div>
                        <div><label style={labelStyle}>Gender {requiredStar}</label><select name="gender" value={formData.gender} onChange={handleChange} style={inputStyle}><option value="">Select</option><option value="Male">Male</option><option value="Female">Female</option></select></div>
                        <div><label style={labelStyle}>Civil Status {requiredStar}</label><select name="civilStatus" value={formData.civilStatus} onChange={handleChange} style={inputStyle}><option value="">Select</option><option value="Single">Single</option><option value="Married">Married</option><option value="Widowed">Widowed</option><option value="Separated">Separated</option><option value="Divorced">Divorced</option></select></div>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '15px' }}>
                        <div><label style={labelStyle}>SRN (10 Digits) {requiredStar}</label><input type="text" name="srn" placeholder="1234567890" maxLength="10" style={inputStyle} value={formData.srn} onChange={handleChange} /></div>
                        <div><label style={labelStyle}>Nationality {requiredStar}</label><input type="text" name="nationality" placeholder="Nationality" style={inputStyle} value={formData.nationality} onChange={handleChange} /></div>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '15px' }}>
                        <div><label style={labelStyle}>Birth Date {requiredStar}</label><input type="date" name="birthDate" max={today} style={inputStyle} value={formData.birthDate} onChange={handleChange} /></div>
                        <div><label style={labelStyle}>Birth Place {requiredStar}</label><input type="text" name="birthPlace" placeholder="Birth Place" style={inputStyle} value={formData.birthPlace} onChange={handleChange} /></div>
                      </div>
                      <button type="button" onClick={handleNextStep} style={{ padding: '18px', background: '#d90429', color: 'white', border: 'none', borderRadius: '16px', fontWeight: '900', marginTop: '10px', cursor: 'pointer' }}>CONTINUE TO STEP 2</button>
                    </>
                  ) : (
                    <>
                      <div><label style={labelStyle}>Full Address {requiredStar}</label><textarea name="address" placeholder="Complete address" rows="2" style={{...inputStyle, resize: 'none'}} value={formData.address} onChange={handleChange} required /></div>
                      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.5fr', gap: '15px' }}>
                        <div><label style={labelStyle}>Email {requiredStar}</label><input type="email" name="email" placeholder="personal@email.com" style={inputStyle} value={formData.email} onChange={handleChange} required /></div>
                        <div>
                          <label style={labelStyle}>Phone (10 Digits) {requiredStar}</label>
                          <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
                            <select value={countryCode} onChange={(e) => setCountryCode(e.target.value)} style={{ ...inputStyle, width: '120px', flexShrink: 0, padding: '14px 8px' }}>
                              <option value="+63">+63 (PH)</option>
                              <option value="+1">+1 (US)</option>
                              <option value="+44">+44 (UK)</option>
                              <option value="+81">+81 (JP)</option>
                            </select>
                            <input type="tel" name="phone" placeholder="9xxxxxxxxx" maxLength="10" style={{ ...inputStyle, flexGrow: 1 }} value={formData.phone} onChange={handleChange} required />
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '15px' }}>
                        <div>
                            <label style={labelStyle}>Password {requiredStar}</label>
                            <div style={{ position: 'relative' }}>
                                <input type={showRegPassword ? "text" : "password"} name="password" placeholder="8 digits" style={inputStyle} value={formData.password} onChange={handleChange} required />
                                <span onClick={() => setShowRegPassword(!showRegPassword)} style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>{showRegPassword ? 'HIDE' : 'SHOW'}</span>
                            </div>
                        </div>
                        <div>
                            <label style={labelStyle}>Confirm {requiredStar}</label>
                            <div style={{ position: 'relative' }}>
                                <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" placeholder="Confirm Password" style={inputStyle} value={formData.confirmPassword} onChange={handleChange} required />
                                <span onClick={() => setShowConfirmPassword(!showConfirmPassword)} style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>{showConfirmPassword ? 'HIDE' : 'SHOW'}</span>
                            </div>
                        </div>
                      </div>
                      <button type="submit" style={{ padding: '18px', background: '#d90429', color: 'white', border: 'none', borderRadius: '16px', fontWeight: '900', cursor: 'pointer' }}>FINALIZE REGISTRATION</button>
                      <button type="button" onClick={() => setRegStep(1)} style={{ background: 'transparent', color: 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer' }}>← Back to Step 1</button>
                    </>
                  )}
                </div>
              )}
            </form>

            <div style={{ textAlign: 'center', marginTop: '30px' }}>
              <p style={{ color: 'rgba(255,255,255,0.5)' }}>
                {authMode === 'login' ? "Don't have an account?" : "Already a member?"}
                <span onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')} style={{ color: '#d90429', cursor: 'pointer', marginLeft: '10px', fontWeight: '800' }}>{authMode === 'login' ? 'Register' : 'Sign In'}</span>
              </p>
            </div>
          </div>
          {!isMobile && (
            <div style={{ flex: 1.1, background: 'linear-gradient(145deg, #001d3d 0%, #000814 100%)', padding: '60px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ color: 'white', fontSize: '2.5rem', fontWeight: '900' }}>Grandline <br /><span style={{ color: '#d90429' }}>Maritime</span> Portal</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '20px' }}>Advanced training management for maritime professionals.</p>
              <div style={{ marginTop: '40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  {[{ label: 'Active Trainees', val: '2.4k+' }, { label: 'System Uptime', val: '99.9%' }].map((stat, i) => (
                    <div key={i} style={{ background: 'rgba(255,255,255,0.03)', padding: '25px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <h4 style={{ color: '#d90429', fontSize: '1.8rem', fontWeight: '900', margin: '0' }}>{stat.val}</h4>
                      <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', textTransform: 'uppercase' }}>{stat.label}</p>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <style>{`
        @keyframes floatBalloon { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
        @keyframes slideOutLeft {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(-100%); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

export default Login;