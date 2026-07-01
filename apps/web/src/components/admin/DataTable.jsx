
import React from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

export default function DataTable({ 
  columns, 
  data, 
  onSearch, 
  searchPlaceholder = "Search...", 
  actions 
}) {
  return (
    <div className="bg-[hsl(var(--card))] border border-[hsl(var(--admin-border))] rounded-lg shadow-sm overflow-hidden">
      <div className="p-4 border-b border-[hsl(var(--admin-border))] flex flex-col sm:flex-row justify-between gap-4 items-center bg-[hsl(var(--admin-header))]">
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input 
            type="text" 
            placeholder={searchPlaceholder}
            onChange={(e) => onSearch && onSearch(e.target.value)}
            className="admin-input pl-9"
          />
        </div>
        {actions && <div className="flex gap-2 w-full sm:w-auto">{actions}</div>}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs uppercase bg-[hsl(var(--admin-bg))] text-muted-foreground border-b border-[hsl(var(--admin-border))]">
            <tr>
              {columns.map((col, i) => (
                <th key={i} className="px-6 py-3 font-semibold">{col.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-8 text-center text-muted-foreground">
                  No records found.
                </td>
              </tr>
            ) : (
              data.map((row, i) => (
                <tr key={row.id || i} className="border-b border-[hsl(var(--admin-border))] last:border-0 hover:bg-[hsl(var(--admin-bg))] transition-colors">
                  {columns.map((col, j) => (
                    <td key={j} className="px-6 py-4">
                      {col.render ? col.render(row) : row[col.accessor]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-[hsl(var(--admin-border))] flex items-center justify-between bg-[hsl(var(--admin-header))]">
        <span className="text-sm text-muted-foreground">Showing {data.length} records</span>
        <div className="flex gap-1">
          <button className="p-1 rounded border border-[hsl(var(--admin-border))] hover:bg-[hsl(var(--admin-bg))] disabled:opacity-50"><ChevronLeft className="w-4 h-4" /></button>
          <button className="p-1 rounded border border-[hsl(var(--admin-border))] hover:bg-[hsl(var(--admin-bg))] disabled:opacity-50"><ChevronRight className="w-4 h-4" /></button>
        </div>
      </div>
    </div>
  );
}
