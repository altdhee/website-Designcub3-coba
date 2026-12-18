import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-light-surface-container-low via-light-secondary-container/40 to-light-surface-container p-6 text-center ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-light-primary text-light-on-primary">
          <Layers className="h-6 w-6" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <span className="font-headline text-sm font-semibold text-light-primary">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
