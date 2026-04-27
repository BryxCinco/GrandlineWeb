import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Navigating the Global Horizon</h1>
          <p>Reliable maritime logistics and fleet management for the modern world.</p>
          <button className="cta-button">Explore Our Fleet</button>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <h2>Our Core Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <h3>Cargo Shipping</h3>
            <p>International freight solutions with real-time tracking.</p>
          </div>
          <div className="service-card">
            <h3>Port Logistics</h3>
            <p>Efficient handling and storage at major global hubs.</p>
          </div>
          <div className="service-card">
            <h3>Marine Engineering</h3>
            <p>Expert maintenance and technical support for your vessels.</p>
          </div>
        </div>
      </section>

      {/* Fleet Stats */}
      <section className="stats-bar">
        <div className="stat"><strong>250+</strong> Vessels</div>
        <div className="stat"><strong>40</strong> Ports</div>
        <div className="stat"><strong>15M</strong> Tons Yearly</div>
      </section>
    </div>
  );
};

export default Home;