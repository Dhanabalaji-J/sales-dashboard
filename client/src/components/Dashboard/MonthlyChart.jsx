import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import API from "../../services/api";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./MonthlyChart.css";

const MonthlyChart = () => {
  const { t } = useTranslation();

  const [data, setData] = useState([]);

  useEffect(() => {
    fetchMonthlySales();
  }, []);

  const fetchMonthlySales = async () => {
    try {
      const res = await API.get("/dashboard/monthly");

      const formatted = res.data.map((item) => ({
        month: `${item._id.month}/${item._id.year}`,
        sales: item.totalSales,
      }));

      setData(formatted);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="monthly-card">
      <h2>{t("monthlySalesTrend")}</h2>

      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#5c6f73"
          />

          <XAxis
            dataKey="month"
            stroke="#fff"
          />

          <YAxis stroke="#fff" />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="sales"
            stroke="#28AFB0"
            strokeWidth={4}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MonthlyChart;