import { useEffect, useState } from "react";
import { X } from "lucide-react";
import AdvancedFilters from "./AdvancedFilter";

export default function FilterDialog({
  filters,
  values,
  onApply,
  onClose,
}) {
  const [tempValues, setTempValues] = useState(values);

  useEffect(() => {
    setTempValues(values);
  }, [values]);

  const handleChange = (key, value) => {
    setTempValues((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleReset = () => {
    const resetValues = {};

    filters.forEach((filter) => {
      resetValues[filter.key] = "Any";
    });

    setTempValues(resetValues);
  };

  const handleApply = () => {
    onApply(tempValues);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Advanced Filters
            </h2>
            <p className="text-sm text-gray-500">
              Refine your cases using additional criteria.
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <AdvancedFilters
            filters={filters}
            values={tempValues}
            onChange={handleChange}
          />
        </div>

        <div className="flex justify-between border-t px-6 py-4">
          <button
            onClick={handleReset}
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            Reset
          </button>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              onClick={handleApply}
              className="bg-blue-600 text-white rounded-lg px-4 py-2 text-sm hover:bg-blue-700"
            >
              Apply Filter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}