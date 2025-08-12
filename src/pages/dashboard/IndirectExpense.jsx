import React, { useState, useEffect } from 'react';
import {
    FaPlus, FaDownload, FaSearch, FaPhoneAlt, FaEnvelope, FaEdit, FaTrash,
} from 'react-icons/fa';
import './css/IndirectExpense.css';

const IndirectExpense = () => {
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
                <h4 className="fw-bold mb-1">Indirect Expense</h4>
                <p className="text-muted mb-0">
                    Easily track directly product cost , monitor spending and make better financial decisions to grow your business
                </p>
            </div>

            <div className="rounded-3 p-3 shadow-sm mb-3 d-flex align-items-center justify-content-between" style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
                <div>
                    <span>Indirect Expenses</span><br />
                    <span className="text-muted">Direct Cost Table Of Products</span>
                </div>
                <div className='ingredients-btns'>
                    <button className="download-Ingredient-btn">
                        <FaDownload className="me-1" /> Download
                    </button>
                    <button className="Ingredient-btn" onClick={togglePopup}>
                        <FaPlus className="me-1" /> Add Expense Cost
                    </button>
                </div>
            </div>

            <div className="table-wrapper">
                <table className="ingredients-table table-borderless">
                    <thead>
                        <tr style={{backgroundColor:'#F3F5F6', borderRadius:"10px"}}>
                            <th>#</th>
                            <th>Product Name</th>
                            <th>Cost Allocation</th>
                            <th>Quality Produced</th>
                            <th>labour Hours</th>
                            <th>Total Labour Hrs</th>
                            <th>Direct Cost</th>
                            <th>Overhead Rte</th>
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
                <div className="indirect-popup-overlay">
                    <div className="indirect-popup-card">
                        <div  className='indirect-popup-heading'>
                        <h5 className="popup-title text-black">Enter In-Direct Cost Details</h5>
                        <p className="popup-subtitle">Record direct costs related to your product’s production</p>
                        </div>
                        <div className="popup-form">
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="e.g. Electricity"
                            />
                            <select name="quantity" value={form.quantity} onChange={handleChange}>
                                <option value="">Select Expense category</option>
                                <option value="Fixed">Fixed</option>
                                <option value="Variable">Variable</option>
                            </select>
                            <input
                                type="number"
                                name="perUnitCost"
                                value={form.perUnitCost}
                                onChange={handleChange}
                                placeholder="Write total cost"
                            />
                            <select name="unit" value={form.unit} onChange={handleChange}>
                                <option value="">Select cost type period</option>
                                <option value="Annually">Annually</option>
                                <option value="Monthly">Monthly</option>
                            </select>

                            <div className="popup-actions">
                                <button className="draft-btn" onClick={togglePopup}>Draft</button>
                                <button className="save-btn" onClick={handleSubmit}>Save</button>
                            </div>
                        </div>
                    </div>
                </div>

            )}
        </div>
    );
};

export default IndirectExpense;
