import React, { useEffect, useState } from "react";
import API from "../../services/api";
import "./RecentSales.css";

const RecentSales = () => {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    fetchRecentSales();
  }, []);

  const fetchRecentSales = async () => {
    try {
      const res = await API.get("/sales/recent");
      setSales(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="recent-sales">
      <h2>Recent Sales</h2>

      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Region</th>
            <th>Qty</th>
            <th>Total</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {sales.map((sale) => (
            <tr key={sale._id}>
              <td>{sale.productName}</td>
              <td>{sale.category}</td>
              <td>{sale.region}</td>
              <td>{sale.quantity}</td>
              <td>₹{sale.total.toLocaleString()}</td>
              <td>
                {new Date(sale.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentSales;