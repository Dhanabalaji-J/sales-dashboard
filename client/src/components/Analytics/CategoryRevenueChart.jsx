import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import API from "../../services/api";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const CategoryRevenueChart = () => {
  const { t } = useTranslation();

  const [data, setData] = useState([]);

  const fetchRevenue = async () => {
    try {
      const res = await API.get("/analytics/category-revenue");

      console.log("Category Revenue Response:", res.data);

      const formatted = res.data.map((item) => ({
        category: item._id,
        revenue: item.revenue,
      }));

      console.log("Formatted Data:", formatted);

      setData(formatted);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchRevenue();
  }, []);

  return (
    <div className="chart-card">
      <h2>{t("revenueByCategory")}</h2>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="category" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="revenue"
            fill="#28AFB0"
            radius={[10, 10, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryRevenueChart;