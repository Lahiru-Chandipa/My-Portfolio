import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export function OptimizedImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[16/10]',
  priority = false,
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-panel ${aspectClassName} ${className}`}
    >
      {!isLoaded && !hasError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-panel"
        />
      )}

      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-slate-500">
          <ImageOff className="h-6 w-6 opacity-70" aria-hidden="true" />
          <span className="text-xs font-medium">Preview unavailable</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
