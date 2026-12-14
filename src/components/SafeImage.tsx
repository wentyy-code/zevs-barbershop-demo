import { useState, type ImgHTMLAttributes } from "react";

type SafeImageProps = ImgHTMLAttributes<HTMLImageElement>;

export function SafeImage({ className = "", alt = "", onError, ...props }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`img-fallback ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          className="absolute inset-0 m-auto h-24 w-24 text-beige/25"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <circle cx="66" cy="58" r="20" />
          <circle cx="66" cy="142" r="20" />
          <path d="M80 72 168 152M80 128 168 48" />
          <circle cx="100" cy="100" r="9" />
        </svg>
      </div>
    );
  }

  return (
    <img
      {...props}
      alt={alt}
      className={className}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
    />
  );
}
