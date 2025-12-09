export default function SortDropdown({ value, onChange }) {
  return (
    <div className="mb-3">
      <select
        className="form-select w-auto"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="date_desc">Newest First</option>
        <option value="quantity_asc">Quantity Low → High</option>
        <option value="quantity_desc">Quantity High → Low</option>
        <option value="name_asc">Customer A–Z</option>
      </select>
    </div>
  );
}
