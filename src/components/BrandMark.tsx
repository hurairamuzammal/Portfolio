type BrandMarkProps = {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  wordmark?: string;
  className?: string;
};

const SIZE_MAP = {
  sm: 'h-5 w-8',
  md: 'h-6 w-10',
  lg: 'h-12 w-20 md:h-14 md:w-24'
} as const;

export function BrandMark({
  size = 'sm',
  showWordmark = false,
  wordmark = 'M. ABU HURAIRA',
  className = ''
}: BrandMarkProps) {
  return (
    <span className={`group/brand inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="12 16 186 88"
        className={`${SIZE_MAP[size]} shrink-0 overflow-visible`}
        fill="none"
        aria-hidden="true"
      >
        <line
          x1="103"
          y1="29"
          x2="103"
          y2="94"
          stroke="currentColor"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        <path
          d="M 22 94 L 22 44 C 22 22, 36 20, 44 35 L 56 61 C 62 74, 70 74, 77 61 L 91 35"
          stroke="currentColor"
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 90 36 C 98 20, 110 21, 117 36 L 142 94"
          stroke="#7CC4FA"
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="107"
          y1="62"
          x2="188"
          y2="62"
          stroke="currentColor"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        <line
          x1="188"
          y1="26"
          x2="188"
          y2="94"
          stroke="currentColor"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        <circle
          cx="156"
          cy="31"
          r="6"
          fill="#7CC4FA"
          className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/brand:-translate-y-1.5"
        />
      </svg>
      {showWordmark && (
        <span className="font-display text-xs font-bold uppercase tracking-[0.14em]">
          {wordmark}
        </span>
      )}
    </span>
  );
}
