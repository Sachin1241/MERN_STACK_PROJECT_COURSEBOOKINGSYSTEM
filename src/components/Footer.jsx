import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-4">
      <div className="container">
        <div className="row">
          {/* About Section */}
          <div className="col-md-4 mb-3">
            <h5>About Us</h5>
            <p>
              This is a simple course booking system. Learn courses online and
              manage your bookings easily.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/courses" className="text-light text-decoration-none">Courses</a></li>
              <li><a href="/mybooking" className="text-light text-decoration-none">My Bookings</a></li>
              <li><a href="/login" className="text-light text-decoration-none">Login</a></li>
              <li><a href="/Register" className="text-light text-decoration-none">Register</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-3">
            <h5>Contact</h5>
            <p>Email: sachintomar1016@gmail.com</p>
            <p>Phone: 6265297231</p>
            <p>Address: GADHAIPURA GWALIOR</p>
          </div>
        </div>

        <hr className="bg-light" />

        <div className="text-center pb-3">
          &copy; {new Date().getFullYear()} Course Booking System. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
