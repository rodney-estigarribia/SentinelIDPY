'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { RefreshCw, Layers, Palette, Languages, Globe, Loader2, CheckCircle2, PlugZap, Paintbrush } from 'lucide-react';

interface WpUpdatesOverviewProps {
  wpSitesCount: number;
  totalUpdates: number;
  coreUpdates: number;
  pluginsUpdates: number;
  themesUpdates: number;
  translationsUpdates: number;
  abandonedPlugins?: number;
  abandonedThemes?: number;
  lastSyncedLabel: string;
}

export function WpUpdatesOverview({
  wpSitesCount,
  totalUpdates,
  coreUpdates,
  pluginsUpdates,
  themesUpdates,
  translationsUpdates,
  abandonedPlugins = 0,
  abandonedThemes = 0,
  lastSyncedLabel,
}: WpUpdatesOverviewProps) {
  const router = useRouter();
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [counts, setCounts] = useState({
    total: totalUpdates,
    core: coreUpdates,
    plugins: pluginsUpdates,
    themes: themesUpdates,
    translations: translationsUpdates,
    syncedLabel: lastSyncedLabel,
  });

  const handleSyncAll = async () => {
    setSyncing(true);
    setSyncMessage(null);
    try {
      const res = await fetch('/api/admin/sync-all', { method: 'GET', cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) {
        setSyncMessage(data.error || 'Error al sincronizar');
      } else {
        const results = (data.results || []) as Array<{
          success: boolean;
          pendingUpdates?: { wordpress?: number; plugins?: number; themes?: number; translations?: number };
        }>;
        const okResults = results.filter((r) => r.success);
        const failCount = results.length - okResults.length;

        if (okResults.length > 0) {
          const core = okResults.reduce((a, r) => a + (r.pendingUpdates?.wordpress || 0), 0);
          const plugins = okResults.reduce((a, r) => a + (r.pendingUpdates?.plugins || 0), 0);
          const themes = okResults.reduce((a, r) => a + (r.pendingUpdates?.themes || 0), 0);
          const translations = okResults.reduce((a, r) => a + (r.pendingUpdates?.translations || 0), 0);
          setCounts({
            total: core + plugins + themes + translations,
            core,
            plugins,
            themes,
            translations,
            syncedLabel: new Date().toLocaleString('es-PY', { dateStyle: 'short', timeStyle: 'short' }),
          });
        }

        setSyncMessage(
          failCount > 0
            ? `Sincronizados ${okResults.length}/${data.sitesCount} sitios WP (${failCount} sin conexión)`
            : `Sincronizados ${okResults.length}/${data.sitesCount} sitios WP`
        );
        router.refresh();
      }
    } catch {
      setSyncMessage('Error de red al sincronizar');
    } finally {
      setSyncing(false);
    }
  };

  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">WordPress</h2>
          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
            {wpSitesCount} sitios
          </span>
        </div>

        <button
          type="button"
          onClick={handleSyncAll}
          disabled={syncing}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white text-xs font-semibold transition-colors shadow-sm cursor-pointer"
        >
          {syncing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
          <span>{syncing ? 'Sincronizando...' : 'Sincronizar'}</span>
        </button>
      </div>

      {/* MainWP-style Container */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-sm p-5 space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
            Resumen de las actualizaciones
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Última sincronización completada el: {counts.syncedLabel}
            {syncMessage && (
              <span className="ml-2 inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                • <CheckCircle2 className="w-3 h-3" /> {syncMessage}
              </span>
            )}
          </p>
        </div>

        {/* Row 1: 5 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Card 1: Total */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex flex-col justify-between min-h-[136px]">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-slate-700 dark:text-slate-200" />
                <span className="text-2xl font-bold text-slate-900 dark:text-white">{counts.total}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                Actualizaciones disponibles.
              </p>
            </div>
            <div />
          </div>

          {/* Card 2: Núcleo WP */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex flex-col justify-between min-h-[136px]">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-slate-700 dark:text-slate-200" />
                <span className="text-2xl font-bold text-slate-900 dark:text-white">{counts.core}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                Actualizaciones del núcleo de WordPress disponibles.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/updates?type=wordpress"
                className={`inline-flex items-center justify-center px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                  counts.core > 0
                    ? 'bg-blue-600 hover:bg-blue-500 text-white'
                    : 'text-slate-400 dark:text-slate-600 pointer-events-none'
                }`}
              >
                Actualizar todo
              </Link>
            </div>
          </div>

          {/* Card 3: Plugins */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex flex-col justify-between min-h-[136px]">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-slate-700 dark:text-slate-200" />
                <span className="text-2xl font-bold text-slate-900 dark:text-white">{counts.plugins}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                Actualizaciones de plugins disponibles.
              </p>
            </div>
            <div className="pt-2 flex items-center gap-1.5 flex-wrap">
              <Link
                href="/updates?type=plugin"
                className={`inline-flex items-center justify-center px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                  counts.plugins > 0
                    ? 'bg-blue-600 hover:bg-blue-500 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-400 pointer-events-none'
                }`}
              >
                Actualizar todo
              </Link>
              <Link
                href="/updates?type=plugin"
                className="inline-flex items-center justify-center px-3 py-1.5 rounded-full border border-slate-300 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Detalles
              </Link>
            </div>
          </div>

          {/* Card 4: Temas */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex flex-col justify-between min-h-[136px]">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-slate-700 dark:text-slate-200" />
                <span className="text-2xl font-bold text-slate-900 dark:text-white">{counts.themes}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                Actualizaciones de temas disponibles.
              </p>
            </div>
            <div className="pt-2 flex items-center gap-1.5 flex-wrap">
              <Link
                href="/updates?type=theme"
                className={`inline-flex items-center justify-center px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                  counts.themes > 0
                    ? 'bg-blue-600 hover:bg-blue-500 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-400 pointer-events-none'
                }`}
              >
                Actualizar todo
              </Link>
              <Link
                href="/updates?type=theme"
                className="inline-flex items-center justify-center px-3 py-1.5 rounded-full border border-slate-300 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Detalles
              </Link>
            </div>
          </div>

          {/* Card 5: Traducciones */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex flex-col justify-between min-h-[136px]">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Languages className="w-4 h-4 text-slate-700 dark:text-slate-200" />
                <span className="text-2xl font-bold text-slate-900 dark:text-white">{counts.translations}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                Actualizaciones de traducciones disponibles.
              </p>
            </div>
            <div className="pt-2 flex items-center gap-1.5 flex-wrap">
              <Link
                href="/updates?type=translation"
                className={`inline-flex items-center justify-center px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                  counts.translations > 0
                    ? 'bg-blue-600 hover:bg-blue-500 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-400 pointer-events-none'
                }`}
              >
                Actualizar todo
              </Link>
              <Link
                href="/updates?type=translation"
                className="inline-flex items-center justify-center px-3 py-1.5 rounded-full border border-slate-300 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Detalles
              </Link>
            </div>
          </div>
        </div>

        {/* Row 2: 2 Wide Cards (Abandoned Plugins & Themes) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex flex-col justify-between min-h-[116px]">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <PlugZap className="w-4 h-4 text-slate-700 dark:text-slate-200" />
                <span className="text-2xl font-bold text-slate-900 dark:text-white">{abandonedPlugins}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Se han detectado plugins abandonados.
              </p>
            </div>
            <div className="pt-2 flex justify-end">
              <Link
                href="/plugins"
                className="inline-flex items-center justify-center px-3 py-1.5 rounded-full border border-slate-300 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Detalles
              </Link>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex flex-col justify-between min-h-[116px]">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <Paintbrush className="w-4 h-4 text-slate-700 dark:text-slate-200" />
                <span className="text-2xl font-bold text-slate-900 dark:text-white">{abandonedThemes}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Se han detectado temas abandonados.
              </p>
            </div>
            <div className="pt-2 flex justify-end">
              <Link
                href="/plugins"
                className="inline-flex items-center justify-center px-3 py-1.5 rounded-full border border-slate-300 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Detalles
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
