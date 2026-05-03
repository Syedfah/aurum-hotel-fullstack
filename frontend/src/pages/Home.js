import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import './Home.css';

function Home() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    API.get('/rooms/').then(res => setRooms(res.data.slice(0, 3)));
  }, []);

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <p className="hero-tag">✦ Trusted Luxury Since 2004</p>
          <h1>Welcome to <span>Aurum Grand</span><br/>Hotel & Suites</h1>
          <p>Where opulence meets tranquility. Experience world-class hospitality.</p>
          <div className="hero-btns">
            <Link to="/rooms" className="btn-primary">Explore Rooms</Link>
            <Link to="/contact" className="btn-hero-outline">Contact Us</Link>
          </div>
          <div className="hero-stats">
            <div className="stat"><h3>12K+</h3><p>Happy Guests</p></div>
            <div className="stat-line"></div>
            <div className="stat"><h3>48</h3><p>Luxury Rooms</p></div>
            <div className="stat-line"></div>
            <div className="stat"><h3>5★</h3><p>Rated Hotel</p></div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services-bar">
        {['24/7 Concierge','Fine Dining','Spa & Wellness',
          'Airport Transfer','Conference Rooms','Swimming Pool'
        ].map(s => (
          <div key={s} className="service-chip">✦ {s}</div>
        ))}
      </section>

      {/* Featured Rooms */}
      <section className="featured-rooms">
        <div className="container">
          <h2 className="section-title">Our <span>Featured Rooms</span></h2>
          <p className="section-subtitle">
            Handpicked suites for an unforgettable stay
          </p>
          <div className="rooms-grid">
            {rooms.length === 0 ? (
              <p className="loading">Loading rooms...</p>
            ) : (
              rooms.map(room => (
                <div key={room.id} className="room-card">
                  <div className="room-img">
                    <img
                      src={room.image_url ||
                        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500'}
                      alt={room.name}
                    />
                    <div className="room-price">${room.price}/night</div>
                  </div>
                  <div className="room-body">
                    <h3>{room.name}</h3>
                    <p>{room.description?.substring(0, 80)}...</p>
                    <div className="room-amenities">
                      {room.amenities_list?.slice(0,3).map(a => (
                        <span key={a}>✓ {a}</span>
                      ))}
                    </div>
                    <Link to={`/rooms/${room.id}`} className="btn-primary">
                      View Room
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
          <div style={{textAlign:'center', marginTop:'2rem'}}>
            <Link to="/rooms" className="btn-outline">View All Rooms</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us">
        <div className="container">
          <h2 className="section-title">Why Choose <span>Aurum Grand</span></h2>
          <p className="section-subtitle">We go beyond hospitality</p>
          <div className="why-grid">
            {[
              {icon:'🏆', title:'Award Winning', desc:'Voted best luxury hotel 5 years in a row'},
              {icon:'🍽️', title:'World Class Dining', desc:'Award-winning restaurant with global cuisine'},
              {icon:'💆', title:'Luxury Spa', desc:'Rejuvenate with our signature treatments'},
              {icon:'🔒', title:'Safe & Secure', desc:'24/7 security for your complete peace of mind'},
            ].map(item => (
              <div key={item.title} className="why-card">
                <div className="why-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready for an Unforgettable Stay?</h2>
          <p>Book your room today and experience luxury like never before.</p>
          <Link to="/rooms" className="btn-primary">Book Now</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h3>✦ Aurum<span>Grand</span></h3>
              <p>Where every moment is a memory worth keeping.</p>
            </div>
            <div>
              <h4>Quick Links</h4>
              <Link to="/">Home</Link>
              <Link to="/rooms">Rooms</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div>
              <h4>Contact</h4>
              <p>12 Golden Avenue, Chennai</p>
              <p>+91 98765 43210</p>
              <p>info@aurumgrand.com</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Aurum Grand Hotel. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;