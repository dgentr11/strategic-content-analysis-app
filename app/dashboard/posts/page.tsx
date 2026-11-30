'use client';

import { Suspense, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { usePostsStore } from '@/app/lib/usePostsStore';
import { type WpPost } from '@/app/actions';
import { decodeHtmlEntities } from '@/app/lib/decodeHTMLEntities';
import { SummaryStats } from '@/app/components/summaryStats';
import { StoryTypeMix } from '@/app/components/storyTypeMix';
import { WordCountDistribution } from '@/app/components/wordCountDistribution';
import { countByStoryType, wordCountBuckets } from '@/app/lib/aggregations';
import { Header } from '@/app/components/header';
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
    <div className="dashboard dashboard--detail">
      <div className="dashboard__inner">
        <Header />
        <button
          onClick={() => router.back()}
          className="text-sm text-indigo-600 hover:underline"
        >
          &larr; Back to dashboard
        </button>

        <h1 className="text-xl font-semibold">
          {DIMENSION_LABELS[dimension]}: {value}
        </h1>
        <p className="text-sm text-gray-500">{filtered.length} posts</p>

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
        <div className="overflow-x-auto rounded-lg border">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left font-medium text-gray-600">Title</th>
                <th className="px-4 py-2 text-left font-medium text-gray-600">Date</th>
                {dimension === 'storyType' && (
                  <>
                    <th className="px-4 py-2 text-left font-medium text-gray-600">Units</th>
                    <th className="px-4 py-2 text-left font-medium text-gray-600">Departments</th>
                  </>
                )}
                {dimension !== 'storyType' && (
                  <th className="px-4 py-2 text-left font-medium text-gray-600">Story Types</th>
                )}
                <th className="px-4 py-2 text-left font-medium text-gray-600">Word Count</th>
                <th className="px-4 py-2 text-left font-medium text-gray-600">Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((post) => (
                <tr key={post.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2">{decodeHtmlEntities(post.title)}</td>
                  <td className="px-4 py-2">
                    {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : '—'}
                  </td>
                  {dimension === 'storyType' && (
                    <>
                      <td className="px-4 py-2">{post.units?.join(', ') || '—'}</td>
                      <td className="px-4 py-2">{post.departments?.join(', ') || '—'}</td>
                    </>
                  )}
                  {dimension !== 'storyType' && (
                    <td className="px-4 py-2">
                    {post.storyTypes && post.storyTypes.length > 0 ? post.storyTypes.join(', ') : '—'}
                  </td>
                  )}
                  <td className="px-4 py-2">{post.wordCount ?? '—'}</td>
                  <td className="px-4 py-2">
                    {post.link ? (
                      <a
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:underline"
                      >
                        View
                      </a>
                    ) : (
                      '—'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    
  );
}
