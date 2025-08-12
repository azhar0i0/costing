import React, { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import {
    FaHome, FaBoxes, FaCarrot, FaDollarSign,
    FaChartLine, FaFileAlt, FaQuestionCircle, FaAngleDown, FaBars
} from 'react-icons/fa';

// Importing Pages
import './css/DashboardLayout.css';
import DashboardHome from './DashboardHome';
import Products from './Products';
import Ingredients from './Ingredients';
import DirectCost from './DirectCost';
import BusinessCost from './BusinessCost';
import IndirectExpense from './IndirectExpense';
import ProfitAnalysis from './ProfitAnalysis';
import Report from './Report';
// importing img
import dashboardBg from "./css/assists/Dashboard-Background.png";
// import logo
import logo from "./css/assists/LOGO_HERE.png";
// import dashboard icons(svgs)
import Dashboard from './css/assists/Home_Smile.png'

function Help() {
    return <h2>Dashboard Settings Page</h2>;
}

const DashboardLayout = () => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
    const closeSidebar = () => setSidebarOpen(false);

    return (
        <div className="dashboard-container" style={{ backgroundImage: `url(${dashboardBg})` }}>
            {/* Mobile Menu Button */}
            <button className="mobile-menu-btn" onClick={toggleSidebar}>
                <FaBars />
            </button>

            {/* Sidebar */}
            <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
                <div className="flex flex-row" style={{marginBottom:"20px"}}>
                    <img src={logo} alt="" />
                    <div className="dashboard-logo">
                        <h5 style={{ marginBottom: "0" }}>Logo Here</h5>
                        <p style={{ fontSize: "small", color: "#ccc" }}>Cost Management</p>
                    </div>
                </div>

                <ul className="sidebar-menu" onClick={closeSidebar}>
                    <li>
                        <NavLink to="/dashboard/" end className="sidebar-link">
                            <FaHome className="icon" />
                            <div className="flex flex-column">
                                <h5>Dashboard</h5>
                                <p>Overview & Summary</p>
                            </div>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/dashboard/products" className="sidebar-link">
                            <FaBoxes className="icon" />
                            <div className="flex flex-column">
                                <h5>Products CM</h5>
                                <p>Add Products</p>
                            </div>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/dashboard/ingredients" className="sidebar-link">
                            <FaCarrot className="icon" />
                            <div className="flex flex-column">
                                <h5>Ingredients</h5>
                                <p>Cost & Vendor detail</p>
                            </div>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/dashboard/direct-cost" className="sidebar-link">
                            <FaDollarSign className="icon" /><div className="flex flex-column">
                                <h5>Direct Cost</h5>
                                <p>Primary Expense</p>
                            </div>
                        </NavLink>
                    </li>
                    <li>
                        <button
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            className="sidebar-link dropdown-toggle"
                            style={{border:"2px solid rgb(130, 133, 136)"}}
                        >
                            <FaChartLine className="icon" />
                            <div className="flex flex-column">
                                <h5>Indirect Cost</h5>
                                <p>Secondary Expense</p>
                            </div>
                            <FaAngleDown className={`arrow-icon ${dropdownOpen ? 'open' : ''}`} />
                        </button>
                        {dropdownOpen && (
                            <l className="ol-sidebar-submenu">
                                <li>
                                    <NavLink to="/dashboard/business-cost" className="sidebar-sublink">
                                        <div className="flex flex-column">
                                            <h6>Business Cost</h6>
                                        </div>
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/dashboard/indirect-expense" className="sidebar-sublink">
                                        <div className="flex flex-column">
                                            <h6>Indirect Cost</h6>
                                        </div>
                                    </NavLink>
                                </li>
                            </l>
                        )}
                    </li>
                    <li>
                        <NavLink to="/dashboard/profit-analysis" className="sidebar-link">
                            <FaChartLine className="icon" />
                            <div className="flex flex-column">
                                <h5> Profit Analysis</h5>
                                <p>Revenue Evoluation</p>
                            </div>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/dashboard/reports" className="sidebar-link">
                            <FaFileAlt className="icon" />
                            <div className="flex flex-column">
                                <h5>Reports</h5>
                                <p>DAta Summaries</p>
                            </div>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/dashboard/help" className="sidebar-link">
                            <FaQuestionCircle className="icon" />
                            <div className="flex flex-column">
                                <h5>Help</h5>
                                <p>Support & Guidance</p>
                            </div>
                        </NavLink>
                    </li>
                </ul>
            </aside>

            {/* Main Content */}
            <main className="dashboard-content">
                <Routes>
                    <Route path="/" element={<DashboardHome />} />
                    <Route path="products" element={<Products />} />
                    <Route path="ingredients" element={<Ingredients />} />
                    <Route path="direct-cost" element={<DirectCost />} />
                    <Route path="business-cost" element={<BusinessCost />} />
                    <Route path="indirect-expense" element={<IndirectExpense />} />
                    <Route path="profit-analysis" element={<ProfitAnalysis />} />
                    <Route path="reports" element={<Report />} />
                    <Route path="help" element={<Help />} />
                </Routes>
            </main>
        </div>
    );
};

export default DashboardLayout;
