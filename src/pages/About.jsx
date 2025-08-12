import React from "react";
import "./css/About.css";
import sampleImage from "./assets/about-img.jpg"; // Replace with your image

function About() {
  return (
    <div className="about-page">
        
      {/* Section 1: Who We Are */}
      <section className="section-hero text-white d-flex align-items-center">
        <div className="container text-center">
          <h5 className="text-uppercase font-weight">WHO WE ARE</h5>
          <h1 className="fw-light mt-3">
            Our mission is to empower businesses with expert cost determination
            and precise cost estimations, enabling them to make informed
            financial decisions, optimize profitability, and achieve
            sustainable growth.
          </h1>
        </div>
      </section>

      {/* Section 2: Our Purpose */}
      <section className="section-purpose py-5 bg-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h5 className="text-uppercase fw-bold purpose-title">OUR PURPOSE</h5>
              <h2 className="fw-bold mt-2 mb-3 font-weight textSpacing">
                Effortlessly Calculate Your Costs with Our Innovative Web App
              </h2>
              <p className="text-muted">
                Our cost calculator website is designed to streamline the process
                of estimating costs for individuals and businesses. Whether you're
                managing a personal budget, planning a project, or running a
                business, this tool helps you make informed decisions with ease and
                accuracy.
              </p>
              <ul className="purpose-list">
                <li>
                  Provide a user-friendly platform to calculate costs without any
                  technical expertise.
                </li>
                <li>
                  Ensure precise results by automating calculations and reducing
                  human errors.
                </li>
              </ul>
            </div>
            <div className="col-lg-6 text-center">
              <img src={sampleImage} alt="Our Purpose" className="img-fluid rounded shadow-sm w-75" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Why Choose Us */}
      <section className="section-why py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5 font-weight">Why Choose Us?</h2>
          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div className="why-card text-center p-4 bg-white h-100 shadow-sm">
                <i className="bi bi-shield-check display-5 icon mb-3"></i>
                <h5 className="fw-semibold mb-2 mt-3">
                  Crafted by Experts, Designed for Everyone
                </h5>
                <p className="text-muted">
                  Developed by a team of seasoned industry professionals, this tool
                  combines expert knowledge with user-centric design. Rigorously
                  tested and refined, it eliminates complexity, ensuring a seamless
                  experience for users of all backgrounds.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="why-card text-center p-4 bg-white h-100 shadow-sm">
                <i className="bi bi-speedometer2 display-5 icon mb-3"></i>
                <h5 className="fw-semibold mb-2 mt-3">Easy-to-use Platform</h5>
                <p className="text-muted">
                  Our intuitive interface ensures a seamless experience, allowing
                  users to navigate and calculate costs effortlessly. No technical
                  expertise is needed—just straightforward tools designed to save
                  you time and simplify your financial planning.
                </p>
              </div>
            </div>
            <div className="col-md-12 col-lg-4">
              <div className="why-card text-center p-4 bg-white h-100 shadow-sm">
                <i className="bi bi-stars display-5 icon mb-3"></i>
                <h5 className="fw-semibold mb-2 mt-3">
                  Constant Updates & New Features
                </h5>
                <p className="text-muted">
                  We are committed to continuous improvement, regularly updating the
                  app with new features and enhancements based on user feedback and
                  industry trends. Stay ahead with a tool that evolves to meet your
                  changing needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
