import { useState } from 'react';

interface ParkImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackType?: 'logo' | 'emblem' | 'map';
}

export function ParkImage({ src, alt, className = '', fallbackType = 'emblem' }: ParkImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (fallbackType === 'map') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`bg-park-green-soft relative overflow-hidden flex items-center justify-center ${className}`}
        >
          <svg viewBox="0 0 390 460" className="w-full h-full" aria-hidden="true">
            <rect width="390" height="460" fill="#EBF5E0" />
            <ellipse cx="195" cy="215" rx="78" ry="52" fill="#BCE0FA" />
            <path
              d="M90 120 Q195 75 295 130 Q335 230 275 325 Q195 360 110 315 Q60 220 90 120 Z"
              fill="none"
              stroke="#C9DFB5"
              strokeWidth="18"
            />
          </svg>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center rounded-full bg-light-primary-container text-light-primary ${className}`}
      >
        <span className="material-symbols-outlined" aria-hidden="true">
          park
        </span>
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
