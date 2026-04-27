import React, { useState, useMemo, useRef, useEffect } from 'react';
import CourseDetail from './users/CourseDetails'; 
import PaymentPage from './users/PaymentPage';
import Receipt from './users/Receipt'; 

// Course Assets
import GMDSSImg1 from '../assets/images/GMDSS.jpg';  
import GMDSSImg2 from '../assets/images/GMDSS2.jpg'; 
import MEFAImg from '../assets/images/MEFA.jpg';      
import SDSDImg from '../assets/images/SDSD.jpg';      
import CMTImg from '../assets/images/CMT.jpg';         
import HAZMATImg from '../assets/images/HAZMAT.jpg'; 

// Custom SVG Icons
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);

const FilterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="2" y1="14" x2="6" y2="14"></line><line x1="10" y1="8" x2="14" y2="8"></line><line x1="18" y1="16" x2="22" y2="16"></line></svg>
);

function Courses({ navigateTo, userName, onEnroll, isLoggedIn }) {
  const [activeTab, setActiveTab] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState("");
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [sortOption, setSortOption] = useState('Default'); // 'Default', 'Alpha', 'PriceAsc', 'PriceDesc', 'Enrolled'
  
  const [viewingCourse, setViewingCourse] = useState(null); 
  const [isPaying, setIsPaying] = useState(false); 
  const [isFinished, setIsFinished] = useState(false); 

  const sortRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setShowSortMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const courseData = [
    { title: "GMDSS Restricted Operator's Certificate", desc: "Designed for officers operating on vessels trading exclusively in sea area A1.", img: GMDSSImg1, category: 'STCW', price: 12500, enrolled: 120 },
    { title: "GMDSS General Operator's Certificate", desc: "Comprehensive training for GMDSS operators across all sea areas (A1-A4).", img: GMDSSImg2, category: 'STCW', price: 18500, enrolled: 85 },
    { title: "Medical Emergency First Aid (MEFA)", desc: "Training for designated officers to provide immediate first aid on board.", img: MEFAImg, category: 'STCW', price: 5000, enrolled: 340 },
    { title: "Security Duties for Seafarers (SDSD)", desc: "Focusing on ship security plans and recognition for designated personnel.", img: SDSDImg, category: 'STCW', price: 3500, enrolled: 512 },
    { title: "Advanced Fire Fighting (AFF)", desc: "Command and organization training for fire-fighting operations.", img: GMDSSImg1, category: 'STCW', price: 7500, enrolled: 95 },
    { title: "Crowd Management Training (CMT)", desc: "Required for personnel on passenger ships to ensure safety control.", img: CMTImg, category: 'IN-HOUSE', price: 4500, enrolled: 210 },
    { title: "Hazardous Materials (HAZMAT)", desc: "Safe handling and transport of dangerous goods (IMDG Code).", img: HAZMATImg, category: 'IN-HOUSE', price: 6000, enrolled: 45 },
    { title: "Shipboard Culinary Arts", desc: "Maintaining high standards of food safety and nutrition for messmen.", img: MEFAImg, category: 'IN-HOUSE', price: 9000, enrolled: 60 },
    { title: "Engine Room Resource Management", desc: "Leadership training for engine ratings to improve teamwork.", img: GMDSSImg2, category: 'IN-HOUSE', price: 11000, enrolled: 130 },
    { title: "Bridge Resource Management (BRM)", desc: "Simulator-based training for deck officers to manage bridge teams.", img: HAZMATImg, category: 'IN-HOUSE', price: 15000, enrolled: 175 }
  ];

  const filteredAndSortedCourses = useMemo(() => {
    let result = courseData.filter(course => {
      const matchesTab = activeTab === 'ALL' || course.category === activeTab;
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });

    // Sorting Logic
    switch (sortOption) {
      case 'Alpha':
        return [...result].sort((a, b) => a.title.localeCompare(b.title));
      case 'PriceAsc':
        return [...result].sort((a, b) => a.price - b.price);
      case 'PriceDesc':
        return [...result].sort((a, b) => b.price - a.price);
      case 'Enrolled':
        return [...result].sort((a, b) => b.enrolled - a.enrolled);
      default:
        return result;
    }
  }, [activeTab, searchQuery, sortOption]);

  const handleEnrollClick = (course) => {
    setViewingCourse(course);
    if (!isLoggedIn) onEnroll();
    else setIsPaying(true);
  };

  const formatPrice = (p) => `₱${p.toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;

  return (
    <div className="courses-premium-page">
      <header className="gl-header-section anim-fade-down">
        <span className="impact-badge">Training Catalog</span>
        <h1 className="cat-main-title">Professional <span>Programs</span></h1>
        <p className="impact-subtitle">Elevate your maritime career with MARINA accredited certifications.</p>
      </header>

      <div className="gl-controls-wrapper anim-fade-in">
        <div className="gl-search-container">
          <div className="gl-search-input">
            <SearchIcon />
            <input 
              type="text" 
              placeholder="Search for a course..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="gl-filter-relative" ref={sortRef}>
            <button className="gl-filter-trigger" onClick={() => setShowSortMenu(!showSortMenu)}>
              <FilterIcon /> <span>Sort By</span>
            </button>
            
            {showSortMenu && (
              <div className="gl-sort-dropdown anim-modal-pop">
                <button onClick={() => {setSortOption('Default'); setShowSortMenu(false)}}>Default</button>
                <button onClick={() => {setSortOption('Alpha'); setShowSortMenu(false)}}>A-Z Alphabetical</button>
                <button onClick={() => {setSortOption('PriceAsc'); setShowSortMenu(false)}}>Price: Low to High</button>
                <button onClick={() => {setSortOption('PriceDesc'); setShowSortMenu(false)}}>Price: High to Low</button>
                <button onClick={() => {setSortOption('Enrolled'); setShowSortMenu(false)}}>Most Enrolled</button>
              </div>
            )}
          </div>
        </div>

        <div className="gl-tabs-pill-container">
          {['ALL', 'STCW', 'IN-HOUSE'].map((tab) => (
            <button 
              key={tab}
              className={`gl-pill-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'ALL' ? 'All Programs' : tab}
            </button>
          ))}
        </div>
      </div>

      <main className="gl-course-grid">
        {filteredAndSortedCourses.length > 0 ? (
          filteredAndSortedCourses.map((course, idx) => (
            <div key={course.title} className="modern-course-card-v2 anim-card-pop" style={{ animationDelay: `${idx * 0.08}s` }}>
              <div className="gl-card-image-box">
                <img src={course.img} alt={course.title} />
                <div className="gl-card-badge">{course.category}</div>
                <div className="gl-card-price">{formatPrice(course.price)}</div>
              </div>
              <div className="gl-card-content">
                <h3>{course.title}</h3>
                <p>{course.desc}</p>
                <div className="gl-card-actions">
                  <button className="gl-btn-secondary anim-press" onClick={() => setViewingCourse(course)}>Details</button>
                  <button className="gl-btn-primary-action anim-press" onClick={() => handleEnrollClick(course)}>Enroll Now</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results anim-fade-in">
             <h3>No programs found.</h3>
             <p>Try adjusting your search or filters.</p>
          </div>
        )}
      </main>

      {/* MODAL SYSTEM */}
      {viewingCourse && (
        <div className="premium-modal-overlay anim-overlay-blur">
          <div className="premium-modal-content anim-modal-pop">
            {!isFinished && !isPaying && (
              <CourseDetail course={viewingCourse} onBack={() => setViewingCourse(null)} onEnroll={() => handleEnrollClick(viewingCourse)} />
            )}
            {isPaying && !isFinished && (
              <PaymentPage course={viewingCourse} onCancel={() => setIsPaying(false)} onSuccess={() => setIsFinished(true)} />
            )}
            {isFinished && (
              <Receipt course={viewingCourse} userName={userName} onFinish={() => {
                setIsFinished(false); setIsPaying(false); setViewingCourse(null); navigateTo('my-courses');
              }} />
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        /* --- ANIMATIONS --- */
        @keyframes fadeDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes cardPop { from { opacity: 0; transform: scale(0.9) translateY(30px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        @keyframes modalPop { from { opacity: 0; transform: scale(0.95) translateY(10px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        @keyframes blurIn { from { backdrop-filter: blur(0px); background: rgba(0, 29, 61, 0); } to { backdrop-filter: blur(10px); background: rgba(0, 29, 61, 0.85); } }

        .anim-fade-down { animation: fadeDown 0.8s ease out; }
        .anim-fade-in { animation: fadeIn 0.5s ease-in forwards; }
        .anim-card-pop { animation: cardPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; opacity: 0; }
        .anim-modal-pop { animation: modalPop 0.3s ease-out forwards; }
        .anim-overlay-blur { animation: blurIn 0.3s forwards; }
        .anim-press:active { transform: scale(0.95); }

        /* --- BASE STYLES --- */
        .courses-premium-page { background: #f4f7fa; min-height: 100vh; font-family: 'Inter', sans-serif; }
        .gl-header-section { padding: 60px 8% 30px; text-align: center; background: white; }
        .impact-badge { display: inline-block; background: #fdf2f2; color: #d90429; padding: 8px 20px; border-radius: 50px; font-weight: 900; font-size: 0.8rem; letter-spacing: 2px; text-transform: uppercase; }
        .cat-main-title { font-family: 'Montserrat', sans-serif; font-size: clamp(2rem, 5vw, 3rem); font-weight: 900; color: #001d3d; text-transform: uppercase; margin: 15px 0; }
        .cat-main-title span { color: #d90429; }
        .impact-subtitle { color: #666; font-size: 1.1rem; max-width: 700px; margin: 0 auto; }

        .gl-controls-wrapper { 
          position: sticky; top: 0; z-index: 100; 
          background: rgba(255, 255, 255, 0.95); 
          backdrop-filter: blur(10px); 
          padding: 20px 8%; 
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
          display: flex; flex-direction: column; gap: 15px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
        }

        .gl-search-container { display: flex; gap: 10px; }
        .gl-search-input { 
          flex: 1; display: flex; align-items: center; gap: 12px; 
          background: #f8f9fa; padding: 12px 20px; border-radius: 15px;
          border: 1px solid #eee; transition: 0.3s;
        }
        .gl-search-input:focus-within { border-color: #d90429; background: white; }
        .gl-search-input input { border: none; background: none; outline: none; width: 100%; font-size: 1rem; color: #001d3d; }
        
        /* --- DROPDOWN STYLES --- */
        .gl-filter-relative { position: relative; }
        .gl-filter-trigger { 
          background: #001d3d; color: white; border: none; height: 100%; padding: 0 25px; 
          border-radius: 15px; display: flex; align-items: center; gap: 8px; 
          font-weight: 700; cursor: pointer; transition: 0.3s;
        }
        .gl-filter-trigger:hover { background: #d90429; }

        .gl-sort-dropdown {
          position: absolute; top: calc(100% + 10px); right: 0;
          background: white; width: 220px; border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
          padding: 10px; display: flex; flex-direction: column; gap: 5px;
          z-index: 110; border: 1px solid #eee;
        }
        .gl-sort-dropdown button {
          padding: 12px 15px; border: none; background: none;
          text-align: left; font-weight: 600; color: #001d3d;
          border-radius: 10px; cursor: pointer; transition: 0.2s;
        }
        .gl-sort-dropdown button:hover { background: #fdf2f2; color: #d90429; }

        /* --- TABS & GRID --- */
        .gl-tabs-pill-container { display: flex; gap: 10px; overflow-x: auto; padding: 5px 0; }
        .gl-pill-btn { 
          padding: 8px 20px; border-radius: 50px; border: 1.5px solid #001d3d; 
          background: transparent; color: #001d3d; font-weight: 700; 
          font-size: 0.85rem; cursor: pointer; transition: 0.3s; white-space: nowrap;
        }
        .gl-pill-btn.active { 
          background: #d90429; border-color: #d90429; color: white; 
          transform: scale(1.05); box-shadow: 0 5px 15px rgba(217, 4, 41, 0.3);
        }

        .gl-course-grid { 
          display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); 
          gap: 30px; padding: 40px 8%; 
        }

        .modern-course-card-v2 { 
          background: white; border-radius: 20px; overflow: hidden; 
          transition: 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); 
          border: 1px solid rgba(0,0,0,0.05);
          display: flex; flex-direction: column;
        }
        .modern-course-card-v2:hover { 
          transform: translateY(-12px); border-color: #d90429; 
          box-shadow: 0 20px 40px rgba(0,29,61,0.15); 
        }

        .gl-card-image-box { height: 200px; position: relative; overflow: hidden; }
        .gl-card-image-box img { width: 100%; height: 100%; object-fit: cover; transition: 0.6s; }
        .modern-course-card-v2:hover .gl-card-image-box img { transform: scale(1.1); }
        
        .gl-card-badge { position: absolute; top: 15px; left: 15px; background: #d90429; color: white; padding: 5px 12px; border-radius: 8px; font-size: 0.7rem; font-weight: 900; }
        .gl-card-price { position: absolute; bottom: 15px; right: 15px; background: #001d3d; color: white; padding: 6px 12px; border-radius: 10px; font-weight: 800; font-size: 0.9rem; }

        .gl-card-content { padding: 25px; flex: 1; display: flex; flex-direction: column; }
        .gl-card-content h3 { font-family: 'Montserrat', sans-serif; font-size: 1.25rem; font-weight: 800; color: #001d3d; margin-bottom: 12px; line-height: 1.3; }
        .gl-card-content p { font-size: 0.9rem; color: #666; line-height: 1.5; margin-bottom: 20px; border-left: 3px solid #d90429; padding-left: 15px; }

        .gl-card-actions { margin-top: auto; display: grid; grid-template-columns: 1fr 2fr; gap: 10px; }
        .gl-btn-secondary { background: #f0f2f5; border: none; padding: 12px; border-radius: 12px; font-weight: 700; color: #001d3d; cursor: pointer; transition: 0.2s; }
        .gl-btn-primary-action { background: #001d3d; color: white; border: none; padding: 12px; border-radius: 12px; font-weight: 800; text-transform: uppercase; cursor: pointer; transition: 0.3s; }
        .gl-btn-primary-action:hover { background: #d90429; box-shadow: 0 5px 15px rgba(217, 4, 41, 0.4); }

        .no-results { grid-column: 1 / -1; text-align: center; padding: 100px 0; color: #666; }
        .premium-modal-overlay { position: fixed; inset: 0; z-index: 1000; display: flex; justify-content: center; align-items: center; padding: 20px; }
        .premium-modal-content { background: white; width: 100%; max-width: 900px; max-height: 90vh; border-radius: 30px; overflow-y: auto; box-shadow: 0 25px 50px rgba(0,0,0,0.3); }

        @media (max-width: 768px) {
          .gl-controls-wrapper { padding: 15px 5%; }
          .gl-course-grid { grid-template-columns: 1fr; padding: 20px 5%; }
          .gl-filter-trigger span { display: none; }
          .gl-filter-trigger { padding: 0 15px; }
        }
      `}</style>
    </div>
  );
}

export default Courses;