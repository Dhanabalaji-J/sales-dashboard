import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import API from "../../services/api";

const TopProducts = () => {
  const { t } = useTranslation();

  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/analytics/top-products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="top-products">
      <h2>{t("topSellingProducts")}</h2>

      <table>
        <thead>
          <tr>
            <th>{t("product")}</th>
            <th>{t("revenue")}</th>
            <th>{t("quantitySold")}</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product._id}>
              <td>{product._id}</td>
              <td>₹{product.totalRevenue.toLocaleString()}</td>
              <td>{product.totalQuantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TopProducts;