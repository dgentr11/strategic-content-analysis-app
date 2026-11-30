'use client';

import './header.css';
import Image from 'next/image';


export function Header() {
  

  return (
    <div className="header"> 
      <div className="header__inner">
        <div className="header__logo">
          <Image src="/utk-logo-horizontal.svg" width={238}height={54} alt="University of Tennessee, Knoxville" className="header__logo-image" />
        </div>
        <h1 className="header__title">Strategic Content Analysis</h1>
        <p className="header__description">Analyze Facilities Services WordPress content to understand trends and patterns.</p>
      </div>
    </div>
  );
}
