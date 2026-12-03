'use client';

import { Suspense, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { usePostsStore } from '@/app/lib/usePostsStore';
import { type WpPost } from '@/app/actions';
import { DetailTable } from '@/app/components/detailTable';
import { SummaryStats } from '@/app/components/summaryStats';
import { StoryTypeMix } from '@/app/components/storyTypeMix';
import { WordCountDistribution } from '@/app/components/wordCountDistribution';
import { countByStoryType, wordCountBuckets } from '@/app/lib/aggregations';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import '../page.css';


type Dimension = 'unit' | 'department' | 'storyType';

// Posts can belong to multiple units/departments/story types, so a post
// matches a clicked bar/slice if the value appears anywhere in its array
// (not just a single value). Keep this in sync with however
// countByUnit/countByDepartment/countByStoryType in aggregations.ts
// attribute multi-value posts (they should also count a post once per
// unit/department/story type it belongs to). Comparison is case-insensitive
// since chart labels and stored values may differ in casing.
function postMatchesDimension(post: WpPost, dimension: Dimension, value: string): boolean {
  const values =
    dimension === 'unit' ? post.units : dimension === 'department' ? post.departments : post.storyTypes;
  const target = value.toLowerCase();
  if (!values || values.length === 0) return target === 'unassigned';
  return values.some((v) => v.toLowerCase() === target);
}

const DIMENSION_LABELS: Record<Dimension, string> = {
  unit: 'Unit',
  department: 'Department',
  storyType: 'Story Type',
};

// useSearchParams() opts the route out of static prerendering unless the
// component reading it is wrapped in Suspense. The default export below
// provides that boundary; all the real logic lives here.
export default function PostDetailPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-gray-500">Loading…</div>}>
      <PostDetailContent />
    </Suspense>
  );
}

function PostDetailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const posts = usePostsStore((s) => s.posts);

  const dimension = (searchParams.get('dimension') as Dimension) ?? 'unit';
  const value = searchParams.get('value') ?? '';

  const filtered = useMemo(
    () => posts.filter((p) => postMatchesDimension(p, dimension, value)),
    [posts, dimension, value]
  );

  const storyTypeData = useMemo(() => countByStoryType(filtered), [filtered]);
  const wordCountData = useMemo(() => wordCountBuckets(filtered), [filtered]);

  if (posts.length === 0) {
    return (
      <div className="dashboard">
        <div className="dashboard__inner">
          <Header />
          <p className="text-sm text-gray-500">
            No data loaded. Go back to the dashboard and run a sync first.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
    <div className="dashboard dashboard--detail">
      <div className="dashboard__inner">

        <Header />

        <button
          onClick={() => router.back()}
          className="dashboard__back-button button button--secondary"
        >
          &larr; Back to dashboard
        </button>

        <h1 className="dashboard__detail-title">
          {DIMENSION_LABELS[dimension]}: {value}
        </h1>

        <SummaryStats posts={filtered} showBreakdownCards={false} />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2"> 
            {dimension != 'storyType' && (
              <StoryTypeMix
                data={storyTypeData}
                onSliceClick={(name) =>
                  router.push(
                    `/dashboard/posts?dimension=storyType&value=${encodeURIComponent(name)}`
                  )
                }
              />
            )}
            <WordCountDistribution data={wordCountData} />
        </div>

        <DetailTable posts={filtered} dimension={dimension} />
      </div>
    </div>
    <Footer />
    </>
  );
}
