export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="input"
      type="text"
      placeholder="Search by title or notes"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}