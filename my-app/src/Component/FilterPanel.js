export default function FilterPanel({ filters, onChange }) {
  const update = (key, val) => {
    onChange({ ...filters, [key]: val });
  };

  return (
    <div className="card p-3" style={{ width: "260px" }}>
      <h4 className="mb-3">Filters</h4>

      {/* REGION */}
      <div className="mb-3">
        <label className="form-label fw-bold">Region</label>
        <select
          multiple
          className="form-select"
          onChange={(e) => {
            const list = Array.from(e.target.selectedOptions).map((o) => o.value);
            update("region", list.join(","));
          }}
        >
          <option value="North">North</option>
          <option value="South">South</option>
          <option value="East">East</option>
          <option value="West">West</option>
        </select>
      </div>

      {/* GENDER */}
      <div className="mb-3">
        <label className="form-label fw-bold">Gender</label>
        <select
          multiple
          className="form-select"
          onChange={(e) => {
            const list = Array.from(e.target.selectedOptions).map((o) => o.value);
            update("gender", list.join(","));
          }}
        >
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>

      {/* AGE RANGE */}
      <div className="mb-3">
        <label className="form-label fw-bold">Age Range</label>

        <div className="d-flex gap-2">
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

      {/* PAYMENT METHOD */}
      <div className="mb-2">
        <label className="form-label fw-bold">Payment Method</label>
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
    </div>
  );
}
