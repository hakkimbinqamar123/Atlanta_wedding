import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <nav className="container d-flex justify-content-between align-items-center py-3">

      <div>
        <Link to="/" className="mx-3">Home</Link>
        <a href="#about" className="mx-3">About Us</a>
      </div>

      <div
        className="d-flex justify-content-center align-items-center rounded-circle"
        style={{
          backgroundColor: 'black',
          width: '90px',
          height: '90px',
          position: 'relative',
        }}
      >

        <div
          className="position-relative"
          style={{ width: '55px', height: '35px' }}
        >
          <span
            className="position-absolute bottom-0"
            style={{
              left: 0,
              width: '8px',
              height: '35px',
              backgroundColor: 'white',
              transform: 'skewX(-20deg)',
              transformOrigin: 'bottom',
            }}
          ></span>

          <span
            className="position-absolute bottom-0"
            style={{
              left: '16px',
              width: '8px',
              height: '35px',
              backgroundColor: 'white',
              transform: 'skewX(20deg)',
              transformOrigin: 'bottom',
            }}
          ></span>

          <span
            className="position-absolute bottom-0"
            style={{
              left: '30px',
              width: '8px',
              height: '35px',
              backgroundColor: '#555',
              transform: 'skewX(-20deg)',
              transformOrigin: 'bottom',
            }}
          ></span>

          <span
            className="position-absolute bottom-0"
            style={{
              left: '30px',
              width: '8px',
              height: '35px',
              backgroundColor: 'white',
              transform: 'skewX(20deg)',
              transformOrigin: 'bottom',
            }}
          ></span>

          <span
            className="position-absolute bottom-0"
            style={{
              left: '45px',
              width: '8px',
              height: '35px',
              backgroundColor: 'white',
              transform: 'skewX(-20deg)',
              transformOrigin: 'bottom',
            }}
          ></span>
        </div>
      </div>

      <div>
        <Link to="/allbookings" className="mx-3">Bookings</Link>
        <a href="#services" className="mx-3">Services</a>
        <a href="#contact" className="mx-3">Contact</a>
      </div>
    </nav>
  );
}

export default Header;
