import React from "react";
import "./css/PricingCard.css";
import pricingImg from "./assets/pricing-para-img.jpg"

const pricingPlans = [
  {
    price: "$0",
    plan: "Basic Plan",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing elit",
    features: [
      "Limited calculations (up to 5 per month)",
      "Basic input fields",
      "No saving/reporting options",
    ],
    buttonText: "Get Started",
    popular: false,
  },
  {
    price: "$9.99",
    plan: "Premium Plan",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing elit",
    features: [
      "Unlimited calculations",
      "Advanced input fields",
      "Save and export results",
      "Email support",
    ],
    buttonText: "Upgrade Now",
    popular: true,
  },
  {
    price: "$145",
    plan: "Enterprise Plan",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing elit",
    features: [
      "All Pro features",
      "Multi-user access",
      "API Integration for businesses",
      "Priority support",
    ],
    buttonText: "Contact Sales",
    popular: false,
  },
  {
    price: "$145",
    plan: "Enterprise Plan",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing elit",
    features: [
      "All Pro features",
      "Multi-user access",
      "API Integration for businesses",
      "Priority support",
    ],
    buttonText: "Contact Sales",
    popular: false,
  },
];

function PricingCard() {
  return (
    <>
      {/* Hero Section */}
      <div className="hero-section text-center py-5 bg-light">
        <h3 className="fw-bold" style={{color:"rgb(96 111 131 / var(--tw-text-opacity, 1))"}}>BEST PRICING PLAN</h3>
        <h1 className="display-5 fw-semibold">
          Flexible Best Pricing <br /> Plan For You
        </h1>
      </div>

      {/* Pricing Cards */}
      <div className="container py-5">
        <div className="row g-4" >
          {pricingPlans.map((plan, index) => (
            <div className="col-12 col-md-6 col-lg-3" key={index}>
              <div
                className={`card h-100 shadow-sm pricing-card border-0 ${
                  plan.popular ? "bg-dark text-white" : "bg-white"
                }`}
              >
                {plan.popular && (
                  <div className="badge-popular">Popular</div>
                )}
                <div className="card-body d-flex flex-column">
                  <div className="mb-3">
                    <div className="d-flex align-items-baseline gap-1">
                      <span className="fs-2 fw-bold">{plan.price}</span>
                      <span className="text-muted small">
                        &nbsp;Per Month
                      </span>
                    </div>
                  </div>
                  <h5 className="card-title">{plan.plan}</h5>
                  <p className="card-text small">{plan.description}</p>
                  <h6 className="mt-4 mb-2 fw-bold">What's Included?</h6>
                  <ul className="list-unstyled flex-grow-1">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="mb-2">
                        <i
                          className={`bi bi-check-circle me-2 ${
                            plan.popular ? "text-white" : "text-success"
                          }`}
                        ></i>
                        <span className="small">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-3">
                    <button className="btn btn-light w-100 custom-btn ">
                      {plan.buttonText}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pricing-para container my-5 d-flex">
        <div className="pricing-para-text w-50">
          <h1>Custom Solution</h1>
          <h3>For complex business models requiring tailored solutions, we provide:</h3>
          <p>✔ Consultation services</p>
          <p>✔ Costing calculation services</p>
          <p>✔ Contact us directly for a no-obligation quote</p>
        </div>
        <div className="pricing-para-img w-50">
          <img src={pricingImg} alt="" />
        </div>
      </div>
    </>
  );
}

export default PricingCard;
