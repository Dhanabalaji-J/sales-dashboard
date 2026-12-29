import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import API from "../../services/api";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import "./RegionChart.css";
const COLORS = ["#28AFB0", "#F4D35E", "#EE964B", "#19647E", "#9B5DE5"];

const RegionChart = ({ days = "30" }) => {
  const { t } = useTranslation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true);
    API.get("/dashboard/region", { params: { days } })
      .then((res) => { if (active) setData(res.data); })
      .catch((err) => console.error("Unable to load regional sales:", err))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [days]);

  return <div className="region-card" aria-busy={loading}>
    <h2>{t("salesByRegion")}</h2>
    {loading ? <p className="dashboard-chart-state">Loading regional sales…</p> :
      data.length ? <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie data={data} dataKey="totalSales" nameKey="_id" outerRadius={100} label={false}>
            {data.map((entry, index) => <Cell key={entry._id || index} fill={COLORS[index % COLORS.length]} />)}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer> : <p className="dashboard-chart-state">No sales in this period.</p>}
  </div>;
};
export default RegionChart;