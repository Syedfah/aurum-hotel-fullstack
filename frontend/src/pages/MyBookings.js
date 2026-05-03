import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import './MyBookings.css';

function MyBookings({ user }) {
  const [bookings, setBookings] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [stats,    setStats]    = useState({});

  useEffect(() => {
    API.get('/bookings/').then(res => {
      setBookings(res.data);
      setLoading(false);
    });
    API.get('/dashboard/').then(res => setStats(res.data));
  }, []);

  const cancelBooking = async id => {
    if (!window.confirm('Cancel this booking?')) return;
    await API.delete(`/bookings/${id}/`);
    setBookings(bookings.map(b =>
      b.id === id ? { ...b, status: 'cancelled' } : b
    ));
  };

  const statusColor = {
    pending:   '#ffc107',
    confirmed: '#28a745',
    cancelled: '#dc3545',
    completed: '#6c757d',
  };

  return (
    <div className="mybookings-page">
      <div className="page-header">
        <h1>My Bookings</h1>
        <p>Welcome back, {user?.first_name || user?.username}</p>
      </div>
      <div className="container" style={{padding:'40px 20px'}}>
        {/* Stats */}
        <div className="stats-grid">
          {[
            {label:'Total Bookings',    value: stats.total_bookings     || 0},
            {label:'Confirmed',         value: stats.confirmed_bookings || 0},
            {label:'Pending',           value: stats.pending_bookings   || 0},
            {label:'Cancelled',         value: stats.cancelled_bookings || 0},
          ].map(s => (
            <div key={s.label} className="stat-card">
              <h2>{s.value}</h2>
              <p>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Bookings List */}
        <h2 className="bookings-title">Booking History</h2>
        {loading ? (
          <p className="loading">Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <div className="empty-bookings">
            <p>You have no bookings yet.</p>
            <a href="/rooms" className="btn-primary">Explore Rooms</a>
          </div>
        ) : (
          bookings.map(b => (
            <div key={b.id} className="booking-card">
              <div className="booking-img">
                <img
                  src={b.room_image ||
                    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=300'}
                  alt={b.room_name}
                />
              </div>
              <div className="booking-info">
                <div className="booking-top">
                  <h3>{b.room_name}</h3>
                  <span
                    className="status-badge"
                    style={{background: statusColor[b.status]}}
                  >
                    {b.status}
                  </span>
                </div>
                <div className="booking-dates">
                  <span>Check-in: <strong>{b.check_in}</strong></span>
                  <span>Check-out: <strong>{b.check_out}</strong></span>
                  <span>Nights: <strong>{b.nights}</strong></span>
                </div>
                <div className="booking-footer">
                  <span className="booking-total">
                    Total: <strong>${b.total_price}</strong>
                  </span>
                  {b.status === 'pending' && (
                    <button
                      className="btn-cancel"
                      onClick={() => cancelBooking(b.id)}
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyBookings;