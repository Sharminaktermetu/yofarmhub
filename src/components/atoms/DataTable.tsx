import { Button } from "./button"

export type TableColumn<T> = {
  key: keyof T
  label: string
}

type ReusableTableProps<T> = {
  data: T[]
  columns: TableColumn<T>[]
  onDetailsClick: (item: T) => void
  // 🔽 Pagination props
  currentPage: number
  pageSize: number
  totalItems: number
  isLoading: boolean
  onPageChange: (page: number) => void
}

export function ReusableTable<T extends { id: string | number }>({
  data,
  columns,
  onDetailsClick,
  currentPage,
  pageSize,
  totalItems,
  onPageChange,
  isLoading
}: ReusableTableProps<T>) {
  const totalPages = Math.ceil(totalItems / pageSize)

  return (

    // isloading add here
   
    <div className="w-full overflow-x-auto rounded-md border border-gray-200">
       {isLoading && (
      <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75">
        <span className="text-sm text-gray-600">Loading...</span>
      </div>
    )}
      <table className="min-w-full divide-y divide-gray-200 text-sm text-left">
        <thead className="bg-gray-100">
          <tr>
            {columns.map((col) => (
              <th key={String(col.key)} className="px-4 py-3 font-semibold">
                {col.label}
              </th>
            ))}
            <th className="px-4 py-3 font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50 transition">
              {columns.map((col) => (
                <td key={String(col.key)} className="px-4 py-2">
                  {String(item[col.key])}
                </td>
              ))}
              <td className="px-4 py-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onDetailsClick(item)}
                >
                  Details
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 🔽 Pagination Controls */}
      <div className="flex justify-between items-center px-4 py-3 border-t bg-gray-50">
        <p className="text-sm text-gray-600">
          Page {currentPage} of {totalItems > 0 ? totalPages : 1}
        </p>
          <p className="text-sm text-gray-600">Total {totalItems}</p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
