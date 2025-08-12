import React from "react";
import "./css/Footer.css";

function Footer() {
  return (
    <footer className="footer-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row gy-4">
          {/* Logo and Description */}
          <div className="col-12 col-md-4">
            <h4 className="fw-bold mb-3">Logo</h4>
            <p className="footer-description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore.
            </p>
          </div>

          {/* Product */}
          <div className="col-6 col-md-2">
            <h6 className="fw-semibold mb-3">Product</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Home</a></li>
              <li><a href="#" className="footer-link">Pricing</a></li>
              <li><a href="#" className="footer-link">About</a></li>
              <li><a href="#" className="footer-link">Contact us</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-6 col-md-3">
            <h6 className="fw-semibold mb-3">Services</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Calculation</a></li>
              <li><a href="#" className="footer-link">Solution</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="col-12 col-md-3">
            <h6 className="fw-semibold mb-3">Legal</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Terms & Conditions</a></li>
              <li><a href="#" className="footer-link">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-5 pt-3 border-top border-secondary small copyright-text">
          &copy; 2024 <strong>Logo</strong>. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
