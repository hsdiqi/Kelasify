/**
 * Table — atomic component.
 *
 * Props:
 *  - columns: { key: string; header: string; className?: string }[]
 *  - data: Record<string, unknown>[]
 *  - emptyMessage?: string
 */

import type { ReactNode } from "react";

interface Column {
  key: string;
  header: string;
  className?: string;
}

interface TableProps {
  columns: Column[];
  data: Record<string, unknown>[];
  emptyMessage?: string;
}

export function Table({
  columns,
  data,
  emptyMessage = "Tidak ada data.",
}: TableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={[
                  "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500",
                  col.className || "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-6 text-center text-sm text-slate-400"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50">
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={[
                      "whitespace-nowrap px-4 py-3 text-sm text-slate-700",
                      col.className || "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {row[col.key] as ReactNode}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
