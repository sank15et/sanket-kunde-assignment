// src/Component/FiltersRow.js
export default function FiltersRow({ filters, onChange, sort, onSortChange }) {
  const update = (key, val) => {
    onChange({ ...filters, [key]: val });
  };

  return (
    <div className="row g-2 align-items-end mb-3">

      {/* Region */}
      <div className="col-md-2">
        <label className="form-label small">Customer Region</label>
        <select
          className="form-select"
          onChange={(e) => update("region", e.target.value)}
        >
          <option value="">All</option>
          <option value="North">North</option>
          <option value="South">South</option>
          <option value="East">East</option>
          <option value="West">West</option>
        </select>
      </div>

      {/* Gender */}
      <div className="col-md-2">
        <label className="form-label small">Gender</label>
        <select
          className="form-select"
          onChange={(e) => update("gender", e.target.value)}
        >
          <option value="">All</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>

      {/* Age */}
      <div className="col-md-2">
        <label className="form-label small">Age Range</label>
        <div className="d-flex gap-1">
          <input
            type="number"
            className="form-control"
            placeholder="Min"
            onChange={(e) => update("ageMin", e.target.value)}
          />
          <input
            type="number"
            className="form-control"
            placeholder="Max"
            onChange={(e) => update("ageMax", e.target.value)}
          />
        </div>
      </div>

      {/* Product Category */}
      <div className="col-md-2">
        <label className="form-label small">Product Category</label>
        <select
          className="form-select"
          onChange={(e) => update("category", e.target.value)}
        >
          <option value="">All</option>
          <option value="Clothing">Clothing</option>
          <option value="Electronics">Electronics</option>
          <option value="Groceries">Groceries</option>
          
        </select>
      </div>

      {/* Payment Method */}
      <div className="col-md-2">
        <label className="form-label small">Payment Method</label>
        <select
          className="form-select"
          onChange={(e) => update("paymentMethod", e.target.value)}
        >
          <option value="">All</option>
          <option value="UPI">UPI</option>
          <option value="Card">Card</option>
          <option value="Cash">Cash</option>
        </select>
      </div>

      {/* Sort by */}
      <div className="col-md-2">
        <label className="form-label small">Sort by</label>
        <select
          className="form-select"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="date_desc">Newest First</option>
          <option value="quantity_asc">Quantity Low → High</option>
          <option value="quantity_desc">Quantity High → Low</option>
          <option value="name_asc">Customer A–Z</option>
        </select>
      </div>
    </div>
  );
}
