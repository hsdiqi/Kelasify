/**
 * PageContainer — shared layout component.
 * Wraps page content with consistent padding/max-width. Single concern: content spacing.
 */

import type { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export function PageContainer({ children, className = "" }: PageContainerProps) {
  return (
    <main
      className={["flex-1 overflow-y-auto bg-slate-50 p-6", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </main>
  );
}