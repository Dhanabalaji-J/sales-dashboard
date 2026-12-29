import React, { useEffect, useState } from "react";
import API from "../../services/api";
import "./RecentSales.css";

const RecentSales = ({ days = "30" }) => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true);
    API.get("/sales/recent", { params: { days } })
      .then((res) => { if (active) setSales(res.data); })
      .catch((err) => console.error("Unable to load recent sales:", err))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [days]);

  return <div className="recent-sales" aria-busy={loading}>
    <h2>Recent Sales</h2>
    {loading ? <p className="dashboard-chart-state">Loading recent sales…</p> :
      <table>
        <thead><tr><th>Product</th><th>Category</th><th>Region</th><th>Qty</th><th>Total</th><th>Date</th></tr></thead>
        <tbody>
          {sales.map((sale) => <tr key={sale._id}>
            <td>{sale.productName}</td><td>{sale.category}</td><td>{sale.region}</td><td>{sale.quantity}</td>
            <td>₹{Number(sale.total || 0).toLocaleString("en-IN")}</td>
            <td>{new Date(sale.orderDate || sale.createdAt).toLocaleDateString()}</td>
          </tr>)}
          {!sales.length && <tr><td colSpan="6">No sales in this period.</td></tr>}
        </tbody>
      </table>}
  </div>;
};
export default RecentSales;