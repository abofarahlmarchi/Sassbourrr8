"use client";

import { useLanguage } from '@/lib/i18n';
import { DashboardSidebar } from '@/components/layout/DashboardSidebar';
import { DashboardHeader } from '@/components/layout/DashboardHeader';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { cn } from '@/lib/utils';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { direction } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      {/* Command Palette - Cmd+K */}
      <CommandPalette />

      {/* Sidebar - hidden on mobile */}
      <div className="hidden lg:block">
        <DashboardSidebar />
      </div>

      {/* Header */}
      <DashboardHeader />

      {/* Main Content */}
      <main className={cn(
        "pt-16 min-h-screen",
        direction === 'rtl' ? 'lg:pr-64' : 'lg:pl-64'
      )}>
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
