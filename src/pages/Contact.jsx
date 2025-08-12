import React from "react";
import "./css/Contact.css";

function Contact() {
  return (
    <div className="contact-wrapper py-5 mt-5">
      <div className="container">
        {/* Contact Info Cards */}
        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <div className="contact-card shadow-sm text-center p-4">
              <i className="bi bi-telephone-fill contact-icon"></i>
              <h6 className="fw-bold mt-3 mb-1">Phone Line</h6>
              <p className="mb-0">0761-8532-876</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="contact-card shadow-sm text-center p-4">
              <i className="bi bi-envelope-fill contact-icon"></i>
              <h6 className="fw-bold mt-3 mb-1">Email Address</h6>
              <p className="mb-0">dummy@gmail.com</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="contact-card shadow-sm text-center p-4">
              <i className="bi bi-telephone-fill contact-icon"></i>
              <h6 className="fw-bold mt-3 mb-1">Phone Line</h6>
              <p className="mb-0">0761-8532-876</p>
            </div>
          </div>
        </div>

        {/* Contact Box */}
        <div className="contact-box shadow-lg p-4 p-md-5">
          <div className="row g-4">
            {/* Left Side: Message */}
            <div className="col-md-6">
              <h5 className="fw-bold" style={{color: "rgb(96, 111, 131)"}}>Get In Touch</h5>
              <h2 className="fw-bold mb-3">Have Anything To Ask?</h2>
              <p className="text-muted">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            {/* Right Side: Contact Form */}
            <div className="col-md-6">
              <form>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Write your message"
                  ></textarea>
                </div>
                <button type="submit" className="btn w-100" style={{backgroundColor: "rgb(96, 111, 131)", color:"white"}}>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
