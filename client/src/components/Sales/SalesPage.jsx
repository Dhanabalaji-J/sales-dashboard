import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import API from "../../services/api";
import "./Sales.css";

import SalesTable from "./SalesTable";
import AddSaleModal from "./AddSaleModal";

const SalesPage = () => {
  const { t } = useTranslation();

  const [sales, setSales] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSale, setSelectedSale] = useState(null);

  const salesPerPage = 5;

  // Fetch Sales
  const fetchSales = async () => {
    try {
      const res = await API.get("/sales");
      setSales(res.data.sales);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  // Delete Sale
  const deleteSale = async (id) => {
    const confirmDelete = window.confirm(
      t("confirmDeleteSale")
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/sales/${id}`);

      alert(t("saleDeleted"));

      fetchSales();
    } catch (err) {
      console.log(err);
      alert(t("deleteFailed"));
    }
  };

  // Edit Sale
  const editSale = (sale) => {
    setSelectedSale(sale);
    setIsOpen(true);
  };

  // Search Filter
  const filteredSales = sales.filter((sale) => {
    const search = searchTerm.toLowerCase();

    return (
      sale.productName.toLowerCase().includes(search) ||
      sale.category.toLowerCase().includes(search) ||
      sale.region.toLowerCase().includes(search)
    );
  });

  // Pagination
  const indexOfLastSale = currentPage * salesPerPage;
  const indexOfFirstSale = indexOfLastSale - salesPerPage;

  const currentSales = filteredSales.slice(
    indexOfFirstSale,
    indexOfLastSale
  );

  const totalPages = Math.ceil(
    filteredSales.length / salesPerPage
  );

  return (
    <>
      <div className="sales-header">
        <h1>{t("salesManagement")}</h1>

        <button
          className="add-btn"
          onClick={() => {
            setSelectedSale(null);
            setIsOpen(true);
          }}
        >
          {t("addSale")}
        </button>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder={t("searchPlaceholder")}
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      <SalesTable
        sales={currentSales}
        deleteSale={deleteSale}
        editSale={editSale}
      />

      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          {t("previous")}
        </button>

        <span>
          {t("page")} {totalPages === 0 ? 0 : currentPage} {t("of")}{" "}
          {totalPages}
        </span>

        <button
          disabled={
            currentPage === totalPages || totalPages === 0
          }
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          {t("next")}
        </button>
      </div>

      <AddSaleModal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          setSelectedSale(null);
        }}
        fetchSales={fetchSales}
        selectedSale={selectedSale}
      />
    </>
  );
};

export default SalesPage;