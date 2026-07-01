// A simple controlled input for search, plus a dropdown for sorting.
// "Controlled" means React state is the single source of truth for the value.

export default function SearchSortBar({
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
  onOpenFilters,
  activeFilterCount,
}) {
  return (
    <div className="toolbar">
      <input
        type="text"
        className="search-input"
        placeholder="Search by name or email..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search users"
      />

      <select
        className="sort-select"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Sort users"
      >
        <option value="">Sort by...</option>
        <option value="firstName-asc">First Name (A-Z)</option>
        <option value="firstName-desc">First Name (Z-A)</option>
        <option value="lastName-asc">Last Name (A-Z)</option>
        <option value="lastName-desc">Last Name (Z-A)</option>
        <option value="email-asc">Email (A-Z)</option>
        <option value="department-asc">Department (A-Z)</option>
      </select>

      <button className="btn btn-secondary" onClick={onOpenFilters}>
        Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
      </button>
    </div>
  );
}
