import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import './Rooms.css';

function Rooms() {
  const [rooms,  setRooms]  = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/rooms/').then(res => {
      setRooms(res.data);
      setLoading(false);
    });
  }, []);

  const filtered = filter
    ? rooms.filter(r => r.room_type === filter)
    : rooms;

  return (
    <div className="rooms-page">
      <div className="page-header">
        <h1>Our Rooms & Suites</h1>
        <p>Choose from our collection of luxury accommodations</p>
      </div>
      <div className="container" style={{padding:'40px 20px'}}>
        <div className="filter-bar">
          {['','deluxe','executive','presidential',
            'garden','family','penthouse'].map(t => (
            <button
              key={t}
              className={`filter-btn ${filter === t ? 'active' : ''}`}
              onClick={() => setFilter(t)}
            >
              {t === '' ? 'All Rooms' : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        {loading ? (
          <p className="loading">Loading rooms...</p>
        ) : (
          <div className="rooms-list">
            {filtered.map(room => (
              <div key={room.id} className="room-list-card">
                <div className="room-list-img">
                  <img
                    src={room.image_url ||
                      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500'}
                    alt={room.name}
                  />
                </div>
                <div className="room-list-body">
                  <div className="room-list-header">
                    <div>
                      <h2>{room.name}</h2>
                      <span className="room-type-badge">
                        {room.room_type}
                      </span>
                    </div>
                    <div className="room-list-price">
                      <span>${room.price}</span>
                      <small>/night</small>
                    </div>
                  </div>
                  <p>{room.description?.substring(0, 120)}...</p>
                  <div className="room-list-amenities">
                    {room.amenities_list?.map(a => (
                      <span key={a}>✓ {a}</span>
                    ))}
                  </div>
                  <div className="room-list-footer">
                    <span>👥 Capacity: {room.capacity} guests</span>
                    <div style={{display:'flex', gap:'0.8rem'}}>
                      <Link to={`/rooms/${room.id}`}
                        className="btn-outline">
                        View Details
                      </Link>
                      <Link to={`/book/${room.id}`}
                        className="btn-primary">
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Rooms;