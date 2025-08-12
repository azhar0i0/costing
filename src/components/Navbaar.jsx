import React from "react";
import "./css/Navbar.css"; // Import custom CSS

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary custom-navbar fixed-navbar">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* Logo - Left */}
        <a className="navbar-brand fw-bold" href="/">
          LOGO
        </a>

        {/* Nav Links - Center */}
        <div className="collapse navbar-collapse justify-content-center" id="navbarScroll">
          <ul
            className="navbar-nav mx-auto mb-2 mb-lg-0 navbar-nav-scroll"
            style={{ "--bs-scroll-height": "100px", 
    "font-weight": "bolder" }}
          >
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="/Pricing">
                Pricing
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/About">
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link " href="/Contact">
                Contact us
              </a>
            </li>
          </ul>
        </div>

        {/* Buttons - Right */}
        <div className="d-none d-lg-flex gap-2">
          <a className="nav-learnmore-btn pt-2" href="./Contact">Learn more</a>
          <a className="nav-signup-btn pt-2" href="./SignUp" >Sign Up</a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarScroll"
          aria-controls="navbarScroll"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
