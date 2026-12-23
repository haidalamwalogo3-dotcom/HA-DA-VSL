import { useState } from 'react';
import { Film } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SafeImage({ src, alt, className = '' }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#061A5E] via-[#07247A] to-[#0B43CC] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Film className="w-8 h-8 mb-3 opacity-80" strokeWidth={1.5} />
        <span className="text-xs font-medium opacity-90 max-w-[200px] leading-snug">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
