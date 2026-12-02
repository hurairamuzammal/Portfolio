import type { ReactNode } from 'react';
import { SlideZoomReveal } from './ScrollStage';

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle?: ReactNode;
  eyebrowClassName?: string;
  borderClassName?: string;
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  eyebrowClassName = 'text-[var(--fg-muted)]',
  borderClassName = 'border-[var(--border)]',
  className = ''
}: SectionHeaderProps) {
  return (
    <SlideZoomReveal>
      <div
        className={`flex flex-col justify-between gap-6 border-b pb-8 md:flex-row md:items-end ${borderClassName} ${className}`}
      >
        <div>
          <span className={`font-mono text-xs uppercase tracking-[0.18em] ${eyebrowClassName}`}>
            {eyebrow}
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-[-0.04em] md:text-6xl">
            {title}
          </h2>
        </div>
        {subtitle && (
          <div className="max-w-md text-sm leading-relaxed text-[var(--fg-muted)] md:text-base">
            {subtitle}
          </div>
        )}
      </div>
    </SlideZoomReveal>
  );
}
