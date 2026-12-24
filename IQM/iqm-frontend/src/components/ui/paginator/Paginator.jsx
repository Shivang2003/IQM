export default function Paginator({
  currentPage,
  totalPages,
  pageSize,
  totalRecords,
  onPageChange,
  onPageSizeChange,
}) {
  return (
    <div className="flex items-center justify-between border-t px-5 py-4">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <span>Rows per page:</span>

        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="rounded border px-2 py-1"
        >
          {[10, 20, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>

        <span>
          {totalRecords === 0
            ? "0 records"
            : `${(currentPage - 1) * pageSize + 1}-${Math.min(
                currentPage * pageSize,
                totalRecords
              )} of ${totalRecords}`}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="rounded border px-3 py-1 disabled:opacity-40"
        >
          Previous
        </button>

        <span className="text-sm">
          {currentPage} / {Math.max(1, totalPages)}
        </span>

        <button
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="rounded border px-3 py-1 disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}