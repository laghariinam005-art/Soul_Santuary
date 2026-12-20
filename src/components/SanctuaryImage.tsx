import { useState } from 'react';
import { BotanicalMark } from './BotanicalMark';

interface SanctuaryImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function SanctuaryImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTitle = 'Soul Sanctuary Pakistan',
}: SanctuaryImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#183D32] via-[#244C3C] to-[#85845E] text-[#F8F6F0] p-6 text-center">
        <BotanicalMark className="w-10 h-10 mb-3 opacity-80" />
        <span className="font-serif text-lg tracking-wide">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
