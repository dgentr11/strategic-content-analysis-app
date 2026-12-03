'use client';

import './header.css';
import Image from 'next/image';
import { SyncForm } from './syncForm';
import { usePostsStore } from '@/app/lib/usePostsStore';

export function Header() {

  const setPosts = usePostsStore((s) => s.setPosts);

  return (
    <div className="header"> 
      <div className="header__inner">
        <div className="header__branding">
            <div className="header__logo">
              <Image src="/utk-logo-horizontal.svg" loading="eager" width={238}height={54} alt="University of Tennessee, Knoxville" className="header__logo-image" />
            </div>
            <h1 className="header__title">Strategic Content Analysis</h1>
            <p className="header__description">Analyze Facilities Services WordPress content to understand trends and patterns.</p>
        </div>
        <SyncForm onResult={setPosts} />
      </div>
    </div>
  );
}
