'use client';

import { useState } from 'react';
import { fetchPosts, type WpPost } from '@/app/actions';

type Props = {
  onResult: (posts: WpPost[]) => void;
};

export function SyncForm({ onResult }: Props) {
  const [after, setAfter] = useState('');
  const [before, setBefore] = useState('');
  const [allTime, setAllTime] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSync() {
    setLoading(true);
    setError(null);
    try {
      const posts = await fetchPosts(
        allTime ? {} : { after: after || undefined, before: before || undefined }
      );
      onResult(posts);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Sync failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-wrap items-end gap-4 rounded-lg border p-4">
      <label className="flex items-center gap-2 text-sm font-medium">
        <input
          type="checkbox"
          checked={allTime}
          onChange={(e) => setAllTime(e.target.checked)}
        />
        All time
      </label>

      <div className="flex flex-col gap-1">
        <label className="text-xs text-gray-500">From</label>
        <input
          type="date"
          value={after}
          disabled={allTime}
          onChange={(e) => setAfter(e.target.value)}
          className="rounded border px-2 py-1 text-sm disabled:bg-gray-100"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs text-gray-500">To</label>
        <input
          type="date"
          value={before}
          disabled={allTime}
          onChange={(e) => setBefore(e.target.value)}
          className="rounded border px-2 py-1 text-sm disabled:bg-gray-100"
        />
      </div>

      <button
        onClick={handleSync}
        disabled={loading || (!allTime && !after && !before)}
        className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
      >
        {loading ? 'Syncing...' : 'Sync Now'}
      </button>

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
