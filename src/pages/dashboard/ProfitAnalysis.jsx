import React, { useState } from 'react';
import './css/ProfitAnalysis.css';
import { FaSearch } from "react-icons/fa";

const ProfitAnalysis = () => {
    const [products, setProducts] = useState([
        {
            name: 'Cake',
            sellingPrice: 0,
            fixedCost: 1500,
            variableCost: 2.5,
            totalCost: 1520.25,
            contributionMargin: -2.5,
        },
        {
            name: 'Cake',
            sellingPrice: 0,
            fixedCost: 1500,
            variableCost: 2.5,
            totalCost: 1520.25,
            contributionMargin: -2.5,
        },
        {
            name: 'Cake',
            sellingPrice: 0,
            fixedCost: 1500,
            variableCost: 2.5,
            totalCost: 1520.25,
            contributionMargin: -2.5,
        },
        {
            name: 'Cake',
            sellingPrice: 0,
            fixedCost: 1500,
            variableCost: 2.5,
            totalCost: 1520.25,
            contributionMargin: -2.5,
        },
    ]);

    const [selectedProduct, setSelectedProduct] = useState('Cake');
    const [salePrice, setSalePrice] = useState('');

    return (
        <div className="container-fluid ingredients-container">
            <div className="rounded-3 p-4 shadow-sm mb-4" style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
                <h4 className="fw-bold mb-1">Profit Analysis</h4>
                <p className="text-muted mb-0">
                    Track and allocate indirect expenses—such as rent, utilities, and admin costs—to gain a clearer view of your overall profitability.
                </p>
            </div>

            <div className="rounded-3 p-3 shadow-sm mb-3" style={{ backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
                <div className="profit-inputs w-50 justify-content-between">
                    <div className="flex">
                        <h6>Select Product Name</h6>
                        <select value={selectedProduct} onChange={(e) => setSelectedProduct(e.target.value)} style={{ width: "200px",backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}>
                            <option value="Cake">Cake</option>
                            <option value="Bread">Bread</option>
                        </select>
                    </div>

                    <div className="flex">
                        <h6>Estimated price</h6>
                        <input
                            type="number"
                            placeholder="Enter sale price"
                            value={salePrice}
                            onChange={(e) => setSalePrice(e.target.value)}
                            style={{ width: "180px",backgroundColor: "#EFF0F14D", border: "1px solid #ccc" }}
                        />
                    </div>

                    <button className="save-btn">Save</button>
                </div>

                <div className="search-container">
                    <FaSearch className="custom-search-icon" />
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search product name or ID"
                    />
                </div>
            </div>

            <div className="table-wrapper">
                <table className="ingredients-table">
                    <thead>
                        <tr style={{backgroundColor:'#F3F5F6', borderRadius:"10px"}}>
                            <th>Product</th>
                            <th>Selling Price <br /> <span>per unit</span></th>
                            <th>Fixed Cost Price <br /> <span>per unit</span></th>
                            <th>Variable Cost <br /> <span>per unit</span></th>
                            <th>Total Cost <br /> <span>per unit</span></th>
                            <th>Contribution Margin <br /> <span>per unit</span></th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((prod, idx) => (
                            <tr key={idx}>
                                <td>{prod.name}</td>
                                <td>${prod.sellingPrice}/00</td>
                                <td>${prod.fixedCost}.00</td>
                                <td>${prod.variableCost}</td>
                                <td>${prod.totalCost}</td>
                                <td>$ {prod.contributionMargin}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProfitAnalysis;