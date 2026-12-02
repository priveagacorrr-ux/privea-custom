import { useEffect, useState } from 'react';
import { Package } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  priority?: boolean;
  fit?: 'cover' | 'contain';
}

export function ProductImage({
  src,
  alt,
  title,
  className = '',
  priority = false,
  fit = 'cover',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setHasError(false);
    setIsLoaded(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center w-full h-full bg-gradient-to-br from-slate-100 via-slate-50 to-[#428d88]/10 text-slate-600 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Package className="w-8 h-8 text-[#428d88] mb-2" strokeWidth={1.5} />
        <span className="font-display text-sm font-semibold text-[#121212]">{title}</span>
        <span className="text-xs text-slate-500 mt-1">percetakan-merchandise</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-slate-100 overflow-hidden">
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/60"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full ${
          fit === 'contain' ? 'object-contain' : 'object-cover'
        } object-center transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
