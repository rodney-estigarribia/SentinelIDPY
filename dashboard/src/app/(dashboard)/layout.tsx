import React from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { dataService } from '@/lib/data-service';

export const dynamic = 'force-dynamic';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const allSites = await dataService.getSites();
  const isDbConnected = dataService.isDatabaseConnected();
  const wpSites = allSites.filter((s) => s.type === 'wordpress');
  const wpCounts = wpSites.reduce(
    (acc, s) => ({
      plugins: acc.plugins + (s.pendingUpdates?.plugins || 0),
      themes: acc.themes + (s.pendingUpdates?.themes || 0),
      core: acc.core + (s.pendingUpdates?.wordpress || 0),
      translations: acc.translations + (s.pendingUpdates?.translations || 0),
    }),
    { plugins: 0, themes: 0, core: 0, translations: 0 }
  );
  const pendingUpdatesCount = wpCounts.plugins + wpCounts.themes + wpCounts.core + wpCounts.translations;
  const offlineSitesCount = allSites.filter((s) => s.status === 'offline').length;

  return (
    <div className="min-h-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex font-sans">
      <Sidebar
        pendingUpdatesCount={pendingUpdatesCount}
        wpUpdateCounts={wpCounts}
        offlineSitesCount={offlineSitesCount}
        isDbConnected={isDbConnected}
      />
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto h-screen bg-slate-50 dark:bg-slate-950">
        {children}
      </main>
    </div>
  );
}
