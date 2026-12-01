/**
 * Card — atomic component.
 *
 * Props:
 *  - children: ReactNode
 *  - title?: string
 *  - footer?: ReactNode
 *  - className
 */

import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  title?: string;
  footer?: ReactNode;
  className?: string;
}

export function Card({ children, title, footer, className = "" }: CardProps) {
  return (
    <div
      className={[
        "rounded-lg border border-slate-200 bg-white shadow-sm",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {title && (
        <div className="border-b border-slate-100 px-4 py-3">
          <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
        </div>
      )}
      <div className="px-4 py-3">{children}</div>
      {footer && (
        <div className="border-t border-slate-100 px-4 py-3">{footer}</div>
      )}
    </div>
  );
}
