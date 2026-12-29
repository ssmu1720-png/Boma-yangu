import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  fallbackTitle = 'Architectural photography',
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#e8f1eb] to-[#f1f3f0] text-[#14532d]/70 p-8 text-center ${containerClassName}`}
      >
        <Building2 className="h-9 w-9 stroke-[1.5] mb-3" />
        <p className="font-display text-base text-[#111815]">{fallbackTitle}</p>
        <p className="text-xs text-[#4b5550] mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#f1f3f0] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
