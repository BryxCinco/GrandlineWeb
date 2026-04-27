import React, { useState, useEffect } from 'react';
import CourseDetail from './CourseDetails'; // Siguraduhing tama ang path nito

/**
 * INSTRUCTOR DATA
 */
const INSTRUCTORS = {
  "Capt. Roberto Reyes": {
    name: "Capt. Roberto Reyes",
    role: "Senior Maritime Instructor",
    email: "roberto.reyes@maritime-academy.com",
    expertise: "GMDSS, Radio Comms, Navigation",
    bio: "Over 20 years of experience in commercial shipping and maritime safety education.",
    img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Roberto"
  },
  "C/M Dela Cruz": {
    name: "C/M Juan Dela Cruz",
    role: "Safety Training Specialist",
    email: "j.delacruz@maritime-academy.com",
    expertise: "Basic Safety, Firefighting, Survival Craft",
    bio: "Certified safety officer with extensive experience in offshore and tanker operations.",
    img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Juan"
  },
  "Engr. Samuel Lim": {
    name: "Engr. Samuel Lim",
    role: "Technical Systems Expert",
    email: "s.lim@maritime-academy.com",
    expertise: "Engine Room Resource Management",
    bio: "Specialist in marine propulsion and auxiliary machinery automation.",
    img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Samuel"
  }
};

/**
 * ANALOG CLOCK COMPONENT
 */
const CircleClock = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const s = time.getSeconds() * 6;
  const m = time.getMinutes() * 6;
  const h = (time.getHours() % 12) * 30 + time.getMinutes() * 0.5;

  return (
    <div style={clockFace}>
      <div style={{...hand, height:'28%', transform: `rotate(${h}deg)`, width:'4px', background:'#001d3d'}} />
      <div style={{...hand, height:'38%', transform: `rotate(${m}deg)`, width:'3px', background:'#64748b'}} />
      <div style={{...hand, height:'45%', transform: `rotate(${s}deg)`, width:'1.5px', background:'#d90429'}} />
      <div style={clockCenter} />
    </div>
  );
};

/**
 * MODAL COMPONENT (Instructor Info)
 */
const InfoModal = ({ data, onClose }) => {
  if (!data) return null;
  return (
    <div style={modalOverlay} onClick={onClose} className="animate-fade">
      <div style={modalContent} onClick={e => e.stopPropagation()} className="animate-slide-up">
        <button onClick={onClose} style={closeModalBtn}>✕</button>
        <div style={modalBody}>
          <img src={data.img} alt="Profile" style={largeAvatar} />
          <h2 style={modalName}>{data.name}</h2>
          <span style={roleBadge}>{data.role}</span>
          <div style={modalDetails}>
            <p style={{fontSize:'0.85rem'}}><strong>Email:</strong> {data.email}</p>
            <p style={{fontSize:'0.85rem', marginTop:'5px'}}><strong>Expertise:</strong> {data.expertise}</p>
            <hr style={{border:'0.5px solid #eee', margin:'15px 0'}} />
            <p style={{lineHeight:'1.6', fontSize:'0.8rem', color:'#64748b'}}>{data.bio}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * MAIN COMPONENT
 */
function MyCourses({ navigateTo, isSidebarExpanded = false }) {
  const [activeTab, setActiveTab] = useState('enrolled');
  const [showStaff, setShowStaff] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null); // Para sa Course Details navigation
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    const timeInterval = setInterval(() => setNow(new Date()), 60000);
    return () => {
        window.removeEventListener('resize', handleResize);
        clearInterval(timeInterval);
    };
  }, []);

  const currentMargin = isMobile ? '0px' : (isSidebarExpanded ? '280px' : '95px');

  const courseData = {
    enrolled: [
      { id: 1, title: "GMDSS General Operator (GOC)", date: "March 20, 2026", instructor: "Capt. Roberto Reyes", status: "Enrolled", price: "₱15,500.00", category: "MARINA", desc: "Global Maritime Distress and Safety System course for professional seafarers." },
      { id: 2, title: "GMDSS Restricted Operator (ROC)", date: "March 22, 2026", instructor: "Capt. Roberto Reyes", status: "Enrolled", price: "₱8,500.00", category: "MARINA", desc: "Short-range radio communication training." },
      { id: 3, title: "Ship Security Awareness", date: "April 05, 2026", instructor: "C/M Dela Cruz", status: "Enrolled", price: "₱3,200.00", category: "SOLAS", desc: "Essential security protocols for all shipboard personnel." }
    ],
    completed: [
      { id: 101, title: "Basic Safety Training (BST)", date: "Jan 15, 2026", instructor: "C/M Dela Cruz", status: "Completed", price: "₱12,000.00", category: "STCW" }
    ],
    missed: [
      { id: 201, title: "Advanced Fire Fighting", date: "Feb 12, 2026", instructor: "C/M Dela Cruz", status: "Missed", price: "₱9,000.00", category: "STCW" }
    ]
  };

  // Kung may pinindot na course, ipakita ang CourseDetail view
  if (selectedCourse) {
    return <CourseDetail 
             course={selectedCourse} 
             onBack={() => setSelectedCourse(null)} 
             onEnroll={(title) => alert(`Proceeding to payment for ${title}`)} 
           />;
  }

  return (
    <div style={{
      marginLeft: currentMargin,
      background: '#f4f7fa',
      minHeight: '100vh',
      transition: 'all 0.4s cubic-bezier(0.2, 1, 0.3, 1)',
      width: `calc(100vw - ${currentMargin})`,
      fontFamily: "'Montserrat', sans-serif",
    }} className="animate-fade">
      
      {/* HEADER */}
      <header style={headerStyle(isMobile)}>
        <div style={headerContent}>
          <div style={{ flex: 1, textAlign: 'left' }}>
            <span style={breadcrumb}>MARITIME PORTAL / TRAINING</span>
            <h1 style={headerTitle}>My Learning Dashboard</h1>
          </div>
          <button onClick={() => navigateTo('courses')} style={enrollBtn}>+ Enroll New</button>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <div style={mainLayout(isMobile)}>
        
        {/* LEFT: COURSES */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={tabContainer}>
            {['enrolled', 'completed', 'missed'].map(tab => (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)}
                style={activeTab === tab ? activeTabActive : activeTabInactive}
              >
                {tab.toUpperCase()} ({courseData[tab].length})
              </button>
            ))}
          </div>

          <div style={listWrapper}>
            {courseData[activeTab].map((course) => (
              <div 
                key={course.id} 
                style={courseRowCard} 
                className="course-row-hover animate-slide-in"
                onClick={() => setSelectedCourse(course)} // Navigation to CourseDetails
              >
                <div style={datePlate(course.status)}>
                  <span style={dateDay}>{course.date.split(' ')[1].replace(',', '')}</span>
                  <span style={dateMonth}>{course.date.split(' ')[0].substring(0,3)}</span>
                </div>
                <div style={courseMainInfo}>
                  <div style={{flex: 1}}>
                    <h3 style={courseRowTitle}>{course.title}</h3>
                    <span 
                      style={instructorLabel} 
                      onClick={(e) => { e.stopPropagation(); setShowStaff(INSTRUCTORS[course.instructor]); }}
                    >
                      👤 {course.instructor}
                    </span>
                  </div>
                  <span style={statusBadge(course.status)}>{course.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: WIDGETS */}
        <aside style={sidebarRight(isMobile)}>
          
          {/* TIME WIDGET */}
          <div style={widgetCard} className="animate-slide-up">
             <h4 style={widgetTitle}>System Clock</h4>
             <div style={clockFlex}>
                <CircleClock />
                <div style={dateLabelGroup}>
                    <div style={bigDate}>{now.getDate()}</div>
                    <div style={bigMonth}>{now.toLocaleString('default', { month: 'long' }).toUpperCase()} {now.getFullYear()}</div>
                    <div style={dayName}>{now.toLocaleString('default', { weekday: 'long' }).toUpperCase()}</div>
                </div>
             </div>
          </div>

          {/* MESSAGES / INSTRUCTORS -> Opens InfoModal */}
          <div style={instructorListCard} className="animate-slide-up">
            <h4 style={{...sidebarTitle, color: '#fff'}}>Instructor Info</h4>
            {Object.values(INSTRUCTORS).map((ins, idx) => (
              <div key={idx} style={staffRow} onClick={() => setShowStaff(ins)} className="staff-hover">
                <img src={ins.img} alt="ins" style={staffAvatarMini} />
                <div style={{flex:1}}>
                  <div style={staffName}>{ins.name}</div>
                  <div style={staffStatus}>{ins.expertise.split(',')[0]}</div>
                </div>
                <div style={msgCount}>i</div>
              </div>
            ))}
          </div>

          {/* CONTACT US */}
          <div style={contactCard} className="animate-slide-up">
             <h4 style={{...sidebarTitle, color: '#001d3d'}}>Contact Us</h4>
             <p style={contactText}>📍 Port Area, Manila, PH</p>
             <p style={contactText}>📧 help@maritimeportal.com</p>
             <p style={contactText}>📞 +63 912 345 6789</p>
             <button style={ticketBtn}>Send Inquiry</button>
          </div>

        </aside>
      </div>

      {showStaff && <InfoModal data={showStaff} onClose={() => setShowStaff(null)} />}

      <style>{`
          /* ANIMATIONS */
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes slideIn { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }

          .animate-fade { animation: fadeIn 0.6s ease-out; }
          .animate-slide-up { animation: slideUp 0.6s ease-out; }
          .animate-slide-in { animation: slideIn 0.5s ease-out; }

          .course-row-hover { transition: all 0.3s ease; cursor: pointer; }
          .course-row-hover:hover { transform: scale(1.02); border-color: #d90429 !important; box-shadow: 0 15px 40px rgba(0,0,0,0.08); }
          
          .staff-hover { transition: 0.3s; }
          .staff-hover:hover { background: rgba(255,255,255,0.15); transform: translateX(5px); }

          button { transition: 0.2s; }
          button:active { transform: scale(0.95); }
      `}</style>
    </div>
  );
}

/* --- STYLES (No changes to your original design) --- */
const headerStyle = (isMobile) => ({ 
  background: 'linear-gradient(135deg, #d90429 0%, #8d021f 100%)', 
  padding: isMobile ? '30px 20px 60px' : '50px 80px 100px', 
  color: 'white', 
  borderRadius: isMobile ? '0' : '0 0 50px 50px'
});
const headerContent = { maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' };
const headerTitle = { fontWeight: 900, margin: '5px 0', textTransform: 'uppercase', fontSize: '2rem' };
const breadcrumb = { fontSize: '0.65rem', fontWeight: 800, letterSpacing: '1.5px', opacity: 0.8 };
const enrollBtn = { background: 'white', color: '#d90429', border: 'none', borderRadius: '12px', padding: '12px 24px', fontSize: '0.8rem', fontWeight: 900, cursor: 'pointer' };
const mainLayout = (isMobile) => ({ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '40px', maxWidth: '1400px', margin: '-50px auto 50px', padding: '0 40px' });
const tabContainer = { display: 'flex', gap: '12px', marginBottom: '25px' };
const activeTabActive = { background: '#001d3d', color: 'white', border: 'none', padding: '14px 24px', borderRadius: '15px', fontWeight: 800, fontSize: '0.75rem', cursor: 'pointer' };
const activeTabInactive = { background: 'white', color: '#94a3b8', border: 'none', padding: '14px 24px', borderRadius: '15px', fontWeight: 800, fontSize: '0.75rem', cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,0,0,0.03)' };
const listWrapper = { display: 'flex', flexDirection: 'column', gap: '15px' };
const courseRowCard = { background: 'white', borderRadius: '20px', display: 'flex', overflow: 'hidden', border: '1px solid #eef2f6', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' };
const datePlate = (status) => ({ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: status === 'Missed' ? '#fff1f2' : '#f8fafc', minWidth: '100px', padding: '20px', borderRight: '1px solid #f1f5f9' });
const dateDay = { fontSize: '1.8rem', fontWeight: 900, color: '#001d3d' };
const dateMonth = { fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' };
const courseMainInfo = { flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 30px' };
const courseRowTitle = { fontWeight: 800, color: '#001d3d', margin: '0 0 5px 0', fontSize: '1.1rem' };
const instructorLabel = { fontSize: '0.8rem', color: '#d90429', fontWeight: 800, cursor: 'pointer' };
const statusBadge = (s) => ({ padding: '8px 16px', borderRadius: '10px', fontSize: '0.65rem', fontWeight: 900, background: s === 'Completed' ? '#ecfdf5' : (s === 'Missed' ? '#fff1f2' : '#eff6ff'), color: s === 'Completed' ? '#10b981' : (s === 'Missed' ? '#e11d48' : '#3b82f6') });
const sidebarRight = (isMobile) => ({ width: isMobile ? '100%' : '380px', display: 'flex', flexDirection: 'column', gap: '25px' });
const widgetCard = { background: 'white', padding: '25px', borderRadius: '25px', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' };
const widgetTitle = { margin: '0 0 20px 0', fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' };
const clockFlex = { display: 'flex', alignItems: 'center', gap: '30px' };
const clockFace = { width: '100px', height: '100px', borderRadius: '50%', border: '5px solid #f1f5f9', position: 'relative', background: '#fff' };
const hand = { position: 'absolute', bottom: '50%', left: '50%', transformOrigin: 'bottom', borderRadius: '10px' };
const clockCenter = { position: 'absolute', top: '50%', left: '50%', width: '8px', height: '8px', background: '#001d3d', borderRadius: '50%', transform: 'translate(-50%, -50%)' };
const dateLabelGroup = { flex: 1 };
const bigDate = { fontSize: '2.5rem', fontWeight: 900, color: '#001d3d', lineHeight: '1' };
const bigMonth = { fontSize: '0.9rem', fontWeight: 800, color: '#d90429' };
const dayName = { fontSize: '0.8rem', color: '#64748b', fontWeight: 600 };
const instructorListCard = { background: '#001d3d', padding: '25px', borderRadius: '25px', color: 'white' };
const sidebarTitle = { margin: '0 0 20px 0', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' };
const staffRow = { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px', cursor: 'pointer', padding: '10px', borderRadius: '15px', background: 'rgba(255,255,255,0.05)' };
const staffAvatarMini = { width: '45px', height: '45px', borderRadius: '50%', background: '#fff' };
const staffName = { fontSize: '0.85rem', fontWeight: 700 };
const staffStatus = { fontSize: '0.65rem', opacity: 0.6 };
const msgCount = { background: '#d90429', padding: '2px 8px', borderRadius: '20px', fontSize: '0.6rem', fontWeight: 900 };
const contactCard = { background: '#e2e8f0', padding: '25px', borderRadius: '25px', border: '1px solid #cbd5e1' };
const contactText = { fontSize: '0.8rem', color: '#475569', margin: '5px 0' };
const ticketBtn = { width: '100%', padding: '12px', background: '#001d3d', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 800, cursor: 'pointer', marginTop: '10px' };

// MODAL STYLES
const modalOverlay = { position: 'fixed', top:0, left:0, width:'100%', height:'100%', background:'rgba(0,0,0,0.7)', backdropFilter:'blur(5px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000 };
const modalContent = { background:'white', width:'90%', maxWidth:'420px', borderRadius:'30px', position:'relative', overflow:'hidden' };
const closeModalBtn = { position:'absolute', top:'20px', right:'20px', background:'none', border:'none', fontSize:'1.2rem', cursor:'pointer', color:'#94a3b8' };
const modalBody = { padding: '40px 30px', textAlign: 'center' };
const largeAvatar = { width: '130px', height: '130px', borderRadius: '50%', border: '4px solid #d90429', marginBottom: '20px' };
const modalName = { margin: '0 0 5px 0', color: '#001d3d', fontSize: '1.4rem', fontWeight: 900 };
const roleBadge = { background: '#f1f5f9', color: '#64748b', padding: '5px 15px', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 700 };
const modalDetails = { textAlign: 'left', background: '#f8fafc', padding: '20px', borderRadius: '20px', marginTop: '20px' };

export default MyCourses;