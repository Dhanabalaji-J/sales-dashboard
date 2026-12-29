import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import API from "../../services/api";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import "./MonthlyChart.css";

const MonthlyChart = ({ days = "30" }) => {
  const { t } = useTranslation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true);
    API.get("/dashboard/monthly", { params: { days } })
      .then((res) => {
        const formatted = res.data.map((item) => ({
          month: `${item._id.month}/${item._id.year}`,
          sales: item.totalSales,
        }));
        if (active) setData(formatted);
      })
      .catch((err) => console.error("Unable to load monthly sales:", err))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [days]);

  return <div className="monthly-card" aria-busy={loading}>
    <h2>{t("monthlySalesTrend")}</h2>
    {loading ? <p className="dashboard-chart-state">Loading sales trend…</p> :
      data.length ? <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#5c6f73" />
          <XAxis dataKey="month" stroke="currentColor" />
          <YAxis stroke="currentColor" />
          <Tooltip />
          <Line type="monotone" dataKey="sales" stroke="#28AFB0" strokeWidth={4} />
        </LineChart>
      </ResponsiveContainer> : <p className="dashboard-chart-state">No sales in this period.</p>}
  </div>;
};
export default MonthlyChart;