/**
 * DashboardLayout — shared layout composition.
 * Sidebar + Topbar + PageContainer. Pages compose into this shell.
 */

import type { ReactNode } from "react";
import { Sidebar, type SidebarItem } from "./Sidebar";
import { Topbar } from "./Topbar";
import { PageContainer } from "./PageContainer";

interface DashboardLayoutProps {
  brand?: string;
  navigation: SidebarItem[];
  title: string;
  topbarActions?: ReactNode;
  sidebarFooter?: ReactNode;
  children: ReactNode;
}

export function DashboardLayout({
  brand = "Kelasify",
  navigation,
  title,
  topbarActions,
  sidebarFooter,
  children,
}: DashboardLayoutProps) {
  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar
        brand={brand}
        items={navigation}
        footer={sidebarFooter}
      />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar title={title} actions={topbarActions} />
        <PageContainer>{children}</PageContainer>
      </div>
    </div>
  );
}