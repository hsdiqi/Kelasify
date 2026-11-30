import type { ReactNode } from "react";

export const metadata = {
  title: "Kelasify API",
  description: "Kelasify — bimbel management platform backend"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
