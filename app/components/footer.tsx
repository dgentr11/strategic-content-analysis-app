'use client';

import './footer.css';
import Image from 'next/image';

export function Footer() {

  return (
    <div className="footer"> 
        <div className="footer__inner">
            <div className="footer__branding">
                <div className="footer__logo">
                    <Image src="/fs-logo-reverse-centered.png" width={150} height={150} alt="University of Tennessee, Knoxville" className="footer__logo-image" />
                </div>
            </div>
        </div>
    </div>
  );
}
