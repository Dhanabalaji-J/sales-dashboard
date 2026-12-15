import React from "react";
import SummaryCards from "./SummaryCards";
import CategoryChart from "./CategoryChart";
import RegionChart from "./RegionChart";
import MonthlyChart from "./MonthlyChart";
import RecentSales from "./RecentSales";

const DashboardPage = () => {
  return (
    <div className="dashboard-page">
      <section className="page-intro" aria-labelledby="dashboard-title">
        <div className="page-intro-copy">
          <p className="page-eyebrow">OVERVIEW</p>
          <h1 id="dashboard-title">Sales performance</h1>
          <p>Monitor revenue, orders, and sales trends from one place.</p>
        </div>

        <div className="page-intro-note">
          <span className="page-intro-indicator" aria-hidden="true" />
          Business snapshot
        </div>
      </section>

      <SummaryCards />

      <div className="charts-row">
        <CategoryChart />
        <RegionChart />
      </div>

      <MonthlyChart />

      <RecentSales />
    </div>
  );
};

export default DashboardPage;