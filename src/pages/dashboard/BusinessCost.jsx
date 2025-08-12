import React, { useState, useEffect } from 'react';
import {
  FaPlus, FaDownload, FaSearch, FaPhoneAlt, FaEnvelope, FaEdit, FaTrash,
} from 'react-icons/fa';
import './css/BusinessCost.css';

const BusinessCost = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [ingredients, setIngredients] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [form, setForm] = useState({
    name: '',
    ExpenseCategory: '',
    CostPeriod: '',
    TotalAmount: '',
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
    setForm({ name: '', ExpenseCategory: '', CostPeriod: '', TotalAmount: '', vendor: '', phone: '', email: '' });
    setEditingIndex(null);
    setShowPopup(!showPopup);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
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
      <div className="rounded-3 p-4 shadow-sm mb-4" style={{backgroundColor:"#EFF0F14D", border:"1px solid #ccc"}}>
        <h4 className="fw-bold mb-1">Indirect Cost</h4>
        <p className="text-muted mb-0">
          Easily track directly product cost, monitor spending and make better financial decisions to grow your business
        </p>
      </div>

      <div className="rounded-3 p-3 shadow-sm mb-3 d-flex align-items-center justify-content-between" style={{backgroundColor:"#EFF0F14D", border:"1px solid #ccc"}}>
        <div>
          <span>Business Costs</span><br />
          <span className="text-muted">Direct Cost Table Of Products</span>
        </div>
        <div className='ingredients-btns'>
          <button className="download-Ingredient-btn">
            <FaDownload className="me-1" /> Download
          </button>
          <button className="Ingredient-btn" onClick={togglePopup}>
            <FaPlus className="me-1" /> Add Business Cost
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="ingredients-table">
          <thead>
            <tr style={{backgroundColor:'#F3F5F6', borderRadius:"10px"}}>
              <th>#</th>
              <th>Cost Name</th>
              <th>Expense category</th>
              <th>Cost Period</th>
              <th>Total Amount</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {ingredients.map((item, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{item.name}</td>
                <td>{item.ExpenseCategory}</td>
                <td>{item.CostPeriod}</td>
                <td>{item.TotalAmount}</td>
                <td>
                  <FaEdit className="action-icons edit" onClick={() => handleEdit(i)} />
                  <FaTrash className="action-icons delete" onClick={() => handleDelete(i)} />
                </td>
              </tr>
            ))}
            {/* Display message if no ingredients are added */}
            {ingredients.length === 0 && (
                <tr>
                    <td colSpan="10" className="text-center text-muted py-4">No direct costs added yet. Click "Add Business Cost" to get started!</td>
                </tr>
            )}
          </tbody>
        </table>
      </div>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content animate-popup">
            <h4 className="fw-semibold ms-3">Enter Ingredient Cost Details</h4>
            <p className='ms-3'>Record ingredients cost related to your product's production.</p>
            <div className="add-form">
                <span>Ingredient Name</span>
              <input className="form-control bg-transparent custom-placeholder" placeholder="Ingredient Name" name="name" value={form.name} onChange={handleChange} />
              <span>Expense Category</span>
              <input className="form-control bg-transparent custom-placeholder" placeholder="Expense Category" name="ExpenseCategory" value={form.ExpenseCategory} onChange={handleChange} />
              <span>Cost Period</span>
              <input className="form-control bg-transparent custom-placeholder" placeholder="Cost Period" name="CostPeriod" value={form.CostPeriod} onChange={handleChange} />
              <span>Total Amount</span>
              <input className="form-control bg-transparent custom-placeholder" placeholder="Total Amount" name="TotalAmount" value={form.TotalAmount} onChange={handleChange} />
              
              <div className="d-flex justify-content-between mt-3">
                <button className="draft-btn " onClick={togglePopup}>Cancel</button>
                <button className="save-btn" onClick={handleSubmit}>Save</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BusinessCost;