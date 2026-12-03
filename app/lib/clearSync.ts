/**
 * lib/clearSync.ts
 *
 * Clears cached sync results so the dashboard doesn't reload stale data
 * on next visit. Covers localStorage, sessionStorage, and an optional
 * in-memory store reset (e.g. Zustand) passed in by the caller.
 *
 * Usage:
 *   clearSyncCache();                         // clears everything prefixed "sync"
 *   clearSyncCache({ prefix: "dashboard_" });  // custom key prefix
 *   clearSyncCache({ resetStore: () => useDashboardStore.getState().reset() });
 */

export interface ClearSyncOptions {
  /** Only remove storage keys starting with this prefix. Default: "sync" */
  prefix?: string;
  /** Also clear ALL localStorage/sessionStorage, ignoring prefix. Default: false */
  clearAllStorage?: boolean;
  /** Optional callback to reset an app store (Zustand, Context, etc). */
  resetStore?: () => void;
  /** Reload the page after clearing. Default: false */
  reload?: boolean;
}

function clearStorageByPrefix(storage: Storage, prefix: string) {
  const keysToRemove: string[] = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (key && key.toLowerCase().startsWith(prefix.toLowerCase())) {
      keysToRemove.push(key);
    }
  }
  keysToRemove.forEach((key) => storage.removeItem(key));
}

export function clearSyncCache(options: ClearSyncOptions = {}) {
  const { prefix = "sync", clearAllStorage = false, resetStore, reload = false } = options;

  if (typeof window === "undefined") return; // no-op on server

  try {
    if (clearAllStorage) {
      window.localStorage.clear();
      window.sessionStorage.clear();
    } else {
      clearStorageByPrefix(window.localStorage, prefix);
      clearStorageByPrefix(window.sessionStorage, prefix);
    }
  } catch (err) {
    console.warn("clearSyncCache: failed to clear storage", err);
  }

  resetStore?.();

  if (reload) {
    window.location.reload();
  }
}
