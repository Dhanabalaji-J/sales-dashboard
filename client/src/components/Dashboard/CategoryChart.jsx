import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import API from "../../services/api";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

import "./CategoryChart.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function CategoryChart() {
  const { t } = useTranslation();

  const [categoryData, setCategoryData] = useState([]);

  useEffect(() => {
    fetchCategorySales();
  }, []);

  const fetchCategorySales = async () => {
    try {
      const res = await API.get("/dashboard/category");
      setCategoryData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const data = {
    labels: categoryData.map((item) => item._id),

    datasets: [
      {
        label: t("sales"),
        data: categoryData.map((item) => item.totalSales),
        backgroundColor: "#28AFB0",
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    <div className="chart-card">
      <h2>{t("salesByCategory")}</h2>

      <Bar data={data} options={options} />
    </div>
  );
}

export default CategoryChart;