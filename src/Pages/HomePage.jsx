import React, { useEffect } from "react";
import about from '../assets/about.jpeg'
import bg from '../assets/bg.jpeg';
import img1 from '../assets/img1.jpeg';
import { NavLink } from "react-router-dom";

function HomePage({ setShowBooking }) {

    useEffect(() => {
        setShowBooking(false)
    }, [])
    return (

        <>
            <section id="hero">
                <div className="container text-center py-5">
                    <h3 className="fw-light mb-3">Welcome to</h3>
                    <h1 className="fw-bold mb-4">
                        ATLANTA
                        <br />
                        WEDDING
                    </h1>
                    <p>“A day you’ll treasure... for a lifetime.”</p>
                    <button onClick={()=>setShowBooking(true)} className="btn btn-gold mt-3">
                        Book Now
                    </button>
                </div>
            </section>

            <hr />

            <section id="award" className="text-center">
                <div className="container">
                    <h2 className="fw-bold mb-3">
                        AWARD-WINNING
                        <br />
                        ATLANTA WEDDING
                    </h2>

                    <p className="mb-4 mx-auto" style={{ maxWidth: "700px" }}>
                        We are proud to be recognized as one of Atlanta’s most trusted and elegant wedding organizers,
                        bringing timeless style and unforgettable experiences to every couple.
                    </p>
                    <a href="#gallery" className="btn btn-gold">
                        See Details
                    </a>
                </div>
            </section>

            <hr />

            <section
                id="gallery"
                style={{
                    textAlign: "center",
                    padding: "50px 20px",
                    backgroundColor: "#f8f9fa",
                }}
            >
                <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
                    <h2 style={{ fontWeight: "700", marginBottom: "40px" }}>Gallery</h2>

                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            justifyContent: "center",
                            gap: "20px",
                        }}
                    >
                        <img
                            src={bg}
                            alt="Gallery 1"
                            style={{
                                width: "300px",
                                height: "200px",
                                objectFit: "cover",
                                borderRadius: "10px",
                                boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                                transition: "transform 0.3s",
                            }}
                            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                        />

                        <img
                            src={img1}
                            alt="Gallery 2"
                            style={{
                                width: "300px",
                                height: "200px",
                                objectFit: "cover",
                                borderRadius: "10px",
                                boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                                transition: "transform 0.3s",
                            }}
                            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                        />

                        <img
                            src={about}
                            alt="Gallery 3"
                            style={{
                                width: "300px",
                                height: "200px",
                                objectFit: "cover",
                                borderRadius: "10px",
                                boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                                transition: "transform 0.3s",
                            }}
                            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                        />
                    </div>

                    <a
                        href="#about"
                        style={{
                            display: "inline-block",
                            marginTop: "40px",
                            padding: "12px 30px",
                            backgroundColor: "#d4af37",
                            color: "#fff",
                            borderRadius: "5px",
                            textDecoration: "none",
                            fontWeight: "600",
                            transition: "background-color 0.3s",
                        }}
                        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#b9962f")}
                        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#d4af37")}
                    >
                        View More
                    </a>
                </div>
            </section>



            <section id="about">
                <div className="container">
                    <h2 className="text-center mb-5">About Us</h2>
                    <div className="row align-items-center">
                        <div className="col-md-6 pe-md-5">
                            <p>
                                Atlanta Wedding is a luxury wedding planning company dedicated to creating timeless memories.
                                Our mission is to design and execute beautiful, stress-free weddings that reflect your story,
                                style, and soul — ensuring every detail shines with elegance.
                            </p>
                            <a href="#services" className="btn btn-gold mt-3">
                                Learn More
                            </a>
                        </div>
                        <div className="col-md-6">
                            <img src={about} className="img-fluid rounded shadow" alt="Couple" />
                        </div>
                    </div>
                </div>
            </section>

            <section id="services" className="text-center py-5">
                <div className="container">
                    <h2 className="mb-5 animate__animated animate__fadeInDown">Our Services</h2>

                    <div className="row justify-content-center g-4">
                        {[
                            {
                                title: "Wedding Planning",
                                img: "https://images.pexels.com/photos/931796/pexels-photo-931796.jpeg",
                                desc: "Complete event planning, venue design, and logistics — tailored to your dream vision.",
                            },
                            {
                                title: "Haldi Ceremony",
                                img: "https://images.pexels.com/photos/7153785/pexels-photo-7153785.jpeg",
                                desc: "Bright and joyous Haldi celebrations to add a splash of tradition and fun.",
                            },
                            {
                                title: "Mehndi / Mylanchi",
                                img: "https://images.pexels.com/photos/1081997/pexels-photo-1081997.jpeg",
                                desc: "Traditional henna ceremony with vibrant decorations and joyous celebrations.",
                            },
                            {
                                title: "Engagement",
                                img: "https://images.pexels.com/photos/3217509/pexels-photo-3217509.jpeg",
                                desc: "Create unforgettable memories during your engagement with beautiful setups and photography.",
                            },
                            {
                                title: "Baby Photoshoot",
                                img: "https://images.pexels.com/photos/12665734/pexels-photo-12665734.jpeg",
                                desc: "Capture your precious moments with professional and adorable baby photoshoots.",
                            },
                        ].map((service, index) => (
                            <div key={index} className="col-md-5 animate__animated animate__fadeInUp">
                                <div
                                    className="card border-0 shadow-lg h-100"
                                    style={{
                                        backgroundColor: "#1f382d",
                                        color: "#e9d7a1",
                                        borderRadius: "20px",
                                        transition: "transform 0.3s, box-shadow 0.3s",
                                    }}
                                >
                                    <div className="card-body p-4">
                                        <img
                                            src={service.img}
                                            alt={service.title}
                                            className="mb-3"
                                            style={{
                                                width: "150px",
                                                height: "150px",
                                                borderRadius: "10px",
                                                transition: "transform 0.3s",
                                            }}
                                        />
                                        <h4 style={{ color: "#d8b46b" }}>{service.title}</h4>
                                        <p>{service.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <a href="#contact" className="btn btn-gold mt-5 animate__animated animate__fadeInUp">
                        Get in Touch
                    </a>
                </div>
            </section>

            <section id="testimonials" className="text-center py-5" style={{ background: "#12261c" }}>
                <div className="container">
                    <h2 className="mb-5" style={{ color: "#d8b46b" }}>
                        Testimonials
                    </h2>

                    <div
                        id="testimonialCarousel"
                        className="carousel slide"
                        data-bs-ride="carousel"
                        data-bs-interval="3500"
                    >
                        <div className="carousel-inner">
                            {[
                                {
                                    name: "Emma & Ryan",
                                    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
                                    text: "Atlanta Wedding made our special day unforgettable. Everything was perfectly organized.",
                                },
                                {
                                    name: "Olivia & James",
                                    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
                                    text: "The catering and floral arrangements were beyond our expectations. Highly recommended!",
                                },
                                {
                                    name: "Sophia & Liam",
                                    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
                                    text: "From planning to execution, every detail was handled beautifully. Thank you Atlanta Wedding!",
                                },
                            ].map((t, i) => (
                                <div className={`carousel-item ${i === 0 ? "active" : ""}`} key={i}>
                                    <div
                                        className="card border-0 shadow-lg mx-auto"
                                        style={{
                                            maxWidth: "600px",
                                            backgroundColor: "#1f382d",
                                            color: "#e9d7a1",
                                            borderRadius: "20px",
                                        }}
                                    >
                                        <div className="card-body p-4">
                                            <img
                                                src={t.img}
                                                alt={t.name}
                                                className="rounded-circle mb-3"
                                                style={{
                                                    width: "90px",
                                                    height: "90px",
                                                    objectFit: "cover",
                                                    border: "3px solid #d8b46b",
                                                }}
                                            />
                                            <p className="fst-italic mb-3">“{t.text}”</p>
                                            <h6 style={{ color: "#d8b46b" }}>- {t.name}</h6>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            className="carousel-control-prev"
                            type="button"
                            data-bs-target="#testimonialCarousel"
                            data-bs-slide="prev"
                        >
                            <span
                                className="carousel-control-prev-icon"
                                style={{ filter: "invert(82%) sepia(65%) saturate(300%) hue-rotate(15deg)" }}
                            ></span>
                        </button>
                        <button
                            className="carousel-control-next"
                            type="button"
                            data-bs-target="#testimonialCarousel"
                            data-bs-slide="next"
                        >
                            <span
                                className="carousel-control-next-icon"
                                style={{ filter: "invert(82%) sepia(65%) saturate(300%) hue-rotate(15deg)" }}
                            ></span>
                        </button>
                    </div>
                </div>
            </section>

            <section id="contact" className="text-center py-5" style={{ background: "#1f382d", color: "#d8b46b" }}>
                <div className="container">
                    <h2 className="mb-4">Contact Us</h2>
                    <p className="mb-5" style={{ maxWidth: "600px", margin: "auto" }}>
                        We'd love to hear from you! Whether you're planning your big day or just exploring ideas,
                        our team is here to make your wedding dreams come true.
                    </p>

                    <div className="row justify-content-center">
                        <div className="col-md-6 mb-4">
                            <form className="p-4 rounded shadow-lg" style={{ backgroundColor: "#12261c" }}>
                                <div className="mb-3 text-start">
                                    <label htmlFor="name" className="form-label">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="form-control border-0"
                                        placeholder="Enter your name"
                                        style={{ backgroundColor: "#1f382d", color: "#fff" }}
                                    />
                                </div>
                                <div className="mb-3 text-start">
                                    <label htmlFor="email" className="form-label">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="form-control border-0"
                                        placeholder="Enter your email"
                                        style={{ backgroundColor: "#1f382d", color: "#fff" }}
                                    />
                                </div>
                                <div className="mb-3 text-start">
                                    <label htmlFor="message" className="form-label">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        className="form-control border-0"
                                        rows="4"
                                        placeholder="Write your message"
                                        style={{ backgroundColor: "#1f382d", color: "#fff" }}
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn btn-gold mt-3">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default HomePage;
