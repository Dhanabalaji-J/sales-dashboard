import React from "react";

const SalesTable = ({ sales, deleteSale, editSale }) => {
  return (
    <div className="sales-table">
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Region</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {sales.map((sale) => (
            <tr key={sale._id}>
              <td>{sale.productName}</td>
              <td>{sale.category}</td>
              <td>{sale.region}</td>
              <td>{sale.quantity}</td>
              <td>₹{sale.price.toLocaleString()}</td>
              <td>₹{sale.total.toLocaleString()}</td>

              <td>
                <button className="edit-btn"
                onClick={() => editSale(sale)}>
                  Edit
                </button>

                <button 
                className="delete-btn"
                onClick={() => deleteSale(sale._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SalesTable;