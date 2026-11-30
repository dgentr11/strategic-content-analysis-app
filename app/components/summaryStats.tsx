'use client';

import { type WpPost } from '@/app/actions';
import { summaryStats } from '@/app/lib/aggregations';
import './summaryStats.css';

type Props = {
  posts: WpPost[];
  showBreakdownCards?: boolean; // set false to hide Units/Departments cards (e.g. on detail pages)
};

export function SummaryStats({ posts, showBreakdownCards = true }: Props) {
  const { totalPosts, avgWordCount, uniqueUnits, uniqueDepartments } = summaryStats(posts);

  const cards = [
    { label: 'Total Posts', value: totalPosts },
    { label: 'Avg Word Count', value: avgWordCount },
    ...(showBreakdownCards
      ? [
          { label: 'Units Represented', value: uniqueUnits },
          { label: 'Departments Represented', value: uniqueDepartments },
        ]
      : []),
  ];

  return (
    <div className="summary-stats"> 
      <div className="summary-stats__inner flex flex-wrap">
        {cards.map((c) => (
          <div key={c.label} className="summary-stats__item flex__item flex__item--4">
            <p className="text-xs text-gray-500">{c.label}</p>
            <p className="text-2xl font-semibold">{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
