import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import FilterDialog from "./FilterDialog";

export default function FilterBar({
  search,
  onSearchChange,
  filters,
  values,
  onFilterChange,
  onApply,
  onApplyAdvanced,
}) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const quickFilterKeys = ["mailbox", "status", "priority"];

  const quickFilters = filters.filter((filter) =>
    quickFilterKeys.includes(filter.key)
  );

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          placeholder="Search cases..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
        />

        {quickFilters.map((filter) => (
          <select
            key={filter.key}
            value={values[filter.key]}
            onChange={(e) =>
              onFilterChange(filter.key, e.target.value)
            }
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white"
          >
            {filter.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ))}

        <button
          onClick={() => setIsDialogOpen(true)}
          className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 text-sm hover:bg-gray-50"
        >
          <SlidersHorizontal size={16} />
          Advanced Filters
        </button>

        <button
          onClick={onApply}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
        >
          Apply Filters
        </button>
      </div>

      {isDialogOpen && (
        <FilterDialog
          filters={filters}
          values={values}
          onApply={onApplyAdvanced}
          onClose={() => setIsDialogOpen(false)}
        />
      )}
    </>
  );
}