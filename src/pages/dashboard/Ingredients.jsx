import React, { useState, useEffect } from 'react';
import {
  FaPlus, FaDownload, FaSearch, FaPhoneAlt, FaEnvelope, FaEdit, FaTrash,
} from 'react-icons/fa';
import './css/Ingredients.css';

const Ingredients = () => {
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

  useEffect(() => {
    const saved = localStorage.getItem('ingredients');
    if (saved) setIngredients(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('ingredients', JSON.stringify(ingredients));
  }, [ingredients]);

  const togglePopup = () => {
    setForm({ name: '', quantity: '', unit: '', perUnitCost: '', totalCost: '', vendor: '', phone: '', email: '' });
    setEditingIndex(null);
    setShowPopup(!showPopup);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedForm = {
      ...form,
      [name]: value,
    };

    if (name === 'quantity' || name === 'perUnitCost') {
      const quantity = name === 'quantity' ? value : form.quantity;
      const perUnitCost = name === 'perUnitCost' ? value : form.perUnitCost;
      updatedForm.totalCost = quantity && perUnitCost ? quantity * perUnitCost : '';
    }
    setForm(updatedForm);
  };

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

  const handleEdit = (index) => {
    setForm(ingredients[index]);
    setEditingIndex(index);
    setShowPopup(true);
  };

  const handleDelete = (index) => {
    const updated = ingredients.filter((_, i) => i !== index);
    setIngredients(updated);
  };

  return (
    <div className="container-fluid ingredients-container">
      <div className="rounded-3 p-4 shadow-sm mb-4" style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
        <h4 className="fw-bold mb-1">Cost & Vendor Detail</h4>
        <p className="text-muted mb-0">
          Track Product Costs and Vendor Details to Control Your Budget and Boost Profitability.
        </p>
      </div>

      <div className="rounded-3 p-3 shadow-sm mb-3 d-flex align-items-center justify-content-between" style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
        <div>
          <span>Ingredients</span><br />
          <span className="text-muted">Cost of ingredients & vendors detail</span>
        </div>
        <div className='ingredients-btns'>
          <button className="download-Ingredient-btn">
            <FaDownload className="me-1" /> Download
          </button>
          <button className="Ingredient-btn" onClick={togglePopup}>
            <FaPlus className="me-1" /> Add Ingredient Cost
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="ingredients-table">
          <thead>
            <tr style={{backgroundColor:'#F3F5F6', borderRadius:"10px"}}>
              <th>#</th>
              <th>Ingredient</th>
              <th>Qty</th>
              <th>Unit</th>
              <th>Per Unit</th>
              <th>Total</th>
              <th>Vendor</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {ingredients.map((item, i) => (
              <tr key={i}>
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
                  <FaEdit className="action-icons edit" onClick={() => handleEdit(i)} />
                  <FaTrash className="action-icons delete" onClick={() => handleDelete(i)} />
                </td>
              </tr>
            ))}
            {/* Display message if no ingredients are added */}
            {ingredients.length === 0 && (
              <tr>
                <td colSpan="10" className="text-center text-muted py-4">No direct costs added yet. Click "Add Indirect Cost" to get started!</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content animate-popup">
            <h4 className="fw-semibold ms-3">Enter Ingredient Cost Details</h4>
            <p className='ms-3'>Record ingredients cost related to your product's preduction.</p>
            <div className="add-form">
              <span>Ingredient Name</span>
              <input className="form-control bg-transparent custom-placeholder" placeholder="Ingredient Name" name="name" value={form.name} onChange={handleChange} />
              <span>Quantity</span>
              <input className="form-control bg-transparent custom-placeholder" placeholder="Quantity" name="quantity" value={form.quantity} onChange={handleChange} />
              <span>Measuring Unit</span>
              <input className="form-control bg-transparent custom-placeholder" placeholder="Measuring Unit" name="unit" value={form.unit} onChange={handleChange} />
              <span>Per Unit Cost</span>
              <input className="form-control bg-transparent custom-placeholder" placeholder="Per Unit Cost" name="perUnitCost" value={form.perUnitCost} onChange={handleChange} />
              <span>Total Cost</span>
              <input className="form-control bg-transparent custom-placeholder" placeholder="Total Cost" name="totalCost" value={form.totalCost} readOnly />
              <span>Vendor Name</span>
              <input className="form-control bg-transparent custom-placeholder" placeholder="Vendor Name" name="vendor" value={form.vendor} onChange={handleChange} />
              <span>Phone Number</span>
              <input className="form-control bg-transparent custom-placeholder" placeholder="Phone Number" name="phone" value={form.phone} onChange={handleChange} />
              Email Address
              <input className="form-control bg-transparent custom-placeholder" placeholder="Email Address" name="email" value={form.email} onChange={handleChange} />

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

export default Ingredients;
