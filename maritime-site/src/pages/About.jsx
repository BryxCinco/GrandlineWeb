import React, { useState, useEffect } from 'react';
import GrandlineBanner from '../assets/images/GrandlineBanner.png'; 
import GMDSSImg1 from '../assets/images/GMDSS.jpg';  
import GMDSSImg2 from '../assets/images/GMDSS2.jpg'; 
import MEFAImg from '../assets/images/Life2.jpg';      
import CMTImg from '../assets/images/Life3.jpg';          
import HAZMATImg from '../assets/images/Life1.jpg'; 

function About() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const heroSlides = [
    { img: GrandlineBanner, title: "Your Journey Starts Here", sub: "Grandline Maritime Training and Development Center Inc." },
    { img: GMDSSImg2, title: "Excellence in Technology", sub: "Equipped with state-of-the-art GMDSS simulators." }
  ];

  const galleryImages = [GMDSSImg1, MEFAImg, HAZMATImg, CMTImg];

  const timeline = [
    { year: "2010", title: "The Beginning", desc: "Grandline was established to provide elite GMDSS training." },
    { year: "2015", title: "Expansion", desc: "Added Medical and Safety courses to our MARINA accredited catalog." },
    { year: "2020", title: "Digital Era", desc: "Integrated high-fidelity bridge simulators for realistic training." },
    { year: "Today", title: "Global Standard", desc: "Recognized as a leading maritime center in the Philippines." }
  ];

  // SCROLL ANIMATION LOGIC
  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    // Timers
    const heroTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    }, 5000);
    
    const galleryTimer = setInterval(() => {
      setGalleryIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
    }, 3500);

    return () => {
      observer.disconnect();
      clearInterval(heroTimer);
      clearInterval(galleryTimer);
    };
  }, []);

  // SVG ICONS
  const IconTarget = () => <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>;
  const IconEye = () => <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
  const IconTrend = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ef233c" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>;
  const IconUsers = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ef233c" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
  const IconShield = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ef233c" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
  const IconGlobe = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ef233c" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>;
  const IconAnchor = () => <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5V3m0 18a7 7 0 0 1-7-7m7 7a7 7 0 0 0 7-7M5 14H3m18 0h-2M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg>;

  return (
    <div className="about-page-content" style={{ background: '#f8fafd', color: '#001d3d', overflowX: 'hidden' }}>
      
      <style>{`
        .reveal-on-scroll { opacity: 0; transition: all 1s ease-out; }
        .fade-up { transform: translateY(50px); }
        .fade-left { transform: translateX(-80px); }
        .fade-right { transform: translateX(80px); }
        .reveal-active { opacity: 1 !important; transform: translate(0, 0) !important; }
        
        .value-card:hover { transform: translateY(-10px); background: #001d3d !important; color: white !important; transition: 0.4s; }
        .team-card:hover { transform: scale(1.05); transition: 0.4s; }
        .map-container:hover iframe { filter: grayscale(0%); transition: 0.5s; }
      `}</style>

      {/* 1. HERO SECTION */}
      <header className="hero" style={{ height: '80vh', position: 'relative', overflow: 'hidden' }}>
        {heroSlides.map((slide, index) => (
          <div key={index} style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            backgroundImage: `url(${slide.img})`, backgroundSize: 'cover', backgroundPosition: 'center',
            opacity: index === currentSlide ? 1 : 0, transition: 'opacity 1.5s ease-in-out',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, rgba(0,29,61,0.7), rgba(0,8,20,0.8))' }}></div>
            <div style={{ textAlign: 'center', zIndex: 2 }}>
              <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 900, color: 'white', margin: '20px 0' }}>{slide.title}</h1>
              <p style={{ fontSize: '1.3rem', color: 'rgba(255,255,255,0.9)' }}>{slide.sub}</p>
            </div>
          </div>
        ))}
      </header>

      {/* 2. BACKGROUND & STATS */}
      <section style={{ padding: '80px 5%', marginTop: '-60px', position: 'relative', zIndex: 10 }}>
        <div className="reveal-on-scroll fade-up" style={{ background: 'white', padding: '50px', borderRadius: '40px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '50px', alignItems: 'center' }}>
            <div className="reveal-on-scroll fade-left">
              <h2 style={{ fontSize: '2.5rem', fontWeight: 900 }}>Our Background</h2>
              <div style={{ width: '50px', height: '5px', background: '#ef233c', margin: '15px 0' }}></div>
              <p style={{ lineHeight: '1.8', color: '#4a5568' }}>Tinatampok ang Grandline Maritime bilang lider sa makabagong pagsasanay sa dagat gamit ang pinakabagong simulators.</p>
            </div>
            <div className="reveal-on-scroll fade-right" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {[{l: "Years", v: "14+"}, {l: "Students", v: "5,000+"}, {l: "Accredited", v: "MARINA"}, {l: "Quality", v: "ISO"}].map((s, i) => (
                <div key={i} style={{ background: '#f8fafd', padding: '20px', borderRadius: '20px', textAlign: 'center', borderBottom: '4px solid #ef233c' }}>
                  <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{s.v}</h3>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#777' }}>{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION */}
      <section style={{ padding: '60px 5%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          <div className="reveal-on-scroll fade-up" style={{ background: '#001d3d', color: 'white', padding: '50px', borderRadius: '30px' }}>
            <IconTarget />
            <h2 style={{ fontSize: '2rem', margin: '20px 0' }}>Our Mission</h2>
            <p>To provide aspiring maritime professionals with comprehensive, high-quality, and accessible training.</p>
          </div>
          <div className="reveal-on-scroll fade-up" style={{ background: 'white', color: '#001d3d', padding: '50px', borderRadius: '30px', border: '1px solid #eee' }}>
            <IconEye />
            <h2 style={{ fontSize: '2rem', margin: '20px 0' }}>Our Vision</h2>
            <p>To become a globally recognized maritime training center that shapes the next generation of seafarers.</p>
          </div>
        </div>
      </section>

      {/* 4. VALUES */}
      <section style={{ background: '#000814', padding: '100px 5%', color: 'white' }}>
        <h2 style={{ textAlign: 'center', fontSize: '3rem', marginBottom: '60px' }} className="reveal-on-scroll fade-up">Core Values</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '25px' }}>
          {[
            { t: "Improvement", i: <IconTrend />, d: "Continuous growth in training methods." },
            { t: "Inclusivity", i: <IconUsers />, d: "Open for all aspiring mariners." },
            { t: "Standards", i: <IconShield />, d: "Highest quality of safety and education." },
            { t: "Collaboration", i: <IconGlobe />, d: "Connecting experts and students." }
          ].map((v, i) => (
            <div key={i} className="value-card reveal-on-scroll fade-up" style={{ background: 'rgba(255,255,255,0.05)', padding: '40px 20px', borderRadius: '24px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>{v.i}</div>
              <h3 style={{ color: '#ef233c' }}>{v.t}</h3>
              <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. LEGACY */}
      <section style={{ padding: '100px 5%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '60px', alignItems: 'center' }}>
          <div className="reveal-on-scroll fade-left" style={{ height: '450px', borderRadius: '30px', overflow: 'hidden', position: 'relative' }}>
            {galleryImages.map((img, idx) => (
              <img key={idx} src={img} alt="Legacy" style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: idx === galleryIndex ? 1 : 0, transition: 'opacity 1s' }} />
            ))}
          </div>
          <div className="reveal-on-scroll fade-right">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '30px' }}>Our Legacy</h2>
            {timeline.map((t, i) => (
              <div key={i} style={{ marginBottom: '25px', borderLeft: '3px solid #ef233c', paddingLeft: '20px' }}>
                <span style={{ color: '#ef233c', fontWeight: 900 }}>{t.year}</span>
                <h4 style={{ margin: '5px 0' }}>{t.title}</h4>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LEADERSHIP */}
      <section style={{ padding: '100px 5%', background: '#fff' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '60px' }} className="reveal-on-scroll fade-up">Meet the Leadership</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
          {['Capt. John Doe', 'Engr. Jane Smith', 'Maria Santos'].map((name, i) => (
            <div key={i} className="team-card reveal-on-scroll fade-up" style={{ background: '#f8fafd', padding: '50px 30px', borderRadius: '30px', textAlign: 'center' }}>
              <div style={{ width: '100px', height: '100px', background: 'white', borderRadius: '50%', margin: '0 auto 25px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#003566', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}>
                <IconAnchor />
              </div>
              <h3>{name}</h3>
              <p style={{ color: '#ef233c', fontWeight: 700 }}>DIRECTOR</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. LOCATION MAP SECTION */}
      <section className="reveal-on-scroll fade-up" style={{ padding: '80px 5%', background: '#000814' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '15px' }}>Find Us</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)' }}>Located at the center of the Manila Maritime District</p>
        </div>
        
        <div className="map-container" style={{ 
          maxWidth: '1100px', 
          margin: '0 auto', 
          background: 'rgba(255,255,255,0.05)', 
          borderRadius: '40px', 
          overflow: 'hidden', 
          display: 'flex', 
          flexWrap: 'wrap',
          border: '1px solid rgba(255,255,255,0.1)' 
        }}>
          {/* MAP */}
          <div style={{ flex: '1.5', minWidth: '350px', height: '450px' }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.341380962031!2d120.97960307584557!3d14.582496977416307!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397ca23769188f1%3A0x67a3f4e9a03b5526!2sTM%20Kalaw%20Center!5e0!3m2!1sen!2sph!4v1710000000000" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(90%)' }} 
              allowFullScreen="" 
              loading="lazy"
              title="Grandline Location"
            ></iframe>
          </div>

          {/* DETAILS */}
          <div style={{ flex: '1', padding: '60px 40px', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ marginBottom: '30px' }}>
              <h4 style={{ color: '#ef233c', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '10px' }}>Address</h4>
              <p style={{ opacity: 0.8, lineHeight: '1.6' }}>
                Unit 307-310, 3rd Floor TM Kalaw Center Bldg.<br/>
                667 TM Kalaw St., Ermita, Manila<br/>
                1000 Philippines
              </p>
            </div>
            
            <div style={{ marginBottom: '30px' }}>
              <h4 style={{ color: '#ef233c', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '10px' }}>Training Hours</h4>
              <p style={{ opacity: 0.8 }}>Mon - Fri: 8:00 AM - 5:00 PM</p>
              <p style={{ opacity: 0.8 }}>Sat: 9:00 AM - 12:00 PM</p>
            </div>

            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noreferrer"
              style={{ 
                background: '#ef233c', 
                color: 'white', 
                padding: '15px 30px', 
                borderRadius: '12px', 
                textDecoration: 'none', 
                textAlign: 'center',
                fontWeight: 700,
                boxShadow: '0 10px 20px rgba(239, 35, 60, 0.3)'
              }}
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;