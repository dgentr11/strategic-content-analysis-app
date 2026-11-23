import { type WpPost } from '@/app/actions';

export type CountItem = { name: string; count: number };

function countByTag(posts: WpPost[], key: 'units' | 'departments' | 'storyTypes'): CountItem[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    const tags = post[key].length ? post[key] : ['(untagged)'];
    for (const tag of tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export const countByUnit = (posts: WpPost[]) => countByTag(posts, 'units');
export const countByDepartment = (posts: WpPost[]) => countByTag(posts, 'departments');
export const countByStoryType = (posts: WpPost[]) => countByTag(posts, 'storyTypes');

export function wordCountBuckets(posts: WpPost[]): CountItem[] {
  const bucketSize = 250;
  const counts = new Map<string, number>();

  for (const post of posts) {
    const bucketStart = Math.floor(post.wordCount / bucketSize) * bucketSize;
    const label = `${bucketStart}-${bucketStart + bucketSize - 1}`;
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }

  // Sort numerically by bucket start rather than alphabetically.
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => parseInt(a.name) - parseInt(b.name));
}

export function summaryStats(posts: WpPost[]) {
  const totalPosts = posts.length;
  const totalWords = posts.reduce((sum, p) => sum + p.wordCount, 0);
  const avgWordCount = totalPosts ? Math.round(totalWords / totalPosts) : 0;
  const uniqueUnits = new Set(posts.flatMap((p) => p.units)).size;
  const uniqueDepartments = new Set(posts.flatMap((p) => p.departments)).size;

  return { totalPosts, avgWordCount, uniqueUnits, uniqueDepartments };
}