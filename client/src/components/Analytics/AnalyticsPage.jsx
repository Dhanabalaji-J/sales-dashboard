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
      <header className="analytics-heading">
        <div>
          <p className="analytics-eyebrow">PERFORMANCE OVERVIEW</p>
          <h1 className="page-title">Analytics Dashboard</h1>
          <p className="analytics-description">
            Explore revenue, product performance and sales trends in one place.
          </p>
        </div>
        <span className="analytics-live-label">
          <span className="analytics-live-dot" />
          Sales insights
        </span>
      </header>

      <section className="analytics-summary" aria-label="Sales summary">
        <SummaryCards />
      </section>

      <section className="analytics-section analytics-products-section" aria-label="Top selling products">
        <TopProducts />
      </section>

      <section className="analytics-section analytics-revenue-section" aria-label="Revenue by category">
        <CategoryRevenueChart />
      </section>

      <section className="analytics-section analytics-breakdown-section" aria-label="Sales breakdown">
        <div className="analytics-section-heading">
          <h2>Sales breakdown</h2>
          <p>Compare performance across categories and regions.</p>
        </div>
        <div className="charts-row">
          <CategoryChart />
          <RegionChart />
        </div>
      </section>

      <section className="analytics-section analytics-trend-section" aria-label="Monthly sales trend">
        <div className="analytics-section-heading">
          <h2>Monthly performance</h2>
          <p>Track how sales change over time.</p>
        </div>
        <MonthlyChart />
      </section>

      <section className="analytics-section analytics-recent-section" aria-label="Recent sales activity">
        <RecentSales />
      </section>
    </div>
  );
};

export default AnalyticsPage;
