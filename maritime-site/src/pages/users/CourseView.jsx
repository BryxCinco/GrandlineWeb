import React from 'react';

function CourseView({ course, onBack }) {
  if (!course) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <p>Loading details...</p>
      </div>
    );
  }

  return (
    <div className="details-container" style={{ padding: '40px 8%' }}>
      {/* Back Button */}
      <button 
        onClick={onBack}
        style={{
          cursor: 'pointer',
          padding: '8px 16px',
          borderRadius: '5px',
          border: '1px solid #ccc',
          background: '#f9f9f9'
        }}
      >
        ← Back to Schedule
      </button>

      {/* Course Title */}
      <h2 style={{ color: 'var(--navy)', marginTop: '20px' }}>
        {course.title}
      </h2>
      
      {/* Details Card */}
      <div 
        className="details-card" 
        style={{ 
          background: 'white', 
          padding: '30px', 
          borderRadius: '15px', 
          marginTop: '20px', 
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)' 
        }}
      >
        <p><strong>Instructor:</strong> {course.instructor}</p>
        <p><strong>Location:</strong> {course.location}</p>
        <p><strong>Time:</strong> {course.time}</p>
        
        <hr style={{ margin: '20px 0', opacity: 0.2 }} />
        
        <h4>Course Description</h4>
        <p>
          This course covers the essential requirements for maritime communication...
        </p>
      </div>
    </div>
  );
}

export default CourseView;