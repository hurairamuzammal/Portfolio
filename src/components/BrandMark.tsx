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
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 40 24"
        className={`${SIZE_MAP[size]} shrink-0`}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 20V4L10 14L18 4V20M22 20L28 4L34 20M24 14H32"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <circle cx="37" cy="5" r="2.2" fill="#65AFFF" />
      </svg>
      {showWordmark && (
        <span className="font-display text-xs font-bold uppercase tracking-[0.14em]">
          {wordmark}
        </span>
      )}
    </span>
  );
}
