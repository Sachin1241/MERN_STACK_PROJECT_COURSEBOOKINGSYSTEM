import React, { useEffect, useState } from "react";
import API from "../services/api";

function AdminBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await API.get("/admin/bookings", { withCredentials: true });
        setBookings(res.data || []);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch admin bookings");
      }
    };

    fetchBookings();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="mb-4">All Bookings (Admin)</h2>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <table className="table table-bordered">
          <thead className="table-primary">
            <tr>
              <th>#</th>
              <th>User Name</th>
              <th>User Email</th>
              <th>Course</th>
              <th>Price</th>
              <th>Status</th>
              <th>Booked At</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, index) => (
              <tr key={b.id}>
                <td>{index + 1}</td>
                <td>{b.username}</td>
                <td>{b.userEmail}</td>
                <td>{b.courseTitle}</td>
                <td>₹{b.price}</td>
                <td>{b.status}</td>
                <td>{new Date(b.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminBookings;
