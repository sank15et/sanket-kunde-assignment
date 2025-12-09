// src/App.js
import { useState, useEffect } from "react";
import axios from "axios";

import Sidebar from "./Component/Sidebar";
import SearchBar from "./Component/SearchBar";
import SummaryCards from "./Component/SummaryCards";
import FiltersRow from "./Component/FiltersRow";
import TransactionTable from "./Component/TransactionTable";
import Pagination from "./Component/Pagination";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000";

function App() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState("date_desc");
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);

  const pageSize = 10;

  const fetchData = async () => {
    try {
      const params = { search, sort, page, ...filters };
      const res = await axios.get(`${API_BASE}/api/sales`, { params });
      setRows(res.data.data);
      setTotal(res.data.total);
    } catch (err) {
      console.error("API Error:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [search, filters, sort, page]);

  return (
    <div className="d-flex">
      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div className="flex-grow-1 bg-light" style={{ minHeight: "100vh" }}>
        <div className="container-fluid py-3">

          {/* Header row: title + search */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="mb-0">Sales Management System</h4>
            <div style={{ width: "320px" }}>
              <SearchBar value={search} onChange={setSearch} />
            </div>
          </div>

          {/* Summary cards */}
          <SummaryCards rows={rows} />

          {/* Filters row (region, gender, age, category, payment, sort) */}
          <FiltersRow
            filters={filters}
            onChange={setFilters}
            sort={sort}
            onSortChange={setSort}
          />

          {/* Table + pagination */}
          <TransactionTable rows={rows} />

          <div className="d-flex justify-content-center">
            <Pagination
              page={page}
              totalPages={Math.ceil(total / pageSize)}
              onPageChange={setPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
