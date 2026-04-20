export default function SortControls({ sortBy, setSortBy }) {
  return (
    <select className="input" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
      <option value="date-desc">Date: Newest First</option>
      <option value="date-asc">Date: Oldest First</option>
      <option value="amount-desc">Amount: High to Low</option>
      <option value="amount-asc">Amount: Low to High</option>
      <option value="category">Category</option>
    </select>
  );
}