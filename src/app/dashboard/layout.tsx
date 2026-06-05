"use client";

import React, { useEffect, useState } from "react";
import { useCRMStore } from "@/store/crmStore";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { CommandPalette } from "@/components/CommandPalette";
import { Loader2 } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { session, isSidebarCollapsed, fetchInitialData } = useCRMStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && session.isAuthenticated) {
      fetchInitialData();
    }
  }, [session.isAuthenticated, isMounted, fetchInitialData]);

  useEffect(() => {
    if (isMounted && !session.isAuthenticated) {
      router.push("/");
    }
  }, [session.isAuthenticated, isMounted, router]);

  if (!isMounted || !session.isAuthenticated) {
    return (
      <div className="min-h-screen w-screen flex flex-col items-center justify-center bg-[#090514] text-foreground">
        <Loader2 className="w-10 h-10 animate-spin text-brand-500 mb-4" />
        <p className="text-sm text-foreground/60">Verifying session...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-screen bg-background text-foreground transition-colors duration-300 relative">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Wrapper */}
      <div
        className="flex flex-col min-h-screen transition-all duration-300"
        style={{
          paddingLeft: isSidebarCollapsed ? "72px" : "240px"
        }}
      >
        {/* Top Navbar */}
        <Navbar />

        {/* Dynamic Page Content */}
        <main className="flex-1 pt-16 px-6 pb-8 overflow-x-hidden">
          {children}
        </main>
      </div>

      {/* Ctrl + K Palette Overlay */}
      <CommandPalette />
    </div>
  );
}
