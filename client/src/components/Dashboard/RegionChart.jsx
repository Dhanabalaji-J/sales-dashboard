import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import API from "../../services/api";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./RegionChart.css";

const COLORS = [
  "#28AFB0",
  "#F4D35E",
  "#EE964B",
  "#19647E",
  "#9B5DE5",
];

const RegionChart = () => {
  const { t } = useTranslation();

  const [data, setData] = useState([]);

  useEffect(() => {
    fetchRegionData();
  }, []);

  const fetchRegionData = async () => {
    try {
      const res = await API.get("/dashboard/region");
      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="region-card">
      <h2>{t("salesByRegion")}</h2>

      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={data}
            dataKey="totalSales"
            nameKey="_id"
            outerRadius={100}
            label={false}
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RegionChart;