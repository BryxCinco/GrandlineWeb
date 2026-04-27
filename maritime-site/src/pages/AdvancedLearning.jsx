const AdvancedLearning = ({ onExplore }) => {
  return (
    <section className="advanced-learning-section" style={{ padding: '80px 5%', background: '#fff' }}>
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '10px' }}>Advanced Learning Platform</h2>
        <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', fontWeight: 700 }}>Set Sail for Mastery</h3>
        <p style={{ maxWidth: '800px', margin: '15px auto', color: '#666', lineHeight: '1.6' }}>
          Our platform combines cutting-edge technology with expert-led guidance to create a personalized maritime learning journey, 
          helping you navigate your career with precision and confidence.
        </p>
      </div>

      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: '40px', 
        alignItems: 'center', 
        justifyContent: 'center',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Video Placeholder Box */}
        <div style={{ 
          flex: '1', 
          minWidth: '300px', 
          height: '300px', 
          background: '#e0e0e0', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          borderRadius: '12px',
          fontSize: '2rem',
          fontWeight: 'bold',
          color: '#333'
        }}>
          Video
        </div>

        {/* Features List */}
        <div style={{ flex: '1', minWidth: '300px' }}>
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '30px' }}>
            <li style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
              <span style={{ marginRight: '10px', color: 'var(--primary)' }}>•</span> Adaptive learning that moves at your pace
            </li>
            <li style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
              <span style={{ marginRight: '10px', color: 'var(--primary)' }}>•</span> Real-time progress tracking and performance insights
            </li>
            <li style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
              <span style={{ marginRight: '10px', color: 'var(--primary)' }}>•</span> Hands-on, interactive projects and assessments
            </li>
            <li style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
              <span style={{ marginRight: '10px', color: 'var(--primary)' }}>•</span> 24/7 support from seasoned maritime instructors and mentors
            </li>
          </ul>
          
          <button 
            className="btn-primary" 
            style={{ padding: '15px 40px', backgroundColor: '#c83737', border: 'none' }}
            onClick={onExplore}
          >
            Explore Courses
          </button>
        </div>
      </div>
    </section>
  );
};