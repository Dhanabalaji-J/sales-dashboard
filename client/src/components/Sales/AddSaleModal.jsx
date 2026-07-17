import React, { useState, useEffect } from "react";
import API from "../../services/api";
import "./Sales.css";

const AddSaleModal = ({
  isOpen,
  onClose,
  fetchSales,
  selectedSale,
}) => {
  const [formData, setFormData] = useState({
    productName: "",
    category: "",
    region: "",
    quantity: "",
    price: "",
    orderDate: "",
  });

  useEffect(() => {
    if (selectedSale) {
      setFormData({
        productName: selectedSale.productName,
        category: selectedSale.category,
        region: selectedSale.region,
        quantity: selectedSale.quantity,
        price: selectedSale.price,
        orderDate: selectedSale.orderDate
          ? selectedSale.orderDate.substring(0, 10)
          : "",
      });
    } else {
      setFormData({
        productName: "",
        category: "",
        region: "",
        quantity: "",
        price: "",
        orderDate: "",
      });
    }
  }, [selectedSale]);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedSale) {
        // Update Sale
        await API.put(`/sales/${selectedSale._id}`, formData);
        alert("Sale Updated Successfully!");
      } else {
        // Create Sale
        await API.post("/sales", formData);
        alert("Sale Added Successfully!");
      }

      await fetchSales();

      setFormData({
        productName: "",
        category: "",
        region: "",
        quantity: "",
        price: "",
        orderDate: "",
      });

      onClose();
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{selectedSale ? "Edit Sale" : "Add New Sale"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="productName"
            placeholder="Product Name"
            value={formData.productName}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="region"
            placeholder="Region"
            value={formData.region}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={formData.quantity}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="orderDate"
            value={formData.orderDate}
            onChange={handleChange}
          />

          <div className="modal-buttons">
            <button
              type="button"
              onClick={onClose}
              className="cancel-btn"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
            >
              {selectedSale ? "Update Sale" : "Save Sale"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSaleModal;