import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API from '../api/axios';
import './Auth.css';

function Register({ login }) {
  const [form, setForm] = useState({
    username: '', email: '',
    first_name: '', last_name: '',
    password: '', password2: ''
  });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (form.password !== form.password2) {
      setError('Passwords do not match!'); return;
    }
    setLoading(true); setError('');
    try {
      await API.post('/auth/register/', form);
      const res = await axios.post(
        'http://localhost:8000/api/auth/login/',
        { username: form.username, password: form.password }
      );
      const profile = await API.get('/auth/profile/', {
        headers: { Authorization: `Bearer ${res.data.access}` }
      });
      login(profile.data, res.data);
      navigate('/');
    } catch (err) {
      setError(
        err.response?.data?.username?.[0] ||
        err.response?.data?.email?.[0] ||
        'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1>✦ Aurum<span>Grand</span></h1>
          <h2>Create Account</h2>
          <p>Join us for exclusive member benefits</p>
        </div>
        {error && <div className="alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input type="text" name="first_name"
                value={form.first_name} onChange={handleChange}
                placeholder="First name" />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input type="text" name="last_name"
                value={form.last_name} onChange={handleChange}
                placeholder="Last name" />
            </div>
          </div>
          <div className="form-group">
            <label>Username</label>
            <input type="text" name="username"
              value={form.username} onChange={handleChange}
              placeholder="Choose a username" required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email"
              value={form.email} onChange={handleChange}
              placeholder="Your email address" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password"
                value={form.password} onChange={handleChange}
                placeholder="Create password" required />
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" name="password2"
                value={form.password2} onChange={handleChange}
                placeholder="Confirm password" required />
            </div>
          </div>
          <button type="submit" className="btn-primary"
            style={{width:'100%'}} disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
        <p className="auth-switch">
          Already have an account?{' '}
          <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;