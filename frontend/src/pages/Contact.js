import React, { useState } from 'react';
import API from '../api/axios';
import './Contact.css';

function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', subject: '', message: ''
  });
  const [success, setSuccess] = useState('');
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await API.post('/contact/', form);
      setSuccess('Message sent! We will get back to you within 24 hours.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>We are here to help you 24/7</p>
      </div>
      <div className="container contact-container">
        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p>Have questions? We would love to hear from you.</p>
          {[
            {icon:'📍', title:'Address',  text:'12 Golden Avenue, Chennai, India 600001'},
            {icon:'📞', title:'Phone',    text:'+91 98765 43210'},
            {icon:'✉️', title:'Email',    text:'info@aurumgrand.com'},
            {icon:'🕐', title:'Hours',    text:'Mon–Sat: 8:00 AM – 8:00 PM'},
          ].map(item => (
            <div key={item.title} className="info-item">
              <span className="info-icon">{item.icon}</span>
              <div>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="contact-form-box">
          <h2>Send a Message</h2>
          {success && <div className="alert-success">{success}</div>}
          {error   && <div className="alert-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-row-2c">
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" name="name"
                  value={form.name} onChange={handleChange}
                  placeholder="Full name" required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" name="email"
                  value={form.email} onChange={handleChange}
                  placeholder="Your email" required />
              </div>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input type="text" name="subject"
                value={form.subject} onChange={handleChange}
                placeholder="What is this about?" required />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea name="message"
                value={form.message} onChange={handleChange}
                rows="5" placeholder="Your message..." required />
            </div>
            <button type="submit" className="btn-primary"
              style={{width:'100%', padding:'13px'}} disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;