import { useId } from 'react';

interface Icon3DProps {
  className?: string;
}

/**
 * Precision 3D isometric architectural icons crafted in slate & electric cobalt
 * for Obsidian / Alabaster dual-theme surfaces.
 */

export function Icon3DBrowser({ className = 'h-7 w-7' }: Icon3DProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-back`} x1="6" y1="7" x2="32" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E40AF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`${uid}-front`} x1="8" y1="12" x2="34" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
      </defs>
      {/* Back depth slab */}
      <rect x="6" y="7" width="23" height="19" rx="3.5" fill={`url(#${uid}-back)`} stroke="#3B82F6" strokeOpacity="0.45" strokeWidth="1" />
      {/* Foreground tilted window plane */}
      <rect x="11" y="13" width="23" height="20" rx="3.5" fill={`url(#${uid}-front)`} stroke="#93C5FD" strokeOpacity="0.7" strokeWidth="1" />
      {/* Top window bar */}
      <path d="M11 16.5C11 14.567 12.567 13 14.5 13H30.5C32.433 13 34 14.567 34 16.5V18H11V16.5Z" fill="#EFF6FF" fillOpacity="0.22" />
      <circle cx="14.5" cy="15.5" r="1" fill="#E0F2FE" />
      <circle cx="17.5" cy="15.5" r="1" fill="#BAE6FD" fillOpacity="0.8" />
      {/* UI layout blocks */}
      <rect x="14.5" y="21" width="16" height="3" rx="1.2" fill="#FFFFFF" fillOpacity="0.92" />
      <rect x="14.5" y="26" width="9" height="4" rx="1.2" fill="#BAE6FD" fillOpacity="0.75" />
      <rect x="25" y="26" width="5.5" height="4" rx="1.2" fill="#FFFFFF" fillOpacity="0.45" />
    </svg>
  );
}

export function Icon3DServer({ className = 'h-7 w-7' }: Icon3DProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-top`} x1="20" y1="6" x2="20" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id={`${uid}-left`} x1="7" y1="13" x2="20" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id={`${uid}-right`} x1="20" y1="13" x2="33" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>
      {/* Lower server rack */}
      <path d="M20 18L33 23.5V30L20 35.5L7 30V23.5L20 18Z" fill={`url(#${uid}-right)`} stroke="#60A5FA" strokeOpacity="0.45" strokeWidth="1" />
      <path d="M7 23.5L20 29V35.5L7 30V23.5Z" fill={`url(#${uid}-left)`} />
      <path d="M20 18L33 23.5L20 29L7 23.5L20 18Z" fill="#1E40AF" />
      {/* Upper server blade */}
      <path d="M20 6L33 11.5V18L20 23.5L7 18V11.5L20 6Z" fill={`url(#${uid}-right)`} stroke="#93C5FD" strokeOpacity="0.7" strokeWidth="1" />
      <path d="M7 11.5L20 17V23.5L7 18V11.5Z" fill={`url(#${uid}-left)`} />
      <path d="M20 6L33 11.5L20 17L7 11.5L20 6Z" fill={`url(#${uid}-top)`} />
      {/* Status LED bars */}
      <path d="M10.5 15.5L16 17.8" stroke="#E0F2FE" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M10.5 27.5L16 29.8" stroke="#60A5FA" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Icon3DCubeNode({ className = 'h-7 w-7' }: Icon3DProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-top`} x1="20" y1="6" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BFDBFE" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id={`${uid}-left`} x1="8" y1="13" x2="20" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id={`${uid}-right`} x1="20" y1="13" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E40AF" />
          <stop offset="100%" stopColor="#0B1120" />
        </linearGradient>
      </defs>
      <path d="M20 6L32 13V27L20 34L8 27V13L20 6Z" fill={`url(#${uid}-right)`} stroke="#93C5FD" strokeOpacity="0.65" strokeWidth="1" />
      <path d="M8 13L20 20V34L8 27V13Z" fill={`url(#${uid}-left)`} />
      <path d="M20 6L32 13L20 20L8 13L20 6Z" fill={`url(#${uid}-top)`} />
      {/* Inner recessed isometric cube face */}
      <path d="M20 10L26.5 13.75L20 17.5L13.5 13.75L20 10Z" fill="#EFF6FF" fillOpacity="0.45" />
      <path d="M20 20V34" stroke="#93C5FD" strokeOpacity="0.55" strokeWidth="1" />
    </svg>
  );
}

export function Icon3DDatabase({ className = 'h-7 w-7' }: Icon3DProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-body`} x1="9" y1="12" x2="31" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="50%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={`${uid}-cap`} x1="9" y1="7" x2="31" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BFDBFE" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      {/* Cylinder shell */}
      <path d="M9 12V28.5C9 31.26 13.92 33.5 20 33.5C26.08 33.5 31 31.26 31 28.5V12H9Z" fill={`url(#${uid}-body)`} stroke="#93C5FD" strokeOpacity="0.55" strokeWidth="1" />
      {/* Mid divider arcs */}
      <path d="M9 20.5C9 23.26 13.92 25.5 20 25.5C26.08 25.5 31 23.26 31 20.5" stroke="#BAE6FD" strokeOpacity="0.55" strokeWidth="1.2" />
      {/* Top 3D cap */}
      <ellipse cx="20" cy="12" rx="11" ry="4.5" fill={`url(#${uid}-cap)`} stroke="#DBEAFE" strokeOpacity="0.8" strokeWidth="1" />
      <ellipse cx="20" cy="12" rx="5.5" ry="2" fill="#EFF6FF" fillOpacity="0.45" />
    </svg>
  );
}

export function Icon3DCode({ className = 'h-7 w-7' }: Icon3DProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-plate`} x1="6" y1="8" x2="34" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
      </defs>
      {/* Extruded shadow plate */}
      <rect x="6" y="10" width="26" height="22" rx="4.5" fill="#0F172A" stroke="#3B82F6" strokeOpacity="0.35" strokeWidth="1" />
      {/* Front tilted prism plate */}
      <rect x="9" y="7" width="26" height="22" rx="4.5" fill={`url(#${uid}-plate)`} stroke="#93C5FD" strokeOpacity="0.7" strokeWidth="1" />
      <path d="M17.5 14L13.5 18L17.5 22" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26.5 14L30.5 18L26.5 22" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M23.5 12.5L20.5 23.5" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Icon3DChip({ className = 'h-7 w-7' }: Icon3DProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-die`} x1="10" y1="10" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
      </defs>
      {/* Connector pins */}
      <path d="M15 6V10M20 6V10M25 6V10M15 30V34M20 30V34M25 30V34M6 15H10M6 20H10M6 25H10M30 15H34M30 20H34M30 25H34" stroke="#60A5FA" strokeWidth="1.6" strokeLinecap="round" />
      {/* Outer substrate */}
      <rect x="10" y="10" width="20" height="20" rx="4" fill={`url(#${uid}-die)`} stroke="#93C5FD" strokeOpacity="0.75" strokeWidth="1" />
      {/* Raised inner silicon core */}
      <rect x="15" y="15" width="10" height="10" rx="2" fill="#EFF6FF" fillOpacity="0.88" />
      <rect x="17.5" y="17.5" width="5" height="5" rx="1" fill="#2563EB" />
    </svg>
  );
}

export function Icon3DLayers({ className = 'h-7 w-7' }: Icon3DProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-top`} x1="20" y1="7" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BFDBFE" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      {/* Bottom architectural slab */}
      <path d="M20 20L33 25.5L20 31L7 25.5L20 20Z" fill="#0F172A" stroke="#3B82F6" strokeOpacity="0.5" strokeWidth="1" />
      {/* Middle cobalt slab */}
      <path d="M20 14L33 19.5L20 25L7 19.5L20 14Z" fill="#1D4ED8" stroke="#60A5FA" strokeOpacity="0.7" strokeWidth="1" />
      {/* Top illuminated slab */}
      <path d="M20 8L33 13.5L20 19L7 13.5L20 8Z" fill={`url(#${uid}-top)`} stroke="#DBEAFE" strokeOpacity="0.85" strokeWidth="1" />
    </svg>
  );
}

export function Icon3DTools({ className = 'h-7 w-7' }: Icon3DProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-prism`} x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
      </defs>
      {/* Back bevel diamond */}
      <rect x="11" y="11" width="21" height="21" rx="5" fill="#0F172A" stroke="#3B82F6" strokeOpacity="0.45" strokeWidth="1" />
      {/* Front primary prism */}
      <rect x="8" y="8" width="21" height="21" rx="5" fill={`url(#${uid}-prism)`} stroke="#93C5FD" strokeOpacity="0.75" strokeWidth="1" />
      {/* Precision terminal chevron + bar */}
      <path d="M14 15.5L18.5 18.5L14 21.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 21.5H24.5" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function DiscordBrandIcon({ className = 'h-4 w-4' }: Icon3DProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}
