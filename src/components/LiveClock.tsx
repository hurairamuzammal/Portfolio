import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

type LiveClockProps = {
  className?: string;
};

export function LiveClock({ className = 'font-mono text-xs tracking-wider md:text-sm' }: LiveClockProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const formatted = now.toLocaleTimeString('en-GB', {
    timeZone: 'Asia/Karachi',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <span className={className}>
      {formatted} {PROFILE.timezoneLabel}
    </span>
  );
}
