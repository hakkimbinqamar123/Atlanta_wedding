import React from 'react'
import { useState } from 'react';
import { updateBooking, viewSelectedBooking } from '../service/allAPI';
import { useEffect } from 'react';
import Swal from 'sweetalert2'

function Edit({ bookID, bookings, setBookings, setShowBooking, onClose }) {

    const [formData, setFormData] = useState({
        id: "",
        name: "",
        phone: "",
        email: "",
        date: "",
        days: "",
        guests: "",
        packageType: "",
        venue: "",
        address: ""
    })

    const packages = [
        {
            name: 'Silver Package',
            description: 'Ideal for small weddings — includes standard decor, catering, and basic photography.',
            price: '₹80,000',
        },
        {
            name: 'Gold Package',
            description: 'Premium decoration, catering for up to 300 guests, and professional photography.',
            price: '₹1,50,000',
        },
        {
            name: 'Platinum Package',
            description: 'Luxury decoration, live music, full video coverage, and royal catering for 500+ guests.',
            price: '₹2,50,000',
        },
    ];

    const selectedPackage = packages.find((pkg) => {
        return pkg.name === formData.packageType
    })

    const getABooking = async () => {
        const result = await viewSelectedBooking(bookID)
        setFormData(result.data)
    }

    const handleUpdate = async (e) => {
        e.preventDefault()
        try {
            const result = await updateBooking(bookID, formData)
            console.log(result)
            setBookings((prevBookings) =>
                prevBookings.map((b) =>
                    b.id === bookID ? { ...b, ...formData } : b
                )
            );
            Swal.fire({
                title: "Good job!",
                text: "Booking Updated!",
                icon: "success",
                confirmButtonText: 'Back'
            });
            onClose()
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Updation failed",
                confirmButtonText: 'Back'
            });
        }
    }

    useEffect(() => {
        getABooking()
    }, [])

    return (
        <>
            <div
                onClick={
                    onClose
                }
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100vw",
                    height: "100vh",
                    backgroundColor: "rgba(0, 0, 0, 0.5)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 1000,
                }}
            >
                <form onSubmit={handleUpdate}
                    onClick={(e) => e.stopPropagation()}

                    style={{
                        backgroundColor: "white",
                        borderRadius: "10px",
                        padding: "2rem",
                        width: "90%",
                        maxWidth: "450px",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
                        overflowY: "auto",
                        maxHeight: "90vh",
                    }}
                >
                    <h2 style={{ textAlign: "center", marginBottom: "1.5rem", color: "#333" }}>
                        Wedding Booking Form
                    </h2>

                    <label>Name</label>
                    <input
                        name="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        type="text"
                        placeholder="Enter your full name"
                        required
                        style={inputStyle}
                    />

                    <label>Phone Number</label>
                    <input
                        name="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        type="tel"
                        placeholder="Enter your phone number"
                        required
                        style={inputStyle}
                    />

                    <label>Email</label>
                    <input
                        name="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        type="email"
                        placeholder="Enter your email"
                        required
                        style={inputStyle}
                    />

                    <label>Event Date</label>
                    <input
                        name="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        type="date"
                        required
                        style={inputStyle}
                    />

                    <label>Number of Days</label>
                    <input
                        name="days"
                        value={formData.days}
                        onChange={(e) => setFormData({ ...formData, days: e.target.value })}
                        type="number"
                        min="1"
                        placeholder="e.g. 2 days"
                        required
                        style={inputStyle}
                    />

                    <label>Number of Guests</label>
                    <input
                        name="guests"
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                        type="number"
                        min="1"
                        placeholder="Enter number of guests"
                        required
                        style={inputStyle}
                    />

                    <label>Package Type</label>
                    <select
                        name="packageType"
                        value={formData.packageType}
                        onChange={(e) => setFormData({ ...formData, packageType: e.target.value })}
                        required
                        style={{ ...inputStyle, backgroundColor: "white" }}
                    >
                        <option value="">Select a Package</option>
                        {
                            packages.map((pkg) => (
                                <option key={pkg.name} value={pkg.name}>{pkg.name}</option>
                            ))
                        }
                    </select>

                    {
                        selectedPackage && (
                            <div style={{
                                backgroundColor: '#f9f9f9',
                                border: '1px solid #ddd',
                                borderRadius: '5px',
                                padding: '10px',
                                marginBottom: '15px',
                                fontSize: '0.9rem',
                            }}>
                                <p><strong>Description:</strong> {selectedPackage.description}</p>
                                <p><strong>Price:</strong> {selectedPackage.price}</p>
                            </div>
                        )
                    }

                    <label>Venue / Auditorium Name</label>
                    <input
                        name="venue"
                        value={formData.venue}
                        onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                        type="text"
                        placeholder="Enter venue name"
                        required
                        style={inputStyle}
                    />

                    <label>Home Address</label>
                    <textarea
                        name="address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        rows="3"
                        placeholder="Enter your home address"
                        required
                        style={{ ...inputStyle, resize: "none" }}
                    ></textarea>

                    <button
                        type="submit"
                        style={{
                            width: "100%",
                            padding: "10px",
                            backgroundColor: "#d8b46b",
                            color: "white",
                            border: "none",
                            borderRadius: "6px",
                            cursor: "pointer",
                            fontWeight: "bold",
                            marginTop: "10px",
                        }}
                    >
                        Update Booking
                    </button>
                </form>
            </div>
        </>
    )
}

// Common inline input styling
const inputStyle = {
    width: "100%",
    padding: "8px",
    marginBottom: "12px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    outline: "none"
}

export default Edit
