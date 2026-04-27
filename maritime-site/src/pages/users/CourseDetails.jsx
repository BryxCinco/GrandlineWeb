import React from 'react';

/**
 * INSTRUCTOR DATA MAPPING
 * Ginagamit para makuha ang detalye ng instructor base sa pangalan
 */
const INSTRUCTORS = {
  "Capt. Roberto Reyes": {
    role: "Senior Maritime Instructor",
    img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Roberto"
  },
  "C/M Dela Cruz": {
    role: "Safety Training Specialist",
    img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Juan"
  },
  "Engr. Samuel Lim": {
    role: "Technical Systems Expert",
    img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Samuel"
  }
};

const CourseDetail = ({ course, onBack, onEnroll }) => {
  if (!course) return null;

  const instructor = INSTRUCTORS[course.instructor] || { role: "Instructor", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=neutral" };

  // Status Color Helper
  const getStatusStyle = (s) => {
    switch(s) {
      case 'Completed': return { bg: '#ecfdf5', text: '#10b981' };
      case 'Missed': return { bg: '#fff1f2', text: '#e11d48' };
      default: return { bg: '#eff6ff', text: '#3b82f6' };
    }
  };

  const statusStyle = getStatusStyle(course.status);

  // Function para sa button action
  const handleButtonClick = () => {
    if (course.status === 'Enrolled') {
      // Kung enrolled na, babalik sa MyCourse/Dashboard
      onBack();
    } else {
      // Kung hindi pa enrolled, pupunta sa payment/enrollment flow
      onEnroll(course.title);
    }
  };

  return (
    <div className="course-detail-wrapper" style={{ padding: '40px 8%', background: '#f4f7fa', minHeight: '100vh', fontFamily: "'Montserrat', sans-serif" }}>
      
      {/* Header / Back Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <button 
          onClick={onBack}
          style={{ 
            background: 'none', border: 'none', color: '#001d3d', fontWeight: '800', 
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem'
          }}
        >
          <span style={{ fontSize: '1.5rem' }}>&larr;</span> BACK TO DASHBOARD
        </button>

        <div style={{ 
          background: statusStyle.bg, color: statusStyle.text, 
          padding: '8px 20px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: '900' 
        }}>
          STATUS: {course.status?.toUpperCase()}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}>
        
        {/* LEFT COLUMN: Media & Instructor */}
        <div>
          <img 
            src={course.img || "https://via.placeholder.com/600x400"} 
            alt={course.title} 
            style={{ width: '100%', borderRadius: '25px', boxShadow: '0 15px 35px rgba(0,0,0,0.1)', objectFit: 'cover', height: '350px' }} 
          />

          {/* Instructor Card */}
          <div style={{ marginTop: '25px', background: '#001d3d', padding: '25px', borderRadius: '25px', color: '#fff', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <img src={instructor.img} alt="Instructor" style={{ width: '70px', height: '70px', borderRadius: '50%', background: '#fff' }} />
            <div>
              <p style={{ margin: 0, fontSize: '0.7rem', opacity: 0.7, textTransform: 'uppercase' }}>Course Instructor</p>
              <h4 style={{ margin: '5px 0', fontSize: '1.1rem' }}>{course.instructor}</h4>
              <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.8 }}>{instructor.role}</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Info & Schedule */}
        <div style={{ background: '#fff', padding: '40px', borderRadius: '30px', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' }}>
          <span style={{ color: '#d90429', fontWeight: '800', fontSize: '0.8rem', letterSpacing: '1px' }}>{course.category || "MARITIME TRAINING"}</span>
          <h1 style={{ fontSize: '2rem', color: '#001d3d', margin: '15px 0', fontWeight: '900', lineHeight: '1.2' }}>{course.title}</h1>
          
          {/* Section: Overview */}
          <div style={{ marginTop: '30px' }}>
            <h3 style={sectionTitle}>Course Overview</h3>
            <p style={{ color: '#64748b', lineHeight: '1.7', fontSize: '0.95rem' }}>
              {course.fullDesc || "This program provides essential knowledge and skills required for maritime professionals, ensuring compliance with international safety standards and operational excellence."}
            </p>
          </div>

          {/* Section: Schedule & Time */}
          <div style={{ marginTop: '30px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <h3 style={sectionTitle}>Date & Schedule</h3>
              <div style={iconBox}>
                <span style={{ fontSize: '1.2rem' }}>📅</span>
                <div>
                  <p style={iconLabel}>{course.date || "To be announced"}</p>
                  <p style={iconSub}>Class Schedule</p>
                </div>
              </div>
            </div>
            <div>
              <h3 style={sectionTitle}>Lesson Time</h3>
              <div style={iconBox}>
                <span style={{ fontSize: '1.2rem' }}>⏰</span>
                <div>
                  <p style={iconLabel}>08:00 AM - 05:00 PM</p>
                  <p style={iconSub}>Standard PH Time</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Button */}
          {course.status !== 'Completed' && (
            <button 
              onClick={handleButtonClick}
              style={mainBtn}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              {course.status === 'Enrolled' ? 'VIEW CLASSROOM' : 'PAY & ENROLL NOW'}
            </button>
          )}

          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              Investment: <strong style={{ color: '#001d3d' }}>{course.price || "₱12,500.00"}</strong>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

// Internal Styles
const sectionTitle = { 
  fontSize: '0.85rem', color: '#94a3b8', textTransform: 'uppercase', 
  letterSpacing: '1px', fontWeight: '800', marginBottom: '15px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' 
};

const iconBox = { display: 'flex', alignItems: 'center', gap: '12px' };
const iconLabel = { margin: 0, fontWeight: '800', fontSize: '0.9rem', color: '#001d3d' };
const iconSub = { margin: 0, fontSize: '0.7rem', color: '#94a3b8' };

const mainBtn = { 
  width: '100%', padding: '20px', background: '#d90429', color: '#fff', 
  border: 'none', borderRadius: '15px', fontSize: '1rem', fontWeight: '900', 
  cursor: 'pointer', marginTop: '40px', boxShadow: '0 10px 25px rgba(217, 4, 41, 0.2)',
  transition: '0.3s'
};

export default CourseDetail;