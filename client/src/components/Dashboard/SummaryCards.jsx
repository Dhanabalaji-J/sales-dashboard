import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import API from "../../services/api";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { FiShoppingBag } from "react-icons/fi";
import { AiOutlineBarChart } from "react-icons/ai";
import "./SummaryCards.css";

function SummaryCards({ days = "30" }) {
  const { t } = useTranslation();
  const [summary, setSummary] = useState({ totalRevenue: 0, totalOrders: 0, averageOrderValue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchSummary = async () => {
      setLoading(true);
      try {
        const res = await API.get("/dashboard/summary", { params: { days } });
        if (active) setSummary(res.data);
      } catch (err) {
        console.error("Unable to load dashboard summary:", err);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchSummary();
    return () => { active = false; };
  }, [days]);

  const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
  const cards = [
    { title: t("totalRevenue"), value: money(summary.totalRevenue), icon: <FaIndianRupeeSign />, color: "#28AFB0" },
    { title: t("totalOrders"), value: Number(summary.totalOrders || 0).toLocaleString("en-IN"), icon: <FiShoppingBag />, color: "#F4D35E" },
    { title: t("averageOrder"), value: money(summary.averageOrderValue), icon: <AiOutlineBarChart />, color: "#EE964B" },
  ];

  return (
    <div className="summary-grid" aria-busy={loading}>
      {cards.map((card) => (
        <div key={card.title} className="summary-card" style={{ borderTop: `5px solid ${card.color}` }}>
          <div className="card-top">
            <div className="card-icon" style={{ backgroundColor: card.color }}>{card.icon}</div>
            <h3>{card.title}</h3>
          </div>
          <h2>{loading ? "—" : card.value}</h2>
        </div>
      ))}
    </div>
  );
}
export default SummaryCards;