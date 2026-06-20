import { ChevronUp, ChevronDown } from "lucide-react";

const Table = ({
  columns,
  data,
  onRowClick,
  renderCell,
  loading = false,
  emptyState,
}) => {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          {/* Header */}
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="
                    px-6
                    py-4
                    text-left
                    text-sm
                    font-semibold
                    text-gray-900
                    whitespace-nowrap
                  "
                  style={{ width: column.width }}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center">
                  <div className="inline-flex items-center justify-center w-8 h-8 border-2 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12">
                  {emptyState}
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  onClick={() => onRowClick?.(row)}
                  className="
                    hover:bg-gray-50
                    transition-colors
                    duration-200
                    cursor-pointer
                  "
                >
                  {columns.map((column) => (
                    <td
                      key={`${rowIndex}-${column.key}`}
                      className="px-6 py-4 text-sm text-gray-900"
                      style={{ width: column.width }}
                    >
                      {renderCell
                        ? renderCell(row, column.key)
                        : row[column.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden">
        {loading ? (
          <div className="p-12 text-center">
            <div className="inline-flex items-center justify-center w-8 h-8 border-2 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          </div>
        ) : data.length === 0 ? (
          <div className="p-6">{emptyState}</div>
        ) : (
          <div className="divide-y divide-gray-200">
            {data.map((row, rowIndex) => (
              <div
                key={rowIndex}
                onClick={() => onRowClick?.(row)}
                className="
                  p-4
                  hover:bg-gray-50
                  transition-colors
                  duration-200
                  cursor-pointer
                  space-y-3
                "
              >
                {columns.map((column) => (
                  <div key={`${rowIndex}-${column.key}`} className="flex justify-between">
                    <span className="text-xs font-semibold text-gray-600 uppercase">
                      {column.label}
                    </span>
                    <span className="text-sm text-gray-900 font-medium">
                      {renderCell
                        ? renderCell(row, column.key)
                        : row[column.key]}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Table;
