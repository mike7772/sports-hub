import { useEffect, useState } from 'react';

import logoFallback from '../../assets/logo.svg';

type TeamBadgeProps = {
  src?: string;
  alt: string;
};

export function TeamBadge({ src, alt }: TeamBadgeProps) {
  const [currentSrc, setCurrentSrc] = useState(src || logoFallback);

  useEffect(() => {
    setCurrentSrc(src || logoFallback);
  }, [src]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      onError={() => setCurrentSrc(logoFallback)}
      className="h-[18px] w-[18px] rounded-full bg-slate-800 object-cover"
    />
  );
}
