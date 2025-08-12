import React, { useState } from "react";
import "./css/DashboardHome.css";
import {
    FaDollarSign,
    FaMoneyBillWave,
    FaChartLine,
    FaFilePdf,
    FaWallet,
    FaHandHoldingUsd,
    FaMoneyCheckAlt,
} from "react-icons/fa";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import "chart.js/auto";

const DashboardHome = () => {
    const [costData] = useState({
        totalProduction: 3080.5,
        totalDirect: 3080.5,
        totalIndirect: 3080.5,
        averageCost: 3080.5,
        contributionMargin: 3080.5,
        profitMargin: 3080.5,
    });

    const chartData = {
        labels: [
            "Cost per Unit",
            "Direct Cost",
            "Variable Cost",
            "Indirect Cost",
            "Breakeven Value",
        ],
        datasets: [
            {
                data: [50, 150, 100, 200, 600],
                backgroundColor: "#2F3A4A",
                borderRadius: 4,
                barThickness: 20,
            },
        ],
    };

    const chartOptions = {
        indexAxis: "y",
        responsive: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                enabled: true,
                callbacks: {
                    label: (context) => context.raw,
                },
            },
        },
        scales: {
            x: {
                reverse: true,
                grid: {
                    drawTicks: false,
                    color: "#ccc",
                    borderDash: [4, 4],
                },
                ticks: {
                    color: "#666",
                },
            },
            y: {
                grid: {
                    display: false,
                },
                ticks: {
                    color: "#666",
                    crossAlign: "far",
                },
            },
        },
    };

    const doughnutData = {
        labels: ["Direct Costs", "Additional", "Overhead", "Electricity", "Rent"],
        datasets: [
            {
                data: [40, 20, 15, 10, 15],
                backgroundColor: ["#3E7DFF", "#1A2B3C", "#9BBCFF", "#50C6B4", "#FF6B8A"],
                borderWidth: 4,
                borderColor: "#fff",
                hoverOffset: 8,
            },
        ],
    };

    const doughnutOptions = {
        cutout: "65%",
        plugins: {
            legend: {
                position: "bottom",
                labels: {
                    boxWidth: 15,
                    padding: 20,
                },
            },
        },
    };

    // Break-even chart data
    const breakEvenData = {
        labels: ["0", "20", "40", "60", "80", "100"],
        datasets: [
            {
                label: "Total Revenue",
                data: [0, 400, 800, 1200, 1600, 2000],
                borderColor: "#3E7DFF",
                backgroundColor: "transparent",
                borderWidth: 2,
                tension: 0.2,
            },
            {
                label: "Total Cost",
                data: [500, 900, 1200, 1500, 1800, 2100],
                borderColor: "#FF6B8A",
                backgroundColor: "transparent",
                borderWidth: 2,
                tension: 0.2,
            },
        ],
    };

    const breakEvenOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: "bottom",
            },
            tooltip: {
                mode: "index",
                intersect: false,
            },
        },
        interaction: {
            mode: "nearest",
            axis: "x",
            intersect: false,
        },
        scales: {
            x: {
                title: {
                    display: true,
                    text: "Units Sold",
                },
                grid: {
                    color: "#ccc",
                    borderDash: [4, 4],
                },
            },
            y: {
                title: {
                    display: true,
                    text: "Amount ($)",
                },
                grid: {
                    color: "#ccc",
                    borderDash: [4, 4],
                },
            },
        },
    };

    return (
        <div className="dashboard-home">
            <div className="header">
                <div>
                    <h2>Dashboard</h2>
                    <p>Simplify Your Costing — From Ingredient to Profit.</p>
                </div>
                <button className="download-btn">
                    <FaFilePdf className="icon" />
                    Download PDF
                </button>
            </div>

            {/* cards */}
            <div className="summary-cards">
                <div className="card d-flex">
                    <div className="amount-dashboard">
                        <h5>Total Production Cost</h5>
                        <div className="amount-profit-card d-flex mt-4">
                            <h3>${costData.totalProduction}</h3>
                            <span className="down ms-3 mt-1">▼ 1.24%</span>
                        </div>
                    </div>
                    <FaDollarSign className="dasboard-cards-icons" />
                </div>

                <div className="card" style={{ borderLeft: "5px solid Violet" }}>
                    <div className="amount-dashboard">
                        <h5>Total Direct Cost</h5>
                        <div className="amount-profit-card d-flex mt-4">
                            <h3>${costData.totalDirect}</h3>
                            <span className="up  ms-3 mt-1">▲ 1.58%</span>
                        </div>
                    </div>
                    <FaMoneyBillWave className="dasboard-cards-icons" />
                </div>

                <div className="card" style={{ borderLeft: "5px solid purple" }}>
                    <div className="amount-dashboard">
                        <h5>Total In-Direct Cost</h5>
                        <div className="amount-profit-card d-flex mt-4">
                            <h3>${costData.totalIndirect}</h3>
                            <span className="down ms-3 mt-1">▼ 1.24%</span>
                        </div>
                    </div>
                    <FaChartLine className="dasboard-cards-icons" />
                </div>
                <div className="card" style={{ borderLeft: "5px solid orange" }}>
                    <div className="amount-dashboard">
                        <h5>Average Cost Per Unit</h5>
                        <div className="amount-profit-card d-flex mt-4">
                            <h3>${costData.averageCost}</h3>
                            <span className="up  ms-3 mt-1">▲ 1.68%</span>
                        </div>
                    </div>
                    <FaMoneyCheckAlt className="dasboard-cards-icons" />
                </div>
                <div className="card" style={{ borderLeft: "5px solid green" }}>
                    <div className="amount-dashboard">
                        <h5>Total Contribution Margin</h5>
                        <div className="amount-profit-card d-flex mt-4">
                            <h3>${costData.contributionMargin}</h3>
                            <span className="up  ms-3 mt-1">▲ 1.68%</span>
                        </div>
                    </div>
                    <FaWallet className="dasboard-cards-icons" />
                </div>
                <div className="card" style={{ borderLeft: "5px solid #006400" }}>
                    <div className="amount-dashboard">
                        <h5>Profit Margin</h5>
                        <div className="amount-profit-card d-flex mt-4">
                            <h3>${costData.profitMargin}</h3>
                            <span className="up  ms-3 mt-1">▲ 1.68%</span>
                        </div>
                    </div>
                    <FaHandHoldingUsd className="dasboard-cards-icons" />
                </div>
            </div>

            <div className="flex">
                <div className="charts-row">
                    <div className="chart-card">
                        <h4 style={{ marginBottom: "0" }}>Cost Breakdown Summary</h4>
                        <p style={{ color: "black" }}>Total Units: 3 | Hover or tap for details</p>
                        <Doughnut data={doughnutData} options={doughnutOptions} />
                    </div>
                    <div className="chart-card">
                        <h4>Cost Components per Unit</h4>
                        <Bar data={chartData} options={chartOptions} />
                    </div>
                </div>

                <div className="chart-card">
                    <h4>Break-Even Analysis</h4>
                    <p style={{ color: "black" }}>Total Units: 3 | Hover or tap for details</p>
                    <Line data={breakEvenData} options={breakEvenOptions} />
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;

