'use server';

export type WpPost = {
  id: number;
  title: string;
  link: string;
  excerpt?: string;
  publishedAt: string;
  wordCount: number;
  meta_title?: string;
  meta_description?: string;
  units: string[];
  departments: string[];
  storyTypes: string[];
};

export async function fetchPosts(params: {
  after?: string;
  before?: string;
}): Promise<WpPost[]> {
  const query = new URLSearchParams({
    _embed: 'true',
    per_page: '100',
    orderby: 'date',
    order: 'desc',
  });

  // WP REST API expects full ISO8601 datetimes for after/before.
  // "before" is exclusive of time-of-day, so push it to end of day.
  if (params.after) {
    query.set('after', `${params.after}T00:00:00`);
  }
  if (params.before) {
    query.set('before', `${params.before}T23:59:59`);
  }

  let allPosts: any[] = [];
  let page = 1;
  let totalPages = 1;

  // WP caps per_page at 100; loop through pages for larger ranges.
  do {
    query.set('page', String(page));
    const res = await fetch(
      `${process.env.WP_API_URL}/posts?${query.toString()}`,
      { cache: 'no-store' }
    );

    if (!res.ok) {
      if (res.status === 400 && page > 1) break; // past last page
      throw new Error(`WP API error: ${res.status}`);
    }

    totalPages = Number(res.headers.get('X-WP-TotalPages') ?? '1');
    const batch = await res.json();
    allPosts = allPosts.concat(batch);
    page++;
  } while (page <= totalPages);

  return allPosts.map((p: any) => {
    const terms = p._embedded?.['wp:term'] ?? [];
    const unitTerms = terms.find((t: any[]) => t[0]?.taxonomy === 'units') ?? [];
    const deptTerms = terms.find((t: any[]) => t[0]?.taxonomy === 'departments') ?? [];
    const storyTerms = terms.find((t: any[]) => t[0]?.taxonomy === 'story-types') ?? [];

    return {
      id: p.id,
      title: p.title.rendered,
      link: p.link,
      excerpt: p.excerpt?.rendered,
      publishedAt: p.date,
      wordCount: p.yoast_head_json?.schema?.['@graph']?.[0]?.wordCount ?? 0,
      meta_title: p.yoast_head_json?.title,
      meta_description: p.yoast_head_json?.description,
      units: unitTerms.map((t: any) => t.name),
      departments: deptTerms.map((t: any) => t.name),
      storyTypes: storyTerms.map((t: any) => t.name),
    };
  });
}

