'use client';

import { useMemo, useState } from 'react';
import { SyncForm } from '@/app/components/syncForm';
import { SummaryStats } from '@/app/components/summaryStats';
import { TagBreakdownChart } from '@/app/components/tagBreakdownChart';
import { StoryTypeMix } from '@/app/components/storyTypeMix';
import { WordCountDistribution } from '@/app/components/wordCountDistribution';
import { type WpPost } from '@/app/actions';
import {
  countByUnit,
  countByDepartment,
  countByStoryType,
  wordCountBuckets,
} from '@/app/lib/aggregations';

export default function DashboardPage() {
  const [posts, setPosts] = useState<WpPost[]>([]);
  const [hasSynced, setHasSynced] = useState(false);

  // Recompute aggregations only when the post set changes.
  const unitData = useMemo(() => countByUnit(posts), [posts]);
  const departmentData = useMemo(() => countByDepartment(posts), [posts]);
  const storyTypeData = useMemo(() => countByStoryType(posts), [posts]);
  const wordCountData = useMemo(() => wordCountBuckets(posts), [posts]);

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-semibold">Content Analysis Dashboard</h1>

      <SyncForm
        onResult={(result) => {
          setPosts(result);
          setHasSynced(true);
        }}
      />

      {!hasSynced && (
        <p className="text-sm text-gray-500">Run a sync to load data.</p>
      )}

      {hasSynced && (
        <>
          <SummaryStats posts={posts} />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <TagBreakdownChart title="Posts by Unit" data={unitData} />
            <TagBreakdownChart title="Posts by Department" data={departmentData} />
            <StoryTypeMix data={storyTypeData} />
            <WordCountDistribution data={wordCountData} />
          </div>
        </>
      )}
    </div>
  );
}