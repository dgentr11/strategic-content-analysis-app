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
import './wordCountDistribution.css'

export function WordCountDistribution({ data }: { data: CountItem[] }) {
  return (
    <div className="word-count">
      <div className="word-count__inner">
          <h2 className="word-count__heading">Word Count Distribution</h2>
          {data.length === 0 ? (
            <p className="word-count__no-data">No data for this range.</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-30} textAnchor="end" height={60} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="var(--utk-orange)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
    </div>
  );
}