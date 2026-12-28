export default function FilterBar({
  search,
  onSearchChange,
  filters,
  values,
  onFilterChange,
  onApply,
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="border rounded-lg px-3 py-2 text-sm"
      />

      {filters.map((filter) => (
        <select
          key={filter.key}
          value={values[filter.key] || "Any"}
          onChange={(e) =>
            onFilterChange(filter.key, e.target.value)
          }
          className="border rounded-lg px-3 py-2 text-sm bg-white"
        >
          {filter.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ))}

      <button
        onClick={onApply}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
      >
        Apply Filters
      </button>
    </div>
  );
}