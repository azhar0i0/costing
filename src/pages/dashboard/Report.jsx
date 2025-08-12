import React, { useState } from 'react';
import { FaSearch, FaFilter, FaDownload, FaUndo } from 'react-icons/fa';
import './css/Report.css';

const Report = () => {
  const [search, setSearch] = useState('');
  const [product, setProduct] = useState('All Products');
  const [costType, setCostType] = useState('All type');

  const data = [
    { name: 'Cake', totalCost: '$0/00', fixedCost: '-', variableCost: '$2.5', date: 'June 27, 2025' },
    { name: 'Cake', totalCost: '$0/00', fixedCost: '$1500.00', variableCost: '-', date: 'June 27, 2025' },
    { name: 'Cake', totalCost: '$0/00', fixedCost: '-', variableCost: '$2.5', date: 'June 27, 2025' },
    { name: 'Cake', totalCost: '$0/00', fixedCost: '$1500.00', variableCost: '-', date: 'June 27, 2025' },
  ];

  return (
    <div className="container-fluid">
      <div className="rounded-3 p-4 shadow-sm mb-4" style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
        <h4 className="fw-bold mb-1">Reports</h4>
        <p className="text-muted mb-0">Search and download report of any product</p>
      </div>

      <div className="rounded-3 p-3 shadow-sm mb-3" style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
        <div className="search-container mt-0">
          <FaSearch className="custom-search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search product name or ID"
          />
        </div>

        <div className="report-filters">
          <div className="filter-group">
            <label>Time Period</label>
            <div className="fake-date-picker">May 29, 2025 - Jun 28, 2025</div>
          </div>
          <div className="filter-group">
            <label>Product Name</label>
            <select value={product} onChange={(e) => setProduct(e.target.value)} style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
              <option>All Products</option>
              <option>Cake</option>
              <option>Bread</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Cost Type</label>
            <select value={costType} onChange={(e) => setCostType(e.target.value)} style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
              <option>All type</option>
              <option>Fixed</option>
              <option>Variable</option>
            </select>
          </div>

          <button className="apply-btn"><FaFilter className="me-1" /> Apply Filters</button>
          <button className="reset-btn"><FaUndo /></button>
          <button className="save-filter-btn"><FaFilter className="me-1" /> Save filter</button>
        </div>
      </div>

      <table className="report-table">
        <thead>
          <tr style={{backgroundColor:'#F3F5F6', borderRadius:"10px"}}>
            <th>Product</th>
            <th>Total Cost</th>
            <th>Fixed Cost</th>
            <th>Variable Cost</th>
            <th>Last Updated</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, i) => (
            <tr key={i}>
              <td>{item.name}</td>
              <td>{item.totalCost}</td>
              <td>{item.fixedCost}</td>
              <td>{item.variableCost}</td>
              <td>{item.date}</td>
              <td><FaDownload /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Report;  