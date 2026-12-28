export default function AdvancedFilters({
  filters,
  values,
  onChange,
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {filters.map((filter) => (
        <div key={filter.key} className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            {filter.label}
          </label>

          <select
            value={values[filter.key] || "Any"}
            onChange={(e) =>
              onChange(filter.key, e.target.value)
            }
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white outline-none focus:ring-2 focus:ring-blue-500"
          >
            {filter.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  );
}