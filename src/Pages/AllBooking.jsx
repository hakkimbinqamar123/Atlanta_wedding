import React, { useEffect, useState } from "react";
import { deleteBooking, viewAllBookingsAPI } from "../service/allAPI";
import Edit from "../Components/Edit";

function AllBooking({ setShowBooking }) {
  const [bookings, setBookings] = useState([]);
  const [showEdit, setShowEdit] = useState(false);
  const [bookID, setBookID] = useState("");


  const viewBookings = async () => {
    const result = await viewAllBookingsAPI();
    setBookings(result.data);
  };

  const deleteABooking = async (bookID) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      const result = await deleteBooking(bookID)
      viewBookings()
    }
  }

  useEffect(() => {
    viewBookings();
  }, []);

  return (
    <section
      className="py-5"
      style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}
    >
      <div className="container">
        <h2 className="text-center mb-5" style={{ color: "#1f382d" }}>
          All Bookings
        </h2>

        {bookings.length === 0 ? (
          <p className="text-center text-muted">No bookings found.</p>
        ) : (
          <>
            <div className="row justify-content-center g-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="col-md-5"
                  style={{ display: "flex", justifyContent: "center" }}
                >
                  <div
                    className="card shadow-lg border-0"
                    style={{
                      width: "100%",
                      backgroundColor: "#1f382d",
                      color: "#e9d7a1",
                      borderRadius: "15px",
                      transition: "transform 0.3s",
                    }}
                  >
                    <div className="card-body">
                      <h4 className="card-title" style={{ color: "#d8b46b" }}>
                        {booking.event}
                      </h4>
                      <p className="mb-1">
                        <strong>Name:</strong> {booking.name}
                      </p>
                      <p className="mb-1">
                        <strong>Phone:</strong> {booking.phone}
                      </p>
                      <p className="mb-1">
                        <strong>Date:</strong> {booking.date}
                      </p>
                      <p className="mb-1">
                        <strong>Email:</strong> {booking.email}
                      </p>
                      <p className="mb-1">
                        <strong>Guests:</strong> {booking.guests}
                      </p>
                      <p className="mb-1">
                        <strong>Package:</strong> {booking.packageType}
                      </p>
                      <p className="mb-1">
                        <strong>Venue:</strong> {booking.venue}
                      </p>
                      <p className="mb-1">
                        <strong>Address:</strong> {booking.address}
                      </p>

                      <div className="d-flex justify-content-between">
                        <button
                          className="btn btn-sm"
                          style={{
                            backgroundColor: "#d8b46b",
                            color: "#1f382d",
                            fontWeight: "600",
                          }}
                          onClick={() => {
                            setBookID(booking.id);
                            setShowEdit(true);
                          }}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-sm"
                          style={{
                            backgroundColor: "#b23b3b",
                            color: "white",
                            fontWeight: "600",
                          }}
                          onClick={() => deleteABooking(booking?.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {showEdit && (
              <Edit
                bookID={bookID}
                bookings={bookings}
                setBookings={setBookings}
                setShowBooking={setShowBooking}
                onClose={() => setShowEdit(false)}
              />
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default AllBooking;
