/**
 * AuthLayout — shared layout composition for login/register pages.
 * Centered card with brand heading.
 */

import type { ReactNode } from "react";

interface AuthLayoutProps {
  brand?: string;
  children: ReactNode;
}

export function AuthLayout({
  brand = "Kelasify",
  children,
}: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold text-slate-900">{brand}</h1>
      <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        {children}
      </div>
    </div>
  );
}