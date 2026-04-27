import React, { useState, useEffect } from 'react';
// IMPORT NATIN YUNG VIEWBATCH DITO
import ViewBatch from './ViewBatch'; 

// --- ASSETS ---
import GMDSSImg1 from '../../assets/images/GMDSS.jpg';  
import MEFAImg from '../../assets/images/MEFA.jpg';      
import SDSDImg from '../../assets/images/SDSD.jpg';      
import CMTImg from '../../assets/images/CMT.jpg';         
import HAZMATImg from '../../assets/images/HAZMAT.jpg'; 

const AdminCourseEditor = ({ isSidebarExpanded = false }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const [view, setView] = useState('list'); 
  const [activeTab, setActiveTab] = useState('details');
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("ALL");
  const [showArchived, setShowArchived] = useState(false);
  const [expandedModule, setExpandedModule] = useState(null);
  
  // ETO YUNG STATE PARA SA SELECTED BATCH (Gaya ng selectedUser sa User Management)
  const [selectedBatchId, setSelectedBatchId] = useState(null);

  const COLORS = {
    primary: '#d90429',
    primaryGlow: '#ef233c',
    navy: '#001d3d',
    navyLight: '#003566',
    white: '#ffffff',
    lightBg: '#f4f7fa',
    navyGrad: 'linear-gradient(135deg, #001d3d 0%, #003566 100%)',
    success: '#059669',
    warning: '#f59e0b',
    neutral: '#64748b'
  };

  const SIDEBAR_EXPANDED_WIDTH = '280px';
  const SIDEBAR_COLLAPSED_WIDTH = '95px';
  const currentMargin = isMobile ? '0px' : (isSidebarExpanded ? SIDEBAR_EXPANDED_WIDTH : SIDEBAR_COLLAPSED_WIDTH);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // --- NAVIGATION HANDLER (MODIFIED: State instead of HREF) ---
  const handleViewBatch = (batchId) => {
    setSelectedBatchId(batchId); 
  };

  // --- MOCK DATA ---
  const [courses] = useState([
    { id: 1, title: "GMDSS Restricted Operator", price: "5,500", duration: "5 Days", img: GMDSSImg1, category: "Technical", type: "STCW", status: "Active" },
    { id: 2, title: "Medical Emergency First Aid", price: "3,200", duration: "3 Days", img: MEFAImg, category: "Medical", type: "STCW", status: "Active" },
    { id: 3, title: "Security Duties (SDSD)", price: "2,500", duration: "1 Day", img: SDSDImg, category: "Security", type: "STCW", status: "Active" },
    { id: 4, title: "HAZMAT Handling", price: "4,800", duration: "4 Days", img: HAZMATImg, category: "Safety", type: "IN-HOUSE", status: "Active" },
    { id: 5, title: "Crowd Management Training", price: "3,000", duration: "2 Days", img: CMTImg, category: "Safety", type: "IN-HOUSE", status: "Archived" },
  ]);

  const curriculumData = [
    { id: 1, title: "General Principles", files: ["Course_Outline.pdf", "Introduction_Video.mp4"] },
    { id: 2, title: "Practical Training", files: ["Simulator_Guide.pdf", "Handout_A.docx"] },
    { id: 3, title: "Final Assessment", files: ["Exam_Key.pdf"] },
  ];

  const [batches] = useState([
    { id: 101, courseId: 1, name: "Batch Alpha", instructor: "Capt. Rodrigo Dela Cruz", date: "2026-05-15", time: "08:00 - 17:00", slots: 25, status: 'active' },
    { id: 102, courseId: 1, name: "Batch Bravo", instructor: "Chief Engr. Santos", date: "2026-06-01", time: "09:00 - 16:00", slots: 18, status: 'active' },
    { id: 201, courseId: 1, name: "Batch Omega-25", instructor: "Capt. Dela Cruz", date: "2025-12-10", time: "08:00 - 17:00", slots: 30, status: 'completed' },
    { id: 202, courseId: 1, name: "Batch Zeta-25", instructor: "Instr. Hernandez", date: "2025-11-05", time: "08:00 - 17:00", slots: 30, status: 'completed' },
    { id: 203, courseId: 1, name: "Batch Sigma-25", instructor: "Chief Engr. Santos", date: "2025-10-20", time: "08:00 - 17:00", slots: 28, status: 'completed' },
    { id: 204, courseId: 1, name: "Batch Delta-25", instructor: "Capt. Soriano", date: "2025-09-12", time: "08:00 - 17:00", slots: 30, status: 'completed' },
    { id: 205, courseId: 1, name: "Batch Gamma-25", instructor: "Instr. Bautista", date: "2025-08-01", time: "08:00 - 17:00", slots: 25, status: 'completed' },
  ]);

  const [selectedCourse, setSelectedCourse] = useState(courses[0]);

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "ALL" || course.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const activeBatches = batches.filter(b => b.courseId === selectedCourse.id && b.status === 'active');
  const archivedBatches = batches.filter(b => b.courseId === selectedCourse.id && b.status === 'completed');

  const Icons = {
    Edit: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    Back: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>,
    Save: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>,
    Plus: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    Search: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    Archive: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>,
    Users: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>,
    File: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>,
    ChevronDown: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>,
    Eye: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    Trash: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
  };

  const Badge = ({ children, color }) => (
    <span style={{
        padding: '4px 10px',
        borderRadius: '6px',
        fontSize: '0.65rem',
        fontWeight: 900,
        textTransform: 'uppercase',
        background: `${color}15`,
        color: color,
        border: `1px solid ${color}30`
    }}>
        {children}
    </span>
  );

  // --- NAVIGATION LOGIC (GAYA NG SA ADMIN USER MANAGEMENT) ---
  if (selectedBatchId) {
    return (
      <div style={{ marginLeft: currentMargin, transition: 'all 0.5s ease' }}>
        <ViewBatch 
          batchId={selectedBatchId} 
          onBack={() => setSelectedBatchId(null)} 
        />
      </div>
    );
  }

  return (
    <div style={{
      marginLeft: currentMargin,
      background: COLORS.lightBg,
      minHeight: '100vh',
      transition: 'all 0.4s cubic-bezier(0.2, 1, 0.3, 1)',
      display: 'flex',
      flexDirection: 'column',
      maxWidth: `calc(100vw - ${currentMargin})`,
      boxSizing: 'border-box',
      fontFamily: "'Montserrat', sans-serif"
    }}>
      
      {/* HEADER SECTION */}
      <div style={headerStyle(isMobile, COLORS)}>
        <div>
            <h1 style={{ fontSize: isMobile ? '1.5rem' : '2.2rem', fontWeight: 900, margin: 0, textTransform: 'uppercase', letterSpacing: '-1px' }}>
                {view === 'list' ? 'Course Inventory' : 'Course Editor'}
            </h1>
            <p style={{ fontSize: '0.9rem', opacity: 0.8, margin: '5px 0 0', fontWeight: 500 }}>
                {view === 'list' ? 'Manage curriculum and course offerings' : `Editing: ${selectedCourse.title}`}
            </p>
        </div>
        {view === 'list' ? (
            <button style={primaryBtn}><Icons.Plus /> {!isMobile && "New Course"}</button>
        ) : (
            <button style={headerBackBtn} onClick={() => { setView('list'); setShowArchived(false); }}><Icons.Back /> {!isMobile && "Exit Editor"}</button>
        )}
      </div>

      <main style={{ padding: isMobile ? '20px' : '40px 60px' }}>
        
        {/* VIEW 1: COURSE LIST */}
        {view === 'list' && (
            <div style={{ animation: 'fadeIn 0.5s ease' }}>
                <div style={searchFilterWrapper}>
                    <div style={{ position: 'relative', flex: 1, minWidth: isMobile ? '100%' : '300px' }}>
                        <div style={searchIconBox}><Icons.Search /></div>
                        <input 
                            type="text" 
                            placeholder="Find a course..." 
                            style={searchInput} 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    
                    <div style={filterToggleContainer}>
                        {["ALL", "STCW", "IN-HOUSE"].map((t) => (
                            <button 
                                key={t}
                                onClick={() => setFilterType(t)}
                                style={{
                                    ...filterBtn,
                                    background: filterType === t ? COLORS.primary : 'white',
                                    color: filterType === t ? 'white' : COLORS.navy,
                                }}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={courseGrid}>
                    {filteredCourses.map(course => (
                        <div key={course.id} style={courseCard} className="course-card-hover">
                            <div style={imageContainer}>
                                <img src={course.img} alt={course.title} style={cardImg} />
                                <div style={{...typeBadge, background: course.type === 'STCW' ? COLORS.navy : COLORS.primary }}>
                                    {course.type}
                                </div>
                            </div>
                            <div style={cardContent}>
                                <div style={{ marginBottom: '10px' }}>
                                    <Badge color={course.status === 'Active' ? COLORS.success : '#94a3b8'}>{course.status}</Badge>
                                </div>
                                <h3 style={cardTitle}>{course.title}</h3>
                                <div style={cardMeta}>
                                    <span style={{color: '#64748b', fontWeight: 600}}>⏱️ {course.duration}</span>
                                    <span style={{ fontWeight: 900, color: COLORS.primary }}>₱{course.price}</span>
                                </div>
                                <button 
                                    style={editActionBtn} 
                                    onClick={() => { setSelectedCourse(course); setView('edit'); setActiveTab('details'); }}
                                >
                                    <Icons.Edit /> Manage Course
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* VIEW 2: EDITOR */}
        {view === 'edit' && (
            <div style={{ animation: 'fadeIn 0.5s ease' }}>
                <div style={tabContainerStyle}>
                    {['details', 'curriculum', 'batches'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={{
                                ...tabItemStyle,
                                background: activeTab === tab ? COLORS.navy : 'transparent',
                                color: activeTab === tab ? '#fff' : '#64748b',
                            }}
                        >
                            {tab.toUpperCase()}
                        </button>
                    ))}
                </div>

                <div style={glassCardStyle}>
                    {activeTab === 'details' && (
                        <div>
                            <div style={gridForm}>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label style={labelStyle}>Course Title</label>
                                    <input type="text" defaultValue={selectedCourse.title} style={inputStyle} />
                                </div>
                                <div style={{ gridColumn: isMobile ? 'span 2' : 'span 1' }}>
                                    <label style={labelStyle}>Price (PHP)</label>
                                    <input type="text" defaultValue={selectedCourse.price} style={inputStyle} />
                                </div>
                                <div style={{ gridColumn: isMobile ? 'span 2' : 'span 1' }}>
                                    <label style={labelStyle}>Duration</label>
                                    <input type="text" defaultValue={selectedCourse.duration} style={inputStyle} />
                                </div>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label style={labelStyle}>Description</label>
                                    <textarea style={textAreaStyle} defaultValue={`Official training module for ${selectedCourse.title}.`} />
                                </div>
                            </div>
                            <div style={formFooter}>
                                <button style={cancelBtn} onClick={() => setView('list')}>Cancel</button>
                                <button style={saveBtn}><Icons.Save /> Update Course</button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'curriculum' && (
                         <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                             {curriculumData.map((mod, i) => (
                                 <div key={mod.id} style={{ ...moduleRow, flexDirection: 'column', alignItems: 'flex-start', gap: '0' }}>
                                     <div style={{ display: 'flex', alignItems: 'center', width: '100%', gap: '15px', padding: '15px' }}>
                                        <div style={moduleIndex}>{i+1}</div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '4px' }}>
                                                <span style={{ fontWeight: 800, color: COLORS.navy }}>{mod.title}</span>
                                            </div>
                                            <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{mod.files.length} attached assets</span>
                                        </div>
                                        <button 
                                            style={{ ...smallBtn, display: 'flex', alignItems: 'center', gap: '5px' }}
                                            onClick={() => setExpandedModule(expandedModule === mod.id ? null : mod.id)}
                                        >
                                            {expandedModule === mod.id ? 'Hide Files' : 'View Files'} <Icons.ChevronDown />
                                        </button>
                                     </div>

                                     {expandedModule === mod.id && (
                                         <div style={fileDropdownStyle}>
                                             {mod.files.map((file, idx) => (
                                                 <div key={idx} style={fileRowStyle}>
                                                     <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                         <Icons.File />
                                                         <span style={{ fontWeight: 600 }}>{file}</span>
                                                     </div>
                                                     <button style={{ background: 'none', border: 'none', color: COLORS.primary, fontWeight: 800, cursor: 'pointer', fontSize: '0.7rem' }}>Remove</button>
                                                 </div>
                                             ))}
                                             <button style={uploadBtnStyle}><Icons.Plus /> Upload New Asset</button>
                                         </div>
                                     )}
                                 </div>
                             ))}
                             <button style={addModuleBtn}><Icons.Plus /> Add New Module</button>
                         </div>
                    )}

                    {activeTab === 'batches' && (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                <h3 style={{ margin: 0, fontWeight: 900, color: COLORS.navy }}>
                                    {showArchived ? "Completed History" : "Active Schedules"}
                                </h3>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <button 
                                        onClick={() => setShowArchived(!showArchived)}
                                        style={{ ...smallBtn, background: showArchived ? COLORS.navy : '#fff', color: showArchived ? '#fff' : COLORS.navy, display: 'flex', alignItems: 'center', gap: '5px' }}
                                    >
                                        <Icons.Archive /> {showArchived ? "View Active" : "View Archives"}
                                    </button>
                                    {!showArchived && <button style={{ ...smallBtn, background: COLORS.primary, color: '#fff', border: 'none' }}><Icons.Plus /> Add Batch</button>}
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                {(showArchived ? archivedBatches : activeBatches).map((batch) => (
                                    <div key={batch.id} style={{ ...moduleRow, borderLeft: `6px solid ${showArchived ? '#94a3b8' : COLORS.primary}`, background: showArchived ? '#f8fafc' : '#fff' }}>
                                        <div style={{ flex: 1, padding: '15px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                                                <span style={{ fontWeight: 900, fontSize: '1rem', color: COLORS.navy }}>{batch.name}</span>
                                                <Badge color={showArchived ? '#64748b' : COLORS.success}>{batch.status}</Badge>
                                            </div>
                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px', fontSize: '0.8rem', color: '#64748b' }}>
                                                <span>👤 <b>Instructor:</b> {batch.instructor}</span>
                                                <span>📅 <b>Date:</b> {batch.date}</span>
                                                <span>⏰ <b>Time:</b> {batch.time}</span>
                                                <span style={{ color: batch.slots >= 30 ? COLORS.primary : COLORS.success, display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                    <Icons.Users /> <b>Slots:</b> {batch.slots}/30
                                                </span>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '8px', padding: '15px', alignItems: 'center' }}>
                                            {/* ETO YUNG LINK BUTTON PAPUNTANG VIEWBATCH */}
                                            <button 
                                                style={{ ...smallBtn, display: 'flex', alignItems: 'center', gap: '5px' }}
                                                onClick={() => handleViewBatch(batch.id)}
                                            >
                                                <Icons.Eye /> View
                                            </button>

                                            {!showArchived && (
                                                <>
                                                    <button style={{ ...smallBtn, display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                        <Icons.Edit /> Edit
                                                    </button>
                                                    <button style={{ ...smallBtn, color: COLORS.primary, border: `1px solid ${COLORS.primary}40`, display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                        <Icons.Trash /> Discard
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                ))}
                                { (showArchived ? archivedBatches : activeBatches).length === 0 && (
                                    <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8', fontWeight: 600 }}>No batches found in this category.</div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        )}
      </main>

      <style>{`
          @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
          .course-card-hover:hover { transform: translateY(-8px); border-color: #d90429 !important; box-shadow: 0 15px 45px rgba(0,0,0,0.08) !important; }
          button { transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
          button:active { transform: scale(0.95); }
      `}</style>
    </div>
  );
};

// --- STYLES ---
const headerStyle = (isMobile, COLORS) => ({
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: isMobile ? '30px 20px' : '40px 60px', background: COLORS.navyGrad, 
    color: 'white', borderRadius: isMobile ? '0' : '0 0 40px 40px',
    boxShadow: '0 15px 40px rgba(0, 29, 61, 0.2)'
});

const searchFilterWrapper = { display: 'flex', gap: '15px', marginBottom: '35px', alignItems: 'center', flexWrap: 'wrap' };
const filterToggleContainer = { display: 'flex', background: '#fff', padding: '6px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.04)', gap: '5px' };
const filterBtn = { padding: '10px 18px', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 800, fontSize: '0.75rem' };
const typeBadge = { position: 'absolute', top: '15px', right: '15px', color: 'white', padding: '5px 12px', borderRadius: '8px', fontSize: '0.65rem', fontWeight: 900 };
const primaryBtn = { background: '#d90429', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '14px', fontWeight: '800', cursor: 'pointer', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '10px', textTransform: 'uppercase' };
const headerBackBtn = { background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)', padding: '12px 24px', borderRadius: '14px', fontWeight: '800', cursor: 'pointer', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '10px' };
const searchIconBox = { position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', display: 'flex' };
const searchInput = { width: '100%', padding: '15px 20px 15px 50px', borderRadius: '15px', border: 'none', background: '#fff', outline: 'none', fontSize: '0.95rem', fontWeight: '600', color: '#001d3d', boxShadow: '0 5px 20px rgba(0,0,0,0.03)' };
const courseGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px' };
const courseCard = { background: '#fff', borderRadius: '24px', overflow: 'hidden', border: '2px solid transparent', boxShadow: '0 10px 30px rgba(0,0,0,0.02)', transition: '0.4s' };
const imageContainer = { height: '180px', position: 'relative' };
const cardImg = { width: '100%', height: '100%', objectFit: 'cover' };
const cardContent = { padding: '25px' };
const cardTitle = { fontSize: '1.1rem', fontWeight: 900, color: '#001d3d', margin: '0 0 15px 0', minHeight: '50px' };
const cardMeta = { display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '0.9rem' };
const editActionBtn = { width: '100%', padding: '12px', borderRadius: '12px', border: 'none', background: '#001d3d', color: '#fff', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' };
const tabContainerStyle = { display: 'flex', gap: '8px', marginBottom: '25px', background: '#fff', padding: '8px', borderRadius: '18px', width: 'fit-content' };
const tabItemStyle = { padding: '10px 20px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontWeight: 800, fontSize: '0.75rem' };
const glassCardStyle = { background: '#fff', padding: '40px', borderRadius: '30px', boxShadow: '0 20px 60px rgba(0,0,0,0.03)' };
const gridForm = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' };
const labelStyle = { display: 'block', fontSize: '0.7rem', fontWeight: 900, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '8px' };
const inputStyle = { width: '100%', padding: '14px', borderRadius: '12px', border: '2px solid #f1f5f9', background: '#f8fafc', outline: 'none', fontWeight: 600 };
const textAreaStyle = { ...inputStyle, height: '100px', resize: 'none' };
const formFooter = { marginTop: '30px', display: 'flex', justifyContent: 'flex-end', gap: '10px' };
const saveBtn = { background: '#d90429', color: '#fff', border: 'none', padding: '14px 25px', borderRadius: '12px', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' };
const cancelBtn = { background: '#f1f5f9', color: '#64748b', border: 'none', padding: '14px 25px', borderRadius: '12px', fontWeight: '800', cursor: 'pointer' };
const moduleRow = { display: 'flex', background: '#f8fafc', borderRadius: '20px', border: '1px solid #f1f5f9', overflow: 'hidden' };
const moduleIndex = { width: '40px', height: '40px', background: '#001d3d', color: '#fff', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.1rem' };
const smallBtn = { background: '#fff', border: '1px solid #e2e8f0', padding: '8px 16px', borderRadius: '10px', fontWeight: 800, fontSize: '0.7rem', cursor: 'pointer', color: '#001d3d' };
const addModuleBtn = { background: 'transparent', border: '2px dashed #cbd5e1', padding: '15px', borderRadius: '15px', color: '#64748b', fontWeight: 800, cursor: 'pointer', width: '100%', marginTop: '10px' };

const fileDropdownStyle = { width: '100%', background: '#fff', borderTop: '1px solid #f1f5f9', padding: '15px 20px' };
const fileRowStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f8fafc', fontSize: '0.8rem', color: '#001d3d' };
const uploadBtnStyle = { width: '100%', padding: '10px', marginTop: '10px', borderRadius: '10px', border: '1px dashed #d90429', background: '#fff', color: '#d90429', fontWeight: 800, cursor: 'pointer', fontSize: '0.7rem' };

export default AdminCourseEditor;