'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | string;
  variant?: 'light' | 'dark' | string;
  decorative?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', size = 'md', variant = 'dark', decorative = false }) => {
  const pathname = usePathname();
  const isRu = pathname?.startsWith('/ru');
  const isEn = pathname === '/partners' || pathname?.startsWith('/partners/');
  const isLight = variant === 'light';

  const sealSizes: Record<string, string> = {
    sm: 'h-8 sm:h-9 w-8 sm:w-9',
    md: 'h-9 sm:h-11 md:h-12 w-9 sm:w-11 md:w-12',
    lg: 'h-12 sm:h-14 md:h-16 w-12 sm:w-14 md:w-16'
  };

  const actualSize = sealSizes[size] || sealSizes.md;

  return (
    <Link 
      href={isEn ? '/partners' : isRu ? '/ru' : '/'} 
      className={`relative flex items-center gap-2 sm:gap-3 shrink-0 group select-none transition-all duration-300 min-h-[44px] ${className}`} 
      title={isEn ? 'Recruiter I Club, international B2B recruitment' : isRu ? 'Recruiter I Club, международный B2B рекрутинг' : 'Recruiter I Club, міжнародний B2B рекрутинг'}
      aria-label={isEn ? 'Recruiter I Club, partner agencies hub' : isRu ? 'Recruiter I Club, главная страница' : 'Recruiter I Club, головна сторінка'}
    >
      <div className={`relative ${actualSize} shrink-0 drop-shadow-[0_2px_8px_rgba(217,119,6,0.3)] transition-transform duration-300 group-hover:scale-105`}>
        <Image
          src="/images/logo/riclub_gold_seal_3d.png"
          alt={decorative ? '' : isEn ? 'Recruiter I Club logo' : 'Логотип Recruiter I Club'}
          width={48}
          height={48}
          priority={!decorative}
          className="w-full h-full object-contain"
        />
      </div>
      <div className="flex flex-col justify-center">
        <span className={`text-sm sm:text-base md:text-lg font-black tracking-tight leading-tight ${isLight ? 'text-white' : 'text-slate-900'}`}>
          RECRUITER <span className={isLight ? 'text-amber-400' : 'text-amber-600'}>I</span> CLUB
        </span>
        <span className={`text-[7.5px] sm:text-[9.5px] uppercase font-bold tracking-wider sm:tracking-widest leading-none mt-0.5 ${isLight ? 'text-slate-400' : 'text-slate-600'}`}>
          {isEn ? 'International operator' : isRu ? 'Международный оператор' : 'Міжнародний оператор'}
        </span>
      </div>
    </Link>
  );
};

export default BrandLogo;
