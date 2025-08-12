import { useState, useEffect } from "react";
import { FaListUl, FaBolt, FaBox, FaChevronRight, FaPlusCircle } from "react-icons/fa";
import "./css/Products.css"; // Optional: add custom styling

const Products = () => {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [newProduct, setNewProduct] = useState("");

  // Load saved categories from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem("productCategories");
    if (savedData) {
      setCategories(JSON.parse(savedData));
    }
  }, []);

  // Save categories whenever they change
  useEffect(() => {
    localStorage.setItem("productCategories", JSON.stringify(categories));
  }, [categories]);

  const handleAddProduct = () => {
    if (!newCategory.trim() || !newProduct.trim()) return;

    setCategories(prev => {
      const categoryIndex = prev.findIndex(cat => cat.name.toLowerCase() === newCategory.toLowerCase());

      if (categoryIndex >= 0) {
        // Add product to existing category
        const updated = [...prev];
        if (!updated[categoryIndex].products.includes(newProduct)) {
          updated[categoryIndex].products.push(newProduct);
        }
        return updated;
      } else {
        // Create new category
        return [...prev, { name: newCategory, products: [newProduct] }];
      }
    });

    // Clear form
    setNewCategory("");
    setNewProduct("");
  };

  return (
    <div className="container-fluid">
      {/* Heading */}
      <div className="rounded-3 p-4 shadow-sm mb-4" style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
        <h4 className="fw-bold mb-1">Product Cost Management</h4>
        <p className="text-muted mb-0">
          Effortlessly track and manage your product costs with our intuitive platform.
          Add your products and start optimizing your business finances today.
        </p>
      </div>

      <div className="row g-4">
        {/* Left Column */}
        <div className="col-lg-6">
          {/* Product List Box */}
          <div className="rounded-3 p-3 shadow-sm mb-3 d-flex align-items-center gap-2" style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
            <FaListUl size={20} className="text-black me-2" />
            <div>
              <h6 className="fw-bold mb-0">Product List</h6>
              <small className="text-muted">Traditional (Single) Overhead Rates</small>
            </div>
          </div>

          {/* Accordion */}
          <div className="rounded-3 p-3 shadow-sm" style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
            <h6 className="fw-bold mb-2">Reciprocal Method</h6>
            <hr />

            <div className="accordion" id="productAccordion">
              {categories.length > 0 ? (
                categories.map((cat, index) => (
                  <div className="accordion-item border-0" key={index}>
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button collapsed bg-light"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#cat${index}`}
                        style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}
                      >
                        {cat.name}
                      </button>
                    </h2>
                    <div
                      id={`cat${index}`}
                      className="accordion-collapse collapse"
                      data-bs-parent="#productAccordion"
                      style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}
                    >
                      <div className="accordion-body">
                        {cat.products.length > 0 ? (
                          <ul className="list-unstyled ms-2">
                            {cat.products.map((prod, i) => (
                              <li className="d-flex align-items-center gap-2 mb-2" key={i}>
                                <FaBox className="text-secondary" />
                                {prod}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-muted">No products added yet.</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted ms-2">No categories or products yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-lg-6">
          {/* Product Service Setup */}
          <div className="rounded-3 p-3 shadow-sm d-flex align-items-center gap-2 mb-3" style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
            <FaBolt size={20} className="text-black me-2" />
            <div>
              <h6 className="fw-semibold mb-0">Product Service Setup</h6>
              <small className="text-muted">Add your products and start optimizing</small>
            </div>
          </div>

          {/* Add New Product Form */}
          <div className="rounded-3 p-4 shadow-sm mb-3" style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
            <h6 className="fw-semibold mb-3">Add New Product:</h6>
            <div className="mb-3">
              <label className="form-label fw-semibold">Product Category</label>
              <input
                type="text"
                className="form-control bg-transparent custom-placeholder"
                placeholder="Enter product category name (e.g. Baking, electronics, foods)"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Product Name</label>
              <input
                type="text"
                className="form-control bg-transparent custom-placeholder"
                placeholder="Enter product name"
                value={newProduct}
                onChange={(e) => setNewProduct(e.target.value)}
              />
            </div>
            <button
              className="add-product-btn d-flex justify-content-center align-items-center gap-2"
              type="button"
              onClick={handleAddProduct}
            >
              <FaPlusCircle />
              Add Products
            </button>
          </div>

          {/* Continue Section */}
          <div className="rounded-3 p-4 shadow-sm text-end" style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
            <div className="text-start mb-2">
              <h6 className="fw-semibold">Continue to Proceed</h6>
              <small className="text-muted">
                Click on continue button to proceed the procedure of Cost Management Optimization.
              </small>
            </div>
            <button className="btn btn-outline-dark rounded-pill px-4">
              Continue to Proceed <FaChevronRight className="ms-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
