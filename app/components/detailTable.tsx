import { decodeHtmlEntities } from '@/app/lib/decodeHTMLEntities';
import './detailTable.css';

export interface Post {
  id: string | number;
  title: string;
  publishedAt?: string | null;
  units?: string[];
  departments?: string[];
  storyTypes?: string[];
  wordCount?: number | null;
  link?: string | null;
}

interface DetailTableProps {
  posts: Post[];
  dimension: string;
}

export function DetailTable({ posts, dimension }: DetailTableProps) {
  const isStoryType = dimension === 'storyType';

  return (
    <div className="detail-table__container">
      <table className="detail-table">
        <thead className="detail-table__head">
          <tr className="detail-table__row detail-table__row--header">
            <th className="detail-table__cell">Title</th>
            <th className="detail-table__cell">Date</th>
            {isStoryType && (
              <>
                <th className="detail-table__cell">Units</th>
                <th className="detail-table__cell">Departments</th>
              </>
            )}
            {!isStoryType && (
              <th className="detail-table__cell">Story Types</th>
            )}
            <th className="detail-table__cell">Word Count</th>
            <th className="detail-table__cell">Link</th>
          </tr>
        </thead>
        <tbody className="detail-table__body">
          {posts.map((post) => (
            <tr key={post.id} className="detail-table__row">
              <td className="detail-table__cell">{decodeHtmlEntities(post.title)}</td>
              <td className="detail-table__cell">
                {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : '—'}
              </td>
              {isStoryType && (
                <>
                  <td className="detail-table__cell">{post.units?.join(', ') || '—'}</td>
                  <td className="detail-table__cell">{post.departments?.join(', ') || '—'}</td>
                </>
              )}
              {!isStoryType && (
                <td className="detail-table__cell">
                  {post.storyTypes && post.storyTypes.length > 0 ? post.storyTypes.join(', ') : '—'}
                </td>
              )}
              <td className="detail-table__cell">{post.wordCount ?? '—'}</td>
              <td className="detail-table__cell">
                {post.link ? (
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="detail-table__link"
                  >
                    View&nbsp;<span>&#10095;</span>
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
  );
}
