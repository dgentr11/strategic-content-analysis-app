'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { type WpPost } from '@/app/actions';

interface PostsState {
  posts: WpPost[];
  hasSynced: boolean;
  setPosts: (posts: WpPost[]) => void;
}

// Persisted to sessionStorage so the detail/drill-down pages can read the
// same post set after a client-side navigation, without re-syncing.
export const usePostsStore = create<PostsState>()(
  persist(
    (set) => ({
      posts: [],
      hasSynced: false,
      setPosts: (posts) => set({ posts, hasSynced: true }),
    }),
    {
      name: 'posts',
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
