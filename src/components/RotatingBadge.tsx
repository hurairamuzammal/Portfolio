import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';

type RotatingBadgeProps = {
  to?: string;
  text?: string;
  className?: string;
};

export function RotatingBadge({
  to = '/gallery',
  text = 'EXPLORE GALLERY · 14 PROJECTS · ',
  className = ''
}: RotatingBadgeProps) {
  return (
    <Link
      to={to}
      aria-label="Open 3D Project Gallery"
      className={`group relative inline-flex h-28 w-28 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/90 text-[var(--fg)] transition-transform duration-500 hover:scale-105 md:h-32 md:w-32 ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        className="animate-spin-slow h-full w-full p-1.5"
        aria-hidden="true"
      >
        <defs>
          <path
            id="badgeCircle"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="9.2"
          fontFamily="Space Grotesk, sans-serif"
          fontWeight="600"
          letterSpacing="2.1"
        >
          <textPath href="#badgeCircle">{text}</textPath>
        </text>
      </svg>

      <span className="absolute flex h-10 w-10 items-center justify-center rounded-full bg-[#65AFFF] text-[#1b1c1e] transition-transform duration-300 group-hover:scale-90">
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
