'use client';

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { type CountItem } from '@/app/lib/aggregations';

const COLORS = ['#2563eb', '#16a34a', '#d97706', '#dc2626', '#7c3aed', '#0891b2', '#db2777'];

export function StoryTypeMix({ data }: { data: CountItem[] }) {
  return (
    <div className="rounded-lg border p-4">
      <h2 className="mb-2 text-sm font-medium text-gray-700">Story Type Mix</h2>
      {data.length === 0 ? (
        <p className="text-sm text-gray-400">No data for this range.</p>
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
  );
}