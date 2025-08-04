import { Button } from "./button"

 export type TableColumn<T> = {
  key: keyof T
  label: string
}
 type ReusableTableProps<T> = {
  data: T[]
  columns: TableColumn<T>[]
  onDetailsClick: (item: T) => void
}

export function ReusableTable<T extends { id: string | number }>({
  data,
  columns,
  onDetailsClick,
}: ReusableTableProps<T>) {
  return (
    <div className="w-full overflow-x-auto rounded-md border border-gray-200">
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
    </div>
  )
}
