import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes, Route, Navigate
} from 'react-router-dom';
import Navbar    from './components/Navbar';
import Home      from './pages/Home';
import Rooms     from './pages/Rooms';
import RoomDetail from './pages/RoomDetail';
import Booking   from './pages/Booking';
import MyBookings from './pages/MyBookings';
import Login     from './pages/Login';
import Register  from './pages/Register';
import Contact   from './pages/Contact';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('access_token');
  return token ? children : <Navigate to="/login" />;
}

function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user')) || null
  );

  const login = (userData, tokens) => {
    localStorage.setItem('access_token',  tokens.access);
    localStorage.setItem('refresh_token', tokens.refresh);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <Router>
      <Navbar user={user} logout={logout} />
      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/rooms"      element={<Rooms />} />
        <Route path="/rooms/:id"  element={<RoomDetail />} />
        <Route path="/contact"    element={<Contact />} />
        <Route path="/login"      element={<Login  login={login} />} />
        <Route path="/register"   element={<Register login={login} />} />
        <Route path="/book/:id"   element={
          <ProtectedRoute><Booking /></ProtectedRoute>
        }/>
        <Route path="/my-bookings" element={
          <ProtectedRoute><MyBookings user={user} /></ProtectedRoute>
        }/>
      </Routes>
    </Router>
  );
}

export default App;
