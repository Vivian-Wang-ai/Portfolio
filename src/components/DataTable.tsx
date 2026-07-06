import { useMemo } from 'react'

interface DataTableProps<T> {
  data: T[]
  columns: { key: string; title: string; width?: string; render?: (row: T) => React.ReactNode }[]
  className?: string
  scroll?: boolean
}

export default function DataTable<T extends Record<string, unknown>>({ data, columns, className = '', scroll = true }: DataTableProps<T>) {
  const rows = useMemo(() => (scroll ? [...data, ...data] : data), [data, scroll])

  return (
    <div className={`overflow-hidden ${className}`}>
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="text-[var(--text-secondary)]">
            {columns.map((col) => (
              <th key={col.key} className="px-2 py-2 font-normal" style={{ width: col.width }}>
                {col.title}
              </th>
            ))}
          </tr>
        </thead>
      </table>
      <div className="relative overflow-hidden" style={{ height: 'calc(100% - 28px)' }}>
        <table className="w-full text-left text-xs">
          <tbody className={scroll ? 'scroll-table block' : ''}>
            {rows.map((row, idx) => (
              <tr key={idx} className="border-b border-white/5 text-white/90 hover:bg-white/5">
                {columns.map((col) => (
                  <td key={col.key} className="px-2 py-2" style={{ width: col.width }}>
                    {col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
