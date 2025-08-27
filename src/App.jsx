import React from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import Footer from './components/Footer';
import Courses from './pages/Course';
import Login from './pages/Login';
import Register from './pages/Register';
import Coursedetils from './pages/CourseDetails';
import MyBooking from './pages/MyBooking';
import AdminBookings from './pages/AdminBookings'; // Admin bookings page

import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/mybooking" element={<MyBooking />} />
        <Route path="/coursedetils/:id" element={<Coursedetils />} />
        <Route path="/admin/bookings" element={<AdminBookings />} /> {/* Admin route */}
      </Routes>
      <Footer />
    </>
  );
}

export default App;
