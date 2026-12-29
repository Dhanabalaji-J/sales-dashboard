import React, { useState } from "react";
import SummaryCards from "./SummaryCards";
import CategoryChart from "./CategoryChart";
import RegionChart from "./RegionChart";
import MonthlyChart from "./MonthlyChart";
import RecentSales from "./RecentSales";
import { FaCalendarAlt } from "react-icons/fa";

const DashboardPage = () => {
  const [period, setPeriod] = useState("30");
  const periodLabels = { "7": "Last 7 days", "30": "Last 30 days", "90": "Last 90 days", all: "All time" };

  return (
    <div className="dashboard-page">
      <section className="page-intro" aria-labelledby="dashboard-title">
        <div className="page-intro-copy">
          <p className="page-eyebrow">OVERVIEW</p>
          <h1 id="dashboard-title">Sales performance</h1>
          <p>Monitor revenue, orders, and sales trends from one place.</p>
        </div>
        <div className="dashboard-filter">
          <label htmlFor="dashboard-period"><FaCalendarAlt aria-hidden="true" /> Date range</label>
          <select id="dashboard-period" value={period} onChange={(event) => setPeriod(event.target.value)}>
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
            <option value="all">All time</option>
          </select>
        </div>
      </section>

      <SummaryCards days={period} />
      <div className="charts-row">
        <CategoryChart days={period} />
        <RegionChart days={period} />
      </div>
      <MonthlyChart days={period} />
      <RecentSales days={period} />
    </div>
  );
};

export default DashboardPage;