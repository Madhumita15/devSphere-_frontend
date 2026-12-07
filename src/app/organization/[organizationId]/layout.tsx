import Navbar from "@/layout/dashboard/Navbar";
import Sidebar from "@/layout/dashboard/Sidebar";
import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";

export const metadata: Metadata = {
  title: "DevSphere | Organization Dashboard",
  description: "Manage your organization with DevSphere+",
};

export default function OrganizationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <div className="flex h-dvh w-full overflow-hidden bg-background">
        {/* Responsive Sidebar */}
        <Suspense
        fallback={
          <aside className="w-64 min-h-screen bg-background border-r border-border animate-pulse" />
        }
      >
        <Sidebar />
      </Suspense>
        

        {/* Main Dashboard */}
        <main className="flex min-w-0 flex-1 flex-col">
          {/* Navbar */}
          <header className="sticky top-0 z-40 shrink-0 border-b border-border bg-background/95 p-4 pl-16 backdrop-blur md:pl-6">
            <Navbar />
          </header>

          {/* Dashboard Content */}
          <section className="min-h-0 flex-1 overflow-y-auto p-4 md:p-6">
            {children}
          </section>
        </main>
      </div>
    </>
  );
}
