'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { SyncForm } from '@/app/components/syncForm';
import { SummaryStats } from '@/app/components/summaryStats';
import { TagBreakdownChart } from '@/app/components/tagBreakdownChart';
import { StoryTypeMix } from '@/app/components/storyTypeMix';
import { WordCountDistribution } from '@/app/components/wordCountDistribution';
import { usePostsStore } from '@/app/lib/usePostsStore';
import { Header } from '@/app/components/header';
import {
  countByUnit,
  countByDepartment,
  countByStoryType,
  wordCountBuckets,
} from '@/app/lib/aggregations';
import  './page.css';

export default function DashboardPage() {
  const router = useRouter();
  const posts = usePostsStore((s) => s.posts);
  const hasSynced = usePostsStore((s) => s.hasSynced);
  const setPosts = usePostsStore((s) => s.setPosts);

  const unitData = useMemo(() => countByUnit(posts), [posts]);
  const departmentData = useMemo(() => countByDepartment(posts), [posts]);
  const storyTypeData = useMemo(() => countByStoryType(posts), [posts]);
  const wordCountData = useMemo(() => wordCountBuckets(posts), [posts]);

  return (
    <div className="dashboard">
      <div className="dashboard__inner">
        <Header />

        <SyncForm onResult={setPosts} />

        {!hasSynced && (
          <p className="text-sm text-gray-500 dashboard__description">Run a sync to load data.</p>
        )}

        {hasSynced && (
          <>
            <SummaryStats posts={posts} showBreakdownCards={true} />

            <div className="dashboard__main grid grid-cols-1 gap-4 lg:grid-cols-2">
                <TagBreakdownChart
                  title="Posts by Unit"
                  data={unitData}
                  onBarClick={(name) =>
                    router.push(`/dashboard/posts?dimension=unit&value=${encodeURIComponent(name)}`)
                  }
                />
                <TagBreakdownChart
                  title="Posts by Department"
                  data={departmentData}
                  onBarClick={(name) =>
                    router.push(
                      `/dashboard/posts?dimension=department&value=${encodeURIComponent(name)}`
                    )
                  }
                />
                <StoryTypeMix
                  data={storyTypeData}
                  onSliceClick={(name) =>
                    router.push(
                      `/dashboard/posts?dimension=storyType&value=${encodeURIComponent(name)}`
                    )
                  }
                />
                <WordCountDistribution data={wordCountData} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
