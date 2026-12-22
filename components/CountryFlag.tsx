import React from 'react';

export type CountryFlagCode = 'uz' | 'in' | 'bd' | 'np' | 'ph' | 'az';

export function countryCodeFromSlug(slug: string): CountryFlagCode {
  switch (slug) {
    case 'uzbekistan':
      return 'uz';
    case 'india':
      return 'in';
    case 'bangladesh':
      return 'bd';
    case 'nepal':
      return 'np';
    case 'philippines':
      return 'ph';
    case 'azerbaijan':
      return 'az';
    default:
      return 'uz';
  }
}

export default function CountryFlag({
  code,
  className = 'w-5 h-3.5',
}: {
  code: CountryFlagCode;
  className?: string;
}) {
  const baseClass = `inline-block rounded-[3px] ring-1 ring-black/15 shrink-0 overflow-hidden ${className}`;

  switch (code) {
    case 'uz':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="5" fill="#0099B5" />
          <rect y="5" width="24" height="0.7" fill="#CE1126" />
          <rect y="5.7" width="24" height="4.6" fill="#FFFFFF" />
          <rect y="10.3" width="24" height="0.7" fill="#CE1126" />
          <rect y="11" width="24" height="5" fill="#1EB53A" />
          <circle cx="4.3" cy="2.5" r="1.4" fill="#FFFFFF" />
          <circle cx="4.9" cy="2.5" r="1.15" fill="#0099B5" />
          <circle cx="7.4" cy="1.8" r="0.35" fill="#FFFFFF" />
          <circle cx="8.8" cy="1.8" r="0.35" fill="#FFFFFF" />
          <circle cx="10.2" cy="1.8" r="0.35" fill="#FFFFFF" />
          <circle cx="7.4" cy="3.2" r="0.35" fill="#FFFFFF" />
          <circle cx="8.8" cy="3.2" r="0.35" fill="#FFFFFF" />
          <circle cx="10.2" cy="3.2" r="0.35" fill="#FFFFFF" />
        </svg>
      );
    case 'in':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="5.33" fill="#FF9933" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#138808" />
          <circle cx="12" cy="8" r="2" fill="none" stroke="#000080" strokeWidth="0.7" />
          <circle cx="12" cy="8" r="0.5" fill="#000080" />
        </svg>
      );
    case 'bd':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#006A4E" />
          <circle cx="10.5" cy="8" r="4.5" fill="#F42A41" />
        </svg>
      );
    case 'np':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#F8FAFC" />
          <path
            d="M5 1.5 L18 7.5 L10 7.5 L19 14.5 L5 14.5 Z"
            fill="#DC143C"
            stroke="#003893"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="9.2" cy="11.6" r="1.4" fill="#FFFFFF" />
          <circle cx="8.8" cy="5.8" r="1" fill="#FFFFFF" />
        </svg>
      );
    case 'ph':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="8" fill="#0038A8" />
          <rect y="8" width="24" height="8" fill="#CE1126" />
          <polygon points="0,0 10.5,8 0,16" fill="#FFFFFF" />
          <circle cx="3.8" cy="8" r="1.8" fill="#FCD116" />
        </svg>
      );
    case 'az':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="5.33" fill="#00B5E2" />
          <rect y="5.33" width="24" height="5.34" fill="#EF3340" />
          <rect y="10.67" width="24" height="5.33" fill="#509E2F" />
          <circle cx="11.5" cy="8" r="1.9" fill="#FFFFFF" />
          <circle cx="12.2" cy="8" r="1.5" fill="#EF3340" />
          <circle cx="14.1" cy="8" r="0.6" fill="#FFFFFF" />
        </svg>
      );
  }
}
