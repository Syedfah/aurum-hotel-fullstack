import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api/axios';
import './RoomDetail.css';

function RoomDetail() {
  const { id } = useParams();
  const [room,    setRoom]    = useState(null);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    API.get(`/rooms/${id}/`).then(res => setRoom(res.data));
    API.get(`/rooms/${id}/reviews/`).then(res => setReviews(res.data));
  }, [id]);

  if (!room) return <p className="loading">Loading...</p>;

  return (
    <div className="room-detail-page">
      <div className="room-detail-hero">
        <img
          src={room.image_url ||
            'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200'}
          alt={room.name}
        />
        <div className="room-detail-overlay">
          <h1>{room.name}</h1>
          <p className="detail-type">{room.room_type}</p>
          <p className="detail-price">${room.price} / night</p>
        </div>
      </div>
      <div className="container room-detail-body">
        <div className="detail-main">
          <h2>About This Room</h2>
          <p>{room.description}</p>
          <h3>Amenities</h3>
          <div className="detail-amenities">
            {room.amenities_list?.map(a => (
              <div key={a} className="amenity-chip">✓ {a}</div>
            ))}
          </div>
          <h3>Guest Reviews ({room.review_count})</h3>
          {reviews.length === 0 ? (
            <p style={{color:'#888'}}>No reviews yet.</p>
          ) : (
            reviews.map(r => (
              <div key={r.id} className="review-card">
                <div className="review-top">
                  <strong>{r.username}</strong>
                  <span className="stars">{'★'.repeat(r.rating)}</span>
                </div>
                <p>{r.comment}</p>
              </div>
            ))
          )}
        </div>
        <div className="detail-sidebar">
          <div className="sidebar-card">
            <h3>${room.price}<small>/night</small></h3>
            <p>⭐ {room.avg_rating} ({room.review_count} reviews)</p>
            <p>👥 Up to {room.capacity} guests</p>
            <Link to={`/book/${room.id}`} className="btn-primary"
              style={{display:'block', textAlign:'center', marginTop:'1rem'}}>
              Book This Room
            </Link>
            <Link to="/rooms" className="btn-outline"
              style={{display:'block', textAlign:'center', marginTop:'0.8rem'}}>
              View All Rooms
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoomDetail;