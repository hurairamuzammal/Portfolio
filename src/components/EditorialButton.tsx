import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

type EditorialButtonProps = {
  label: string;
  to?: string;
  href?: string;
  download?: boolean;
  external?: boolean;
  icon?: ReactNode;
  className?: string;
  onClick?: () => void;
};

export function EditorialButton({
  label,
  to,
  href,
  download,
  external,
  icon,
  className = '',
  onClick
}: EditorialButtonProps) {
  const iconEl = icon ?? <ArrowUpRight className="h-4 w-4" />;

  const content = (
    <>
      <span className="relative inline-block h-[1.3em] overflow-hidden leading-[1.3em]">
        <span className="block transition-transform duration-400 ease-[cubic-bezier(0.215,0.61,0.355,1)] group-hover:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-full block transition-transform duration-400 ease-[cubic-bezier(0.215,0.61,0.355,1)] group-hover:-translate-y-full"
        >
          {label}
        </span>
      </span>
      <span className="relative inline-flex h-[1.3em] w-4 items-center justify-center overflow-hidden">
        <span className="flex h-full items-center transition-transform duration-400 ease-[cubic-bezier(0.215,0.61,0.355,1)] group-hover:-translate-y-full">
          {iconEl}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-full flex h-full items-center justify-center transition-transform duration-400 ease-[cubic-bezier(0.215,0.61,0.355,1)] group-hover:-translate-y-full"
        >
          {iconEl}
        </span>
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`editorial-btn group ${className}`} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        className={`editorial-btn group ${className}`}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={`editorial-btn group cursor-pointer ${className}`}
      onClick={onClick}
    >
      {content}
    </button>
  );
}
