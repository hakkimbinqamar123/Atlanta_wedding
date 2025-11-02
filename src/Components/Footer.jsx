import React from 'react';

function Footer() {
    return (
        <footer className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-5 text-start ps-md-5">
                    <h5 className="mb-3">Our Office</h5>
                    <p className="mb-4">
                        <i className="bi bi-geo-alt-fill me-2"></i>
                        123 Magnolia Avenue, Suite 45, Atlanta, GA, USA<br />
                        <i className="bi bi-envelope-fill me-2"></i>
                        info@atlanta-wedding.com<br />
                        <i className="bi bi-telephone-fill me-2"></i>
                        +1 (234) 567-8901
                    </p>
                    
                </div>
                <div className="col-md-5 text-center ps-md-5">
                    <h5 className="mb-3">Follow Us</h5>
                    <div className="d-flex align-items-center justify-content-center gap-4">
                        <a
                            href="https://wa.me/1234567890"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-decoration-none"
                            title="WhatsApp"
                            style={{ color: '#d8b46b' }}
                        >
                            <i className="bi bi-whatsapp" style={{ fontSize: '1.8rem' }}></i>
                        </a>

                        <a
                            href="https://instagram.com/atlanta_wedding"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-decoration-none"
                            title="Instagram"
                            style={{ color: '#d8b46b' }}
                        >
                            <i className="bi bi-instagram" style={{ fontSize: '1.8rem' }}></i>
                        </a>

                        <a
                            href="https://youtube.com/@atlanta_wedding"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-decoration-none"
                            title="YouTube"
                            style={{ color: '#d8b46b' }}
                        >
                            <i className="bi bi-youtube" style={{ fontSize: '1.8rem' }}></i>
                        </a>
                    </div>
                    
                </div>
                <div className="text-center py-4" style={{ background: "#12261c", color: "#d8b46b" }}>
                        <p className="mb-0">&copy; 2025 Atlanta Wedding | All Rights Reserved</p>
                    </div>
            </div>
        </footer>
    );
}

export default Footer;
