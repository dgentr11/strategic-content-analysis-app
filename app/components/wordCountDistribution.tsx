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

export function WordCountDistribution({ data }: { data: CountItem[] }) {
  return (
    <div className="rounded-lg border p-4">
      <h2 className="mb-2 text-sm font-medium text-gray-700">Word Count Distribution</h2>
      {data.length === 0 ? (
        <p className="text-sm text-gray-400">No data for this range.</p>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-30} textAnchor="end" height={60} />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill="#7c3aed" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}