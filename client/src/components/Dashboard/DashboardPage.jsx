import React from "react";
import SummaryCards from "./SummaryCards";
import CategoryChart from "./CategoryChart";
import RegionChart from "./RegionChart";
import MonthlyChart from "./MonthlyChart";
import RecentSales from "./RecentSales";

const DashboardPage = () => {
  return (
    <>
      <SummaryCards />

      <div className="charts-row">
        <CategoryChart />
        <RegionChart />
      </div>

      <MonthlyChart />

      <RecentSales />
    </>
  );
};

export default DashboardPage;