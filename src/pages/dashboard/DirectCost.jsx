import React, { useState, useEffect } from 'react';
import {
  FaPlus, FaDownload, FaEdit, FaTrash
} from 'react-icons/fa';
import './css/Ingredients.css';

const DirectCost = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [ingredients, setIngredients] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [form, setForm] = useState({
    name: '',
    quantity: '',
    unit: '',
    perUnitCost: '',
    totalCost: '',
    vendor: '',
    phone: '',
    email: '',
  });

  // Load ingredients from local storage
  useEffect(() => {
    const saved = localStorage.getItem('ingredients');
    if (saved) setIngredients(JSON.parse(saved));
  }, []);

  // Save ingredients to local storage
  useEffect(() => {
    localStorage.setItem('ingredients', JSON.stringify(ingredients));
  }, [ingredients]);

  // Toggle popup
  const togglePopup = () => {
    setForm({ name: '', quantity: '', unit: '', perUnitCost: '', totalCost: '', vendor: '', phone: '', email: '' });
    setEditingIndex(null);
    setShowPopup(!showPopup);
  };

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedForm = { ...form, [name]: value };

    if (name === 'quantity' || name === 'perUnitCost') {
      const quantity = name === 'quantity' ? parseFloat(value) : parseFloat(form.quantity);
      const perUnitCost = name === 'perUnitCost' ? parseFloat(value) : parseFloat(form.perUnitCost);
      updatedForm.totalCost = (quantity && perUnitCost && !isNaN(quantity) && !isNaN(perUnitCost))
        ? (quantity * perUnitCost).toFixed(2)
        : '';
    }
    setForm(updatedForm);
  };

  // Add or update ingredient
  const handleSubmit = () => {
    if (editingIndex !== null) {
      const updated = [...ingredients];
      updated[editingIndex] = form;
      setIngredients(updated);
    } else {
      setIngredients([...ingredients, form]);
    }
    togglePopup();
  };

  // Edit ingredient
  const handleEdit = (index) => {
    setForm(ingredients[index]);
    setEditingIndex(index);
    setShowPopup(true);
  };

  // Delete ingredient
  const handleDelete = (index) => {
    const updated = ingredients.filter((_, i) => i !== index);
    setIngredients(updated);
  };

  return (
    <div className="container-fluid ingredients-container">
      {/* Header */}
      <div className="rounded-3 p-4 shadow-sm mb-4" style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
        <h4 className="fw-bold mb-1">Direct Cost</h4>
        <p className="text-muted mb-0">
          Easily track directly product cost, monitor spending and make better financial decisions to grow your business
        </p>
      </div>

      {/* Action Bar */}
      <div className="rounded-3 p-3 shadow-sm mb-3 d-flex align-items-center justify-content-between flex-wrap" style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
        <div>
          <span>Direct Costs</span><br />
          <span className="text-muted">Direct Cost Table Of Products</span>
        </div>
        <div className='ingredients-btns mt-2 mt-sm-0'>
          <button className="download-Ingredient-btn">
            <FaDownload className="me-1" /> Download
          </button>
          <button className="Ingredient-btn" onClick={togglePopup}>
            <FaPlus className="me-1" /> Add Ingredient Cost
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="ingredients-table" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#F3F5F6', borderRadius: "10px" }}>
              <th>#</th>
              <th>Item Name</th>
              <th>Quantity</th>
              <th>Measuring Unit</th>
              <th>Per Unit Cost</th>
              <th>Total Cost</th>
              <th>Vendor Name</th>
              <th>Phone Number</th>
              <th>Email Address</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {ingredients.map((item, i) => (
              <tr key={i} style={{ border: 'none' }}>
                <td>{i + 1}</td>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>{item.unit}</td>
                <td>{item.perUnitCost}</td>
                <td>{item.totalCost}</td>
                <td>{item.vendor}</td>
                <td>{item.phone}</td>
                <td>{item.email}</td>
                <td>
                  <FaEdit
                    className="action-icons edit"
                    style={{ cursor: 'pointer', marginRight: '8px' }}
                    onClick={() => handleEdit(i)}
                  />
                  <FaTrash
                    className="action-icons delete"
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleDelete(i)}
                  />
                </td>
              </tr>
            ))}
            {ingredients.length === 0 && (
              <tr style={{ border: 'none' }}>
                <td colSpan="10" className="text-center text-muted py-4">
                  No direct costs added yet. Click "Add Ingredient Cost" to get started!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content animate-popup">
            <h4 className="fw-semibold ms-3">Enter Ingredient Cost Details</h4>
            <p className='ms-3'>Record ingredients cost related to your product's production.</p>
            <div className="add-form">
              <label htmlFor="ingredientName">Ingredient Name</label>
              <input id="ingredientName" className="form-control bg-transparent custom-placeholder" placeholder="Ingredient Name" name="name" value={form.name} onChange={handleChange} />

              <label htmlFor="quantity">Quantity</label>
              <input id="quantity" type="number" className="form-control bg-transparent custom-placeholder" placeholder="Quantity" name="quantity" value={form.quantity} onChange={handleChange} />

              <label htmlFor="measuringUnit">Measuring Unit</label>
              <input id="measuringUnit" className="form-control bg-transparent custom-placeholder" placeholder="Measuring Unit" name="unit" value={form.unit} onChange={handleChange} />

              <label htmlFor="perUnitCost">Per Unit Cost</label>
              <input id="perUnitCost" type="number" className="form-control bg-transparent custom-placeholder" placeholder="Per Unit Cost" name="perUnitCost" value={form.perUnitCost} onChange={handleChange} />

              <label htmlFor="totalCost">Total Cost</label>
              <input id="totalCost" className="form-control bg-transparent custom-placeholder" placeholder="Total Cost" name="totalCost" value={form.totalCost} readOnly />

              <label htmlFor="vendorName">Vendor Name</label>
              <input id="vendorName" className="form-control bg-transparent custom-placeholder" placeholder="Vendor Name" name="vendor" value={form.vendor} onChange={handleChange} />

              <label htmlFor="phoneNumber">Phone Number</label>
              <input id="phoneNumber" type="tel" className="form-control bg-transparent custom-placeholder" placeholder="Phone Number" name="phone" value={form.phone} onChange={handleChange} />

              <label htmlFor="emailAddress">Email Address</label>
              <input id="emailAddress" type="email" className="form-control bg-transparent custom-placeholder" placeholder="Email Address" name="email" value={form.email} onChange={handleChange} />

              <div className="d-flex justify-content-between mt-3">
                <button className="btn btn-secondary" onClick={togglePopup}>Cancel</button>
                <button className="btn btn-dark" onClick={handleSubmit}>Save</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DirectCost;
