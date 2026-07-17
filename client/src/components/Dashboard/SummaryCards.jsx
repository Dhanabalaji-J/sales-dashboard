import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import API from "../../services/api";

import { FaIndianRupeeSign } from "react-icons/fa6";
import { FiShoppingBag } from "react-icons/fi";
import { AiOutlineBarChart } from "react-icons/ai";

import "./SummaryCards.css";

function SummaryCards() {
  const { t } = useTranslation();

  const [summary, setSummary] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    averageOrderValue: 0,
  });

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await API.get("/dashboard/summary");
        setSummary(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchSummary();
  }, []);

  const cards = [
    {
      title: t("totalRevenue"),
      value: `₹${summary.totalRevenue.toLocaleString()}`,
      icon: <FaIndianRupeeSign />,
      color: "#28AFB0",
    },
    {
      title: t("totalOrders"),
      value: summary.totalOrders,
      icon: <FiShoppingBag />,
      color: "#F4D35E",
    },
    {
      title: t("averageOrder"),
      value: `₹${summary.averageOrderValue.toLocaleString()}`,
      icon: <AiOutlineBarChart />,
      color: "#EE964B",
    },
  ];

  return (
    <div className="summary-grid">
      {cards.map((card, index) => (
        <div
          key={index}
          className="summary-card"
          style={{ borderTop: `5px solid ${card.color}` }}
        >
          <div className="card-top">
            <div
              className="card-icon"
              style={{ backgroundColor: card.color }}
            >
              {card.icon}
            </div>

            <h3>{card.title}</h3>
          </div>

          <h2>{card.value}</h2>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;