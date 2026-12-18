import { useCallback, useEffect, useState } from 'react';
import { CLIENTS, CLIENT_MAP } from '../data/studioOsData';
import type { RoleLens, WorkspaceView } from '../types/studio';

const DEFAULT_VIEW: WorkspaceView = 'home';
const DEFAULT_ROLE: RoleLens = 'all';
const DEFAULT_CLIENT_ID = CLIENTS[0]?.id ?? 'sunrise-foods';

const VALID_VIEWS = new Set<WorkspaceView>([
  'home',
  'client-call',
  'design-system',
  'projects',
  'clients',
  'finance',
  'hiring',
  'sales',
]);

export interface StudioNavState {
  view: WorkspaceView;
  role: RoleLens;
  clientId: string;
}

function readStateFromUrl(): StudioNavState {
  if (typeof window === 'undefined') {
    return { view: DEFAULT_VIEW, role: DEFAULT_ROLE, clientId: DEFAULT_CLIENT_ID };
  }
  const params = new URLSearchParams(window.location.search);
  const rawView = params.get('view') as WorkspaceView | null;
  const rawRole = params.get('role');
  const rawClient = params.get('client');

  return {
    view: rawView && VALID_VIEWS.has(rawView) ? rawView : DEFAULT_VIEW,
    role: rawRole === 'editor' ? 'editor' : DEFAULT_ROLE,
    clientId: rawClient && CLIENT_MAP.has(rawClient) ? rawClient : DEFAULT_CLIENT_ID,
  };
}

function syncUrl(state: StudioNavState, mode: 'push' | 'replace'): void {
  const params = new URLSearchParams(window.location.search);

  if (state.view === DEFAULT_VIEW) params.delete('view');
  else params.set('view', state.view);

  if (state.role === DEFAULT_ROLE) params.delete('role');
  else params.set('role', state.role);

  if (state.clientId === DEFAULT_CLIENT_ID) params.delete('client');
  else params.set('client', state.clientId);

  const query = params.toString();
  const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (nextUrl === currentUrl) return;

  if (mode === 'push') {
    window.history.pushState(null, '', nextUrl);
  } else {
    window.history.replaceState(null, '', nextUrl);
  }
}

/**
 * URL-synchronized navigation state supporting browser Back/Forward history,
 * page reloads, client focus, and role scoping.
 */
export function useStudioNavigation() {
  const [navState, setNavState] = useState<StudioNavState>(readStateFromUrl);

  useEffect(() => {
    syncUrl(navState, 'replace');
  }, [navState]);

  useEffect(() => {
    const handlePopState = () => setNavState(readStateFromUrl());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((updater: (prev: StudioNavState) => StudioNavState) => {
    setNavState((prev) => {
      const next = updater(prev);
      if (
        next.view === prev.view &&
        next.role === prev.role &&
        next.clientId === prev.clientId
      ) {
        return prev;
      }
      syncUrl(next, 'push');
      return next;
    });
  }, []);

  const setView = useCallback(
    (view: WorkspaceView) => navigate((prev) => ({ ...prev, view })),
    [navigate],
  );

  const setRole = useCallback(
    (role: RoleLens) => navigate((prev) => ({ ...prev, role })),
    [navigate],
  );

  const setClientId = useCallback(
    (clientId: string) => {
      if (!CLIENT_MAP.has(clientId)) return;
      navigate((prev) => ({ ...prev, clientId }));
    },
    [navigate],
  );

  const openClientCall = useCallback(
    (clientId: string) =>
      navigate((prev) => ({
        ...prev,
        view: 'client-call',
        clientId: CLIENT_MAP.has(clientId) ? clientId : prev.clientId,
      })),
    [navigate],
  );

  return {
    view: navState.view,
    role: navState.role,
    clientId: navState.clientId,
    setView,
    setRole,
    setClientId,
    openClientCall,
  };
}
