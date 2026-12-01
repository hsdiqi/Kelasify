/**
 * Sidebar — shared layout component.
 * Renders navigation links. Single concern: navigation.
 */

import type { ReactNode } from "react";

export interface SidebarItem {
  label: string;
  href: string;
  icon?: ReactNode;
  active?: boolean;
}

interface SidebarProps {
  brand: string;
  items: SidebarItem[];
  footer?: ReactNode;
}

export function Sidebar({ brand, items, footer }: SidebarProps) {
  return (
    <aside className="flex h-full w-64 flex-col border-r border-slate-200 bg-white">
      <div className="flex h-16 items-center border-b border-slate-200 px-6">
        <span className="text-xl font-bold text-slate-900">{brand}</span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Sidebar">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={[
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              item.active
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
            ].join(" ")}
            aria-current={item.active ? "page" : undefined}
          >
            {item.icon && <span className="shrink-0">{item.icon}</span>}
            {item.label}
          </a>
        ))}
      </nav>

      {footer && (
        <div className="border-t border-slate-200 px-4 py-4">{footer}</div>
      )}
    </aside>
  );
}