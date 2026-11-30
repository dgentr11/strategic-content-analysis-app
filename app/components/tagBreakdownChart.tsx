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
import './tagBreakdownChart.css'

type Props = {
  title: string;
  data: CountItem[];
  onBarClick?: (name: string) => void;
};

export function TagBreakdownChart({ title, data, onBarClick }: Props) {
  // Height scales with number of bars so labels don't overlap.
  const height = Math.max(200, data.length * 36);

  return (
    <div className="tag-chart">
      <div className="tag-chart__inner">
          <h2 className="tag-chart__heading">{title}</h2>
          {data.length === 0 ? (
            <p className="tag-chart__no-data">No data for this range.</p>
          ) : (
            <ResponsiveContainer width="100%" height={height}>
              <BarChart data={data} layout="vertical" margin={{ left: 24 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" allowDecimals={false} />
                <YAxis type="category" dataKey="name" width={140} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar
                  dataKey="count"
                  fill="var(--utk-orange)"
                  activeBar={{ fill: 'var(--utk-gray-200)' }}
                  cursor={onBarClick ? 'pointer' : 'default'}
                  radius={[0, 4, 4, 0]}
                  onClick={(entry) => {
                    const name = entry?.name as string | undefined;
                    if (name) onBarClick?.(name);
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
    </div>
  );
}
