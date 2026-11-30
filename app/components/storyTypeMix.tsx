'use client';

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { type CountItem } from '@/app/lib/aggregations';
import './storyTypeMix.css';

const COLORS = [
  'var(--utk-orange)',
  'var(--utk-river)',
  'var(--utk-smoky)',
  'var(--utk-gray-500)',
  'var(--utk-gray-700)',
  'var(--utk-gray-300)',
  'var(--utk-gray-900)',
];
type Props = {
  data: CountItem[];
  onSliceClick?: (name: string) => void;
};

export function StoryTypeMix({ data, onSliceClick }: Props) {
  return (
    <div className="story-types">
      <div className="story-types__inner">
          <h2 className="story-types__heading">Story Type Mix</h2>
        {data.length === 0 ? (
          <p className="story-types__no-data">No data for this range.</p>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={data}
                dataKey="count"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label={(entry) => `${entry.name} (${entry.count})`}
                cursor={onSliceClick ? 'pointer' : 'default'}
                onClick={(entry) => {
                  const name = (entry?.name ?? entry?.payload?.name) as string | undefined;
                  if (name) onSliceClick?.(name);
                }}
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
      
    </div>
  );
}
