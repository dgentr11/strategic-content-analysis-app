'use client';

import { useState } from 'react';
import { fetchPosts, type WpPost } from '@/app/actions';
import './syncForm.css';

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
    <div className="sync-form">
      <div className="sync-form__inner flex flex-wrap">
        <label className="sync-form__item sync-form__checkbox flex-item">
          <input
            type="checkbox"
            checked={allTime}
            onChange={(e) => setAllTime(e.target.checked)}
          />
          All time
        </label>

        <div className="sync-form__item sync-form__input flex-item">
          <label className="text-xs text-gray-500">From</label>
          <input
            type="date"
            value={after}
            disabled={allTime}
            onChange={(e) => setAfter(e.target.value)}
            className="rounded border px-2 py-1 text-sm disabled:bg-gray-100"
          />
        </div>

        <div className="sync-form__item sync-form__input flex-item">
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
          className="sync-form__button button button--primary"
        >
          {loading ? 'Syncing...' : 'Sync Now'}
        </button>

        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    </div>
  );
}
