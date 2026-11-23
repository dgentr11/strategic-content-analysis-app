'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { type CountItem } from '@/app/lib/aggregations';

type Props = {
  title: string;
  data: CountItem[];
};

export function TagBreakdownChart({ title, data }: Props) {
  // Height scales with number of bars so labels don't overlap.
  const height = Math.max(200, data.length * 36);

  return (
    <div className="rounded-lg border p-4">
      <h2 className="mb-2 text-sm font-medium text-gray-700">{title}</h2>
      {data.length === 0 ? (
        <p className="text-sm text-gray-400">No data for this range.</p>
      ) : (
        <ResponsiveContainer width="100%" height={height}>
          <BarChart data={data} layout="vertical" margin={{ left: 24 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" allowDecimals={false} />
            <YAxis type="category" dataKey="name" width={140} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="count" fill="#2563eb" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
