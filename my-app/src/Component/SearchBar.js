export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      className="form-control mb-3"
      style={{ maxWidth: "350px" }}
      placeholder="Search by Name or Phone…"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
