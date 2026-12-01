/**
 * Input — atomic component.
 *
 * Props:
 *  - label: string (optional)
 *  - error: string (optional)
 *  - id: string (required if label present)
 *  - fullWidth
 */

import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  id: string;
}

export function Input({
  label,
  error,
  fullWidth = false,
  id,
  className = "",
  ...rest
}: InputProps) {
  const inputId = id;
  const describedBy = error ? `${inputId}-error` : undefined;

  const classes = [
    "block w-full rounded-md border px-3 py-2 text-base",
    "focus:outline-none focus:ring-2 focus:ring-offset-1",
    error
      ? "border-red-400 focus:ring-red-500"
      : "border-slate-300 focus:ring-blue-500",
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={fullWidth ? "w-full" : ""}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={classes}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {error && (
        <p id={describedBy} className="mt-1 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
