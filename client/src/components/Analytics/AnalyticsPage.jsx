import React from "react";

import "./Analytics.css";

import SummaryCards from "../Dashboard/SummaryCards";
import MonthlyChart from "../Dashboard/MonthlyChart";
import RecentSales from "../Dashboard/RecentSales";

import CategoryChart from "../Dashboard/CategoryChart";
import RegionChart from "../Dashboard/RegionChart";

import TopProducts from "./TopProducts";
import CategoryRevenueChart from "./CategoryRevenueChart";

const AnalyticsPage = () => {
  return (
    <div className="analytics-page">

      <h1 className="page-title">Analytics Dashboard</h1>

      {/* Summary Cards */}
      <SummaryCards />
        
        
        <div className="analytics-section">
            <TopProducts />
        </div>
        
        
        <div className="analytics-section">
            <CategoryRevenueChart />
        </div>

      {/* Existing Charts */}
      <div className="charts-row">
        <CategoryChart />
        <RegionChart />
      </div>

      {/* Monthly Trend */}
      <MonthlyChart />

      {/* Recent Sales */}
      <RecentSales />

    </div>
  );
};

export default AnalyticsPage;