import React, { useState } from "react";
import "./css/Home.css";
import {
  FaSearch,
  FaMoneyBill,
  FaChartLine,
  FaBoxOpen,
  FaBoxes,
  FaClipboardList,
  FaCubes,
} from "react-icons/fa";

const faqs = [
  {
    question: "What's a cost calculator?",
    answer:
      "A cost calculator helps estimate costs for products, services, or projects by inputting relevant data into a predefined formula or model.",
  },
  {
    question: "How do I use a cost calculator?",
    answer:
      "Simply input required values such as quantity, price, or other parameters, and the calculator will automatically compute your cost.",
  },
  {
    question: "Can I save my calculations?",
    answer:
      "Currently, calculations are session-based. Future updates may include user accounts and saving options.",
  },
  {
    question: "Can I calculate costs for multiple items?",
    answer:
      "Yes, our calculator supports multi-item cost estimation. You can input each item separately and get a combined result.",
  },
];

function Home() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const cardData = [
    {
      title: "Fixed Cost",
      text:
        "Fixed Cost refers to a type of business expense that remains constant regardless of the level of production or sales. These costs do not change with the amount of goods or services a company produces within a specific time frame.",
      icon: <FaMoneyBill className="display-4 mb-3 cost-icon" />,
    },
    {
      title: "Variable Cost",
      text:
        "Variable cost refers to expenses that change directly in proportion to the level of production or sales activity. In simpler terms, these are costs that increase or decrease depending on how much you produce or sell.",
      icon: <FaChartLine className="display-4 mb-3 cost-icon" />,
    },
    {
      title: "Direct Cost",
      text:
        "Direct costs are expenses that can be directly traced to a specific product, service, or project. These costs are directly associated with the production or delivery of a particular item and vary based on the level of activity.",
      icon: <FaBoxOpen className="display-4 mb-3 cost-icon" />,
    },
    {
      title: "Indirect Cost",
      text:
        "Indirect Cost are expenses that are not directly tied to a specific project, product, or activity but are necessary for the overall functioning of a business. These costs are shared across multiple projects or departments and cannot be easily traced to a single cost object.",
      icon: <FaBoxes className="display-4 mb-3 cost-icon" />,
    },
    {
      title: "Purchase Quantity",
      text:
        "Purchase quantity refers to the number of units of a product or item that a buyer orders or acquires in a single transaction. It indicates the total amount being purchased and can vary depending on the buyer's needs, budget, or the terms of a purchase agreement.",
      icon: <FaClipboardList className="display-4 mb-3 cost-icon" />,
    },
    {
      title: "Input Quantity",
      text:
        "Input quantity refers to the specific amount or number of items, units, or resources that a user enters into a system, tool, or calculator for further processing or calculation.",
      icon: <FaCubes className="display-4 mb-3 cost-icon" />,
    },
  ];

  return (
    <div className="home-page bg-light">
      {/* Section 1: Search Assistance Header */}
      <section className="hero-sec text-center text-white" style={{ backgroundColor: "rgb(96, 111, 131)"}}>
        <h2 className="fw-bold" style={{fontSize:"50px"}}>Need Help Managing Your Costs?</h2>
        <p className="mt-2 mb-4" style={{fontSize:"20px"}}>
          Explore guides, FAQs, and expert tips to make the most of our cost management tools. Get answers fast and take control of your finances with confidence.
        </p>
        <div className="search-bar-wrapper d-flex justify-content-center">
          <div className="search-bar-custom shadow d-flex align-items-center">
            <FaSearch className="custom-search-icon" />
            <input
              type="text"
              placeholder="Search for costs, methods, or categories..."
              className="form-control border-0 shadow-none bg-transparent custom-placeholder"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Cost Types */}
      <section className="py-5 container">
        <div className="row g-5">
          {cardData.map((item, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="card h-100 shadow cost-card text-center p-4">
                <div className="card-body">
                  {item.icon}
                  <h5 className="card-title fw-bold mt-2">{item.title}</h5>
                  <p className="card-text text-muted mt-2">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Indirect Cost Allocation Methods */}
      <section className="py-5 bg-white">
        <div className="container">
          <h2 className="text-center fw-bold mb-3">Indirect Cost Allocation Methods</h2>
          <p className="text-center text-muted mb-5">
            Allocating indirect costs, or overhead, is vital for accurate product
            costing and pricing. It ensures proper expense distribution for
            informed profitability analysis and business decisions.
          </p>
          <div className="row g-4">
            {[...Array(10)].map((_, i) => (
              <div className="col-md-6 col-lg-4" key={i}>
                <div className="card h-100 shadow-sm cost-card p-3">
                  <div className="card-body">
                    <h5 className="card-title fw-semibold" style={{ color: "rgb(96, 111, 131)" }}>
                      {i === 0
                        ? "Traditional Overhead Rate Method"
                        : i === 2
                        ? "Activity-Based Costing (ABC)"
                        : i === 6
                        ? "Allocation Based on Direct Labor Costs"
                        : i === 7
                        ? "Allocation Based on Direct Material Costs"
                        : i === 8
                        ? "Allocation Based on Floor Space (Square Footage)"
                        : i === 9
                        ? "Reciprocal Method (for Service Departments)"
                        : `Method ${i + 1}`}
                    </h5>
                    <p className="text-muted">
                      Allocates overhead costs using single cost driver.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: FAQ */}
      <section className="py-5 faq-section">
        <div className="container">
          <h2 className="text-center fw-bold mb-3">FAQ'S</h2>
          <p className="text-center text-muted mb-4">
            The most common questions we get asked.
          </p>
          <div className="accordion" id="faqAccordion">
            {faqs.map((faq, index) => (
              <div className="accordion-item mb-2" key={index}>
                <h2 className="accordion-header">
                  <button
                    className={`accordion-button ${
                      openIndex === index ? "" : "collapsed"
                    }`}
                    type="button"
                    onClick={() => toggleFAQ(index)}
                  >
                    {faq.question}
                  </button>
                </h2>
                <div
                  className={`accordion-collapse collapse ${
                    openIndex === index ? "show" : ""
                  }`}
                >
                  <div className="accordion-body text-muted">{faq.answer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
