'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { type WpPost } from '@/app/actions';

interface PostsState {
  posts: WpPost[];
  hasSynced: boolean;
  setPosts: (posts: WpPost[]) => void;
  resetSync: () => void;
}

export const usePostsStore = create<PostsState>()(
  persist(
    (set) => ({
      posts: [],
      hasSynced: false,
      setPosts: (posts) => set({ posts, hasSynced: true }),
      resetSync: () => {
        set({ posts: [], hasSynced: false });
        usePostsStore.persist.clearStorage();
      },
    }),
    {
      name: 'posts',
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);