import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import API from "../../services/api";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
import { Bar } from "react-chartjs-2";
import "./CategoryChart.css";
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function CategoryChart({ days = "30" }) {
  const { t } = useTranslation();
  const [categoryData, setCategoryData] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true);
    API.get("/dashboard/category", { params: { days } })
      .then((res) => { if (active) setCategoryData(res.data); })
      .catch((err) => console.error("Unable to load category sales:", err))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [days]);

  const data = {
    labels: categoryData.map((item) => item._id),
    datasets: [{ label: t("sales"), data: categoryData.map((item) => item.totalSales), backgroundColor: "#28AFB0", borderRadius: 8 }],
  };
  const options = { responsive: true, plugins: { legend: { display: false } } };

  return <div className="chart-card" aria-busy={loading}>
    <h2>{t("salesByCategory")}</h2>
    {loading ? <p className="dashboard-chart-state">Loading category sales…</p> :
      categoryData.length ? <Bar data={data} options={options} /> : <p className="dashboard-chart-state">No sales in this period.</p>}
  </div>;
}
export default CategoryChart;