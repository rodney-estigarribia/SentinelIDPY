'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Site, Client } from '@/db/schema';
import {
  Search,
  RefreshCw,
  Shield,
  HeartPulse,
  CheckCircle2,
  Ban,
  MoreVertical,
  ExternalLink,
  Calendar,
  Plus,
  Loader2,
  User,
} from 'lucide-react';
import { Select, Input } from '@/components/ui/form';

interface SitesManagerClientProps {
  initialSites: Site[];
  clients: Client[];
}

type SiteTypeFilter = 'wordpress' | 'vercel' | 'all';
type UpdatesFilter = 'all' | 'with_updates';
type SecurityFilter = 'all' | 'with_warnings';

function getDomain(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url.replace(/^https?:\/\//, '').split('/')[0];
  }
}

function formatRelativeSync(dateVal: Date | string | null | undefined) {
  if (!dateVal) return 'Sin sincronizar';
  const d = new Date(dateVal);
  if (Number.isNaN(d.getTime())) return 'Sin sincronizar';
  const diffMin = Math.floor((Date.now() - d.getTime()) / 60000);
  if (diffMin < 1) return 'hace segundos';
  if (diffMin < 60) return `hace ${diffMin} min`;
  const diffHrs = Math.floor(diffMin / 60);
  if (diffHrs < 24) return `hace ${diffHrs} h`;
  return d.toLocaleDateString('es-PY', { day: '2-digit', month: '2-digit', year: '2-digit' });
}

export function SitesManagerClient({ initialSites, clients }: SitesManagerClientProps) {
  const router = useRouter();
  const [sites, setSites] = useState<Site[]>(initialSites);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [bulkAction, setBulkAction] = useState<string>('');
  const [bulkRunning, setBulkRunning] = useState(false);

  // Filters (WordPress by default, always visible)
  const [typeFilter, setTypeFilter] = useState<SiteTypeFilter>('wordpress');
  const [updatesFilter, setUpdatesFilter] = useState<UpdatesFilter>('all');
  const [securityFilter, setSecurityFilter] = useState<SecurityFilter>('all');
  const [search, setSearch] = useState('');

  // Row dropdown & sync state
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [syncingSiteId, setSyncingSiteId] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const filteredSites = useMemo(() => {
    return sites.filter((site) => {
      if (typeFilter === 'wordpress' && site.type !== 'wordpress') return false;
      if (typeFilter === 'vercel' && site.type !== 'vercel') return false;

      const updCount =
        (site.pendingUpdates?.plugins || 0) +
        (site.pendingUpdates?.themes || 0) +
        (site.pendingUpdates?.wordpress || 0) +
        (site.pendingUpdates?.translations || 0);

      if (updatesFilter === 'with_updates' && updCount === 0) return false;

      const secCount =
        (site.wordfenceStats && !site.wordfenceStats.rulesOk ? 1 : 0) +
        ((site.siteHealthScore?.critical || 0) > 0 ? 1 : 0);
      if (securityFilter === 'with_warnings' && secCount === 0 && (site.wordfenceStats?.totalAttacks || 0) === 0) {
        return false;
      }

      if (search.trim()) {
        const q = search.toLowerCase();
        const clientName = clients.find((c) => c.id === site.clientId)?.name?.toLowerCase() || '';
        const match =
          site.name.toLowerCase().includes(q) ||
          site.url.toLowerCase().includes(q) ||
          clientName.includes(q);
        if (!match) return false;
      }

      return true;
    }).sort((a, b) => getDomain(a.url).localeCompare(getDomain(b.url)));
  }, [sites, clients, typeFilter, updatesFilter, securityFilter, search]);

  const allSelected = filteredSites.length > 0 && filteredSites.every((s) => selectedIds.includes(s.id));

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredSites.map((s) => s.id));
    }
  };

  const toggleSelectOne = (id: number) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleBulkApply = async () => {
    if (!bulkAction || selectedIds.length === 0) return;
    if (bulkAction === 'updates') {
      router.push(`/updates?siteId=${selectedIds[0]}`);
      return;
    }
    if (bulkAction === 'sync') {
      setBulkRunning(true);
      setStatusMessage(null);
      try {
        const res = await fetch('/api/admin/sync-all', { method: 'GET', cache: 'no-store' });
        if (res.ok) {
          setStatusMessage('Sincronización completada.');
          router.refresh();
        }
      } finally {
        setBulkRunning(false);
      }
    }
  };

  const handleSyncOne = async (siteId: number) => {
    setSyncingSiteId(siteId);
    setOpenMenuId(null);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/admin/sync-all', { method: 'GET', cache: 'no-store' });
      if (res.ok) {
        setStatusMessage('Datos sincronizados.');
        router.refresh();
      }
    } finally {
      setSyncingSiteId(null);
    }
  };

  const handleDeleteSite = async (site: Site) => {
    setOpenMenuId(null);
    if (!confirm(`¿Eliminar "${site.name}" (${site.url}) de Sentinel?`)) return;
    const res = await fetch(`/api/sites/${site.id}`, { method: 'DELETE' });
    if (res.ok) {
      setSites((prev) => prev.filter((s) => s.id !== site.id));
      setStatusMessage(`Sitio "${site.name}" eliminado.`);
      router.refresh();
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Action & Filter Toolbar (MainWP Style) */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Bulk Actions */}
          <div className="flex items-center gap-2">
            <Select
              value={bulkAction}
              onChange={(e) => setBulkAction(e.target.value)}
              className="!w-auto min-w-[175px] !py-1.5"
            >
              <option value="">Acciones en lote</option>
              <option value="sync">Sincronizar datos</option>
              <option value="updates">Ir a actualizar seleccionados</option>
            </Select>
            <button
              type="button"
              onClick={handleBulkApply}
              disabled={!bulkAction || selectedIds.length === 0 || bulkRunning}
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              {bulkRunning ? 'Aplicando...' : 'Aplicar'}
            </button>
            {selectedIds.length > 0 && (
              <span className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">
                {selectedIds.length} seleccionado(s)
              </span>
            )}
          </div>

          {/* Right Controls: Search & Add */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar sitio o cliente..."
                className="!pl-8 !pr-3 !py-1.5 !w-56"
              />
            </div>

            <Link
              href="/services?action=new"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Añadir</span>
            </Link>
          </div>
        </div>

        {/* Filters Row (Always visible) */}
        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Tipo de sitio:</span>
            <Select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as SiteTypeFilter)}
              className="!w-auto min-w-[130px] !py-1.5 font-semibold"
            >
              <option value="wordpress">WordPress</option>
              <option value="vercel">Vercel</option>
              <option value="all">Todos</option>
            </Select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Actualizaciones:</span>
            <Select
              value={updatesFilter}
              onChange={(e) => setUpdatesFilter(e.target.value as UpdatesFilter)}
              className="!w-auto min-w-[165px] !py-1.5"
            >
              <option value="all">Todos</option>
              <option value="with_updates">Con actualizaciones</option>
            </Select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Seguridad:</span>
            <Select
              value={securityFilter}
              onChange={(e) => setSecurityFilter(e.target.value as SecurityFilter)}
              className="!w-auto min-w-[125px] !py-1.5"
            >
              <option value="all">Todos</option>
              <option value="with_warnings">Con alertas</option>
            </Select>
          </div>

          <span className="ml-auto text-[11px] text-slate-500 dark:text-slate-400">
            Mostrando <strong className="text-slate-800 dark:text-slate-200">{filteredSites.length}</strong> sitio(s)
            {statusMessage && <span className="ml-2 text-emerald-500 font-medium">• {statusMessage}</span>}
          </span>
        </div>
      </div>

      {/* MainWP-style Sites Table */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 shadow-sm overflow-visible">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
            <thead className="bg-slate-50 dark:bg-slate-950/60 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 font-semibold text-[11px]">
              <tr>
                <th className="py-3 px-3 w-8">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleSelectAll}
                    className="rounded border-slate-400 dark:border-slate-600 bg-transparent cursor-pointer"
                  />
                </th>
                <th className="py-3 px-2 w-8" title="Favicon" />
                <th className="py-3 px-3">Sitio</th>
                <th className="py-3 px-3">Tipo</th>
                <th className="py-3 px-3">Cliente</th>
                <th className="py-3 px-3">Actualizaciones</th>
                <th className="py-3 px-3">Núcleo</th>
                <th className="py-3 px-3">Seguridad</th>
                <th className="py-3 px-3 text-center">Indexar</th>
                <th className="py-3 px-3">Última sincronización</th>
                <th className="py-3 px-3 text-center">Salud</th>
                <th className="py-3 px-3">Estado HTTP</th>
                <th className="py-3 px-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60">
              {filteredSites.map((site) => {
                const client = clients.find((c) => c.id === site.clientId);
                const domain = getDomain(site.url);
                const isWp = site.type === 'wordpress';
                const wpAdminUrl = `${site.url.replace(/\/+$/, '')}/wp-admin`;

                const updCount =
                  (site.pendingUpdates?.plugins || 0) +
                  (site.pendingUpdates?.themes || 0) +
                  (site.pendingUpdates?.wordpress || 0) +
                  (site.pendingUpdates?.translations || 0);

                const secIssues =
                  (site.wordfenceStats && !site.wordfenceStats.rulesOk ? 1 : 0) +
                  (site.siteHealthScore?.critical || 0);

                const isIndexed = (site.metadata as any)?.indexed !== false;
                const healthStatus = site.siteHealthScore?.status || (updCount > 0 ? 'recommended' : 'good');
                const httpCode = site.lastStatusCode || (site.status === 'online' ? 200 : 0);

                return (
                  <tr key={site.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    {/* Checkbox */}
                    <td className="py-3 px-3">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(site.id)}
                        onChange={() => toggleSelectOne(site.id)}
                        className="rounded border-slate-400 dark:border-slate-600 bg-transparent cursor-pointer"
                      />
                    </td>

                    {/* Favicon */}
                    <td className="py-3 px-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://www.google.com/s2/favicons?domain=${domain}&sz=32`}
                        alt={domain}
                        className="w-5 h-5 rounded-sm object-contain bg-slate-800/40"
                      />
                    </td>

                    {/* Sitio + enlace WP-Admin */}
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-1.5 font-semibold text-blue-600 dark:text-blue-400">
                        {isWp ? (
                          <a
                            href={wpAdminUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="Abrir WP Admin"
                            className="inline-flex items-center gap-1 hover:underline"
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" />
                            <span>{site.url.replace(/\/+$/, '')}</span>
                          </a>
                        ) : (
                          <a
                            href={site.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 hover:underline"
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" />
                            <span>{site.name}</span>
                          </a>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {site.name} • {domain}
                      </div>
                    </td>

                    {/* Tipo */}
                    <td className="py-3 px-3">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded text-[10px] font-semibold border ${
                          isWp
                            ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20'
                            : site.type === 'vercel'
                            ? 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20'
                            : 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20'
                        }`}
                      >
                        {isWp ? 'WordPress' : site.type === 'vercel' ? 'Vercel' : site.type}
                      </span>
                    </td>

                    {/* Cliente */}
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                        <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{client ? client.name : 'Sin asignar'}</span>
                      </div>
                    </td>

                    {/* Actualizaciones */}
                    <td className="py-3 px-3">
                      <Link
                        href={`/updates?siteId=${site.id}`}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                          updCount >= 5
                            ? 'bg-rose-500/15 text-rose-500 border-rose-500/30 hover:bg-rose-500/25'
                            : updCount > 0
                            ? 'bg-amber-500/15 text-amber-500 border-amber-500/30 hover:bg-amber-500/25'
                            : 'bg-slate-800/40 text-slate-400 border-slate-700 hover:bg-slate-800'
                        }`}
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>{updCount}</span>
                      </Link>
                    </td>

                    {/* Núcleo */}
                    <td className="py-3 px-3 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                      {isWp ? site.wpVersion || '—' : '—'}
                    </td>

                    {/* Seguridad */}
                    <td className="py-3 px-3">
                      <Link
                        href={`/security`}
                        title={
                          site.wordfenceStats
                            ? `${site.wordfenceStats.totalAttacks} ataques mitigados`
                            : 'Sin datos Wordfence'
                        }
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                          secIssues > 0
                            ? 'bg-rose-500/15 text-rose-500 border-rose-500/30'
                            : 'bg-slate-800/40 text-slate-400 border-slate-700'
                        }`}
                      >
                        <Shield className="w-3 h-3" />
                        <span>{secIssues}</span>
                      </Link>
                    </td>

                    {/* Indexar */}
                    <td className="py-3 px-3 text-center">
                      {isIndexed ? (
                        <span title="Indexable">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 inline" />
                        </span>
                      ) : (
                        <span title="No indexado">
                          <Ban className="w-4 h-4 text-rose-500 inline" />
                        </span>
                      )}
                    </td>

                    {/* Última sincronización */}
                    <td className="py-3 px-3 text-[11px] text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 shrink-0" />
                        <span>
                          {syncingSiteId === site.id ? 'Sincronizando...' : formatRelativeSync(site.lastCheckedAt)}
                        </span>
                      </div>
                    </td>

                    {/* Salud */}
                    <td className="py-3 px-3 text-center">
                      <HeartPulse
                        className={`w-4 h-4 inline ${
                          healthStatus === 'good'
                            ? 'text-emerald-500'
                            : healthStatus === 'critical'
                            ? 'text-rose-500'
                            : 'text-amber-500'
                        }`}
                      />
                    </td>

                    {/* Estado HTTP */}
                    <td className="py-3 px-3">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-slate-300 dark:border-slate-700 text-[11px] font-mono">
                        <span className="font-bold text-slate-900 dark:text-white">{httpCode || '—'}</span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {httpCode === 200 ? 'OK' : site.status === 'unknown' ? 'N/A' : ''}
                        </span>
                      </span>
                    </td>

                    {/* Acciones (⋮) */}
                    <td className="py-3 px-3 text-right relative">
                      <button
                        type="button"
                        onClick={() => setOpenMenuId((prev) => (prev === site.id ? null : site.id))}
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-300 cursor-pointer"
                      >
                        {syncingSiteId === site.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <MoreVertical className="w-4 h-4" />
                        )}
                      </button>

                      {openMenuId === site.id && (
                        <div className="absolute right-4 top-10 z-30 w-44 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl py-1.5 text-left text-xs">
                          {isWp && (
                            <a
                              href={wpAdminUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() => setOpenMenuId(null)}
                              className="block px-3.5 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
                            >
                              Ir a WP Admin
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => handleSyncOne(site.id)}
                            className="w-full text-left px-3.5 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                          >
                            Sincronizar datos
                          </button>
                          <Link
                            href={`/services/${site.id}`}
                            onClick={() => setOpenMenuId(null)}
                            className="block px-3.5 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
                          >
                            Resumen / Gestionar
                          </Link>
                          <Link
                            href={`/updates?siteId=${site.id}`}
                            onClick={() => setOpenMenuId(null)}
                            className="block px-3.5 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
                          >
                            Ver actualizaciones
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDeleteSite(site)}
                            className="w-full text-left px-3.5 py-2 hover:bg-rose-500/10 text-rose-600 dark:text-rose-400 cursor-pointer"
                          >
                            Eliminar sitio
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}

              {filteredSites.length === 0 && (
                <tr>
                  <td colSpan={13} className="py-10 text-center text-slate-500 dark:text-slate-400">
                    No se encontraron sitios con los filtros seleccionados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
