'use client';

import { type WpPost } from '@/app/actions';
import { summaryStats } from '@/app/lib/aggregations';

export function SummaryStats({ posts }: { posts: WpPost[] }) {
  const { totalPosts, avgWordCount, uniqueUnits, uniqueDepartments } = summaryStats(posts);

  const cards = [
    { label: 'Total Posts', value: totalPosts },
    { label: 'Avg Word Count', value: avgWordCount },
    { label: 'Units Represented', value: uniqueUnits },
    { label: 'Departments Represented', value: uniqueDepartments },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {cards.map((c) => (
        <div key={c.label} className="rounded-lg border p-4">
          <p className="text-xs text-gray-500">{c.label}</p>
          <p className="text-2xl font-semibold">{c.value}</p>
        </div>
      ))}
    </div>
  );
}