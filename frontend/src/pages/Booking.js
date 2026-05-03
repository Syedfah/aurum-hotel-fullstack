import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import './Booking.css';

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room,    setRoom]    = useState(null);
  const [success, setSuccess] = useState('');
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    check_in: '', check_out: '',
    adults: 1, children: 0, special_req: ''
  });

  useEffect(() => {
    API.get(`/rooms/${id}/`).then(res => setRoom(res.data));
  }, [id]);

  const nights = form.check_in && form.check_out
    ? Math.max(0, Math.round(
        (new Date(form.check_out) - new Date(form.check_in))
        / (1000*60*60*24)
      ))
    : 0;

  const total = room ? (nights * room.price).toFixed(2) : 0;

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await API.post('/bookings/', { ...form, room: id });
      setSuccess(
        `Booking confirmed! ${nights} nights for $${total}. ` +
        `Check-in: ${form.check_in}`
      );
    } catch (err) {
      setError(
        err.response?.data?.non_field_errors?.[0] ||
        'Booking failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (!room) return <p className="loading">Loading room details...</p>;

  return (
    <div className="booking-page">
      <div className="page-header">
        <h1>Book Your Stay</h1>
        <p>Complete your reservation for {room.name}</p>
      </div>
      <div className="container booking-container">
        {/* Room Summary */}
        <div className="booking-summary">
          <img
            src={room.image_url ||
              'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500'}
            alt={room.name}
          />
          <div className="summary-details">
            <h2>{room.name}</h2>
            <p className="summary-type">{room.room_type}</p>
            <p className="summary-price">${room.price} / night</p>
            <p>{room.description}</p>
            <div className="summary-amenities">
              {room.amenities_list?.map(a => (
                <span key={a}>✓ {a}</span>
              ))}
            </div>
            {nights > 0 && (
              <div className="price-calc">
                <div>
                  <span>{nights} nights × ${room.price}</span>
                  <strong>${total}</strong>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Booking Form */}
        <div className="booking-form-box">
          <h2>Reservation Details</h2>
          {success ? (
            <div className="booking-success">
              <div className="success-icon">✓</div>
              <h3>Booking Confirmed!</h3>
              <p>{success}</p>
              <button
                className="btn-primary"
                onClick={() => navigate('/my-bookings')}
              >
                View My Bookings
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {error && <div className="alert-error">{error}</div>}
              <div className="form-row-2">
                <div className="form-group">
                  <label>Check-In Date</label>
                  <input
                    type="date" name="check_in"
                    value={form.check_in} onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Check-Out Date</label>
                  <input
                    type="date" name="check_out"
                    value={form.check_out} onChange={handleChange}
                    min={form.check_in ||
                      new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
              </div>
              <div className="form-row-2">
                <div className="form-group">
                  <label>Adults</label>
                  <input
                    type="number" name="adults"
                    value={form.adults} onChange={handleChange}
                    min="1" max="10" required
                  />
                </div>
                <div className="form-group">
                  <label>Children</label>
                  <input
                    type="number" name="children"
                    value={form.children} onChange={handleChange}
                    min="0" max="10"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Special Requests</label>
                <textarea
                  name="special_req"
                  value={form.special_req}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Any dietary needs, preferences..."
                />
              </div>
              {nights > 0 && (
                <div className="total-bar">
                  <span>Total for {nights} nights</span>
                  <strong>${total}</strong>
                </div>
              )}
              <button
                type="submit" className="btn-primary"
                style={{width:'100%', padding:'14px'}}
                disabled={loading}
              >
                {loading ? 'Confirming...' : 'Confirm Booking'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Booking;