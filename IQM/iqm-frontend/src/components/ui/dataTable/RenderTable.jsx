import { useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import {renderCell} from "./cellRenderers";
import Paginator from "../paginator/Paginator";

export default function RenderTable({  response,
  pagination,
  onPageChange,
  onPageSizeChange,
  onRowClick, }) {
  const [sorting, setSorting] = useState([]);

  const headers = response?.headers || [];
  const data = response?.data || [];

  const columns = useMemo(
    () =>
      headers.map((header) => ({
        id: header,
        accessorFn: (row) =>
          row[header]?.sortValue ?? row[header]?.value ?? "",
        header,
        cell: ({ row }) => renderCell(row.original[header]),
      })),
    [headers]
  );

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-5 py-3 text-left font-semibold text-gray-600"
                >
                  <button
                    onClick={header.column.getToggleSortingHandler()}
                    className="flex items-center gap-2"
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}

                    {header.column.getIsSorted() === "asc" ? (
                      <ArrowUp size={14} />
                    ) : header.column.getIsSorted() === "desc" ? (
                      <ArrowDown size={14} />
                    ) : (
                      <ArrowUpDown size={14} />
                    )}
                  </button>
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody className="divide-y divide-gray-100">
          {table.getRowModel().rows.map((row, index) => (
            <tr
              key={row.original.caseId || row.original.taskId || row.id || index}
              className={onRowClick ? "cursor-pointer hover:bg-gray-50" : "hover:bg-gray-50"}
              onClick={() => onRowClick?.(row.original)}
            >
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  className="whitespace-nowrap px-5 py-4 text-gray-700"
                >
                  {flexRender(
                    cell.column.columnDef.cell,
                    cell.getContext()
                  )}
                </td>
              ))}
            </tr>
          ))}

          {table.getRowModel().rows.length === 0 && (
            <tr>
              <td
                colSpan={headers.length || 1}
                className="px-5 py-8 text-center text-gray-500"
              >
                No records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {pagination && (
        <Paginator
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          pageSize={pagination.pageSize}
          totalRecords={pagination.totalRecords}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      )}
    </div>
  );
}