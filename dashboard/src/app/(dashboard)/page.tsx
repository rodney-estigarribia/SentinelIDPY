import React from 'react';
import { Header } from '@/components/layout/header';
import { dataService } from '@/lib/data-service';
import { WpUpdatesOverview } from '@/components/dashboard/wp-updates-overview';

export const dynamic = 'force-dynamic';

export default async function OverviewPage() {
  const sites = await dataService.getSites();

  const wpSitesList = sites.filter((s) => s.type === 'wordpress');
  const wpSites = wpSitesList.length;

  const wpCoreUpdates = wpSitesList.reduce((acc, s) => acc + (s.pendingUpdates?.wordpress || 0), 0);
  const wpPluginsUpdates = wpSitesList.reduce((acc, s) => acc + (s.pendingUpdates?.plugins || 0), 0);
  const wpThemesUpdates = wpSitesList.reduce((acc, s) => acc + (s.pendingUpdates?.themes || 0), 0);
  const wpTranslationsUpdates = wpSitesList.reduce((acc, s) => acc + (s.pendingUpdates?.translations || 0), 0);
  const totalUpdates = wpCoreUpdates + wpPluginsUpdates + wpThemesUpdates + wpTranslationsUpdates;

  const latestCheckedDate = wpSitesList
    .map((s) => (s.lastCheckedAt ? new Date(s.lastCheckedAt) : null))
    .filter((d): d is Date => d !== null && !Number.isNaN(d.getTime()))
    .sort((a, b) => b.getTime() - a.getTime())[0];

  const lastSyncedLabel = latestCheckedDate
    ? latestCheckedDate.toLocaleString('es-PY', { dateStyle: 'short', timeStyle: 'short' })
    : 'Sin sincronizar recientemente';

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Header title="Resumen" />

      <div className="p-6 space-y-6 max-w-7xl mx-auto w-full">
        {/* WordPress Section (Priority 1 — MainWP Mirror) */}
        <WpUpdatesOverview
          wpSitesCount={wpSites}
          totalUpdates={totalUpdates}
          coreUpdates={wpCoreUpdates}
          pluginsUpdates={wpPluginsUpdates}
          themesUpdates={wpThemesUpdates}
          translationsUpdates={wpTranslationsUpdates}
          lastSyncedLabel={lastSyncedLabel}
        />
      </div>
    </div>
  );
}
