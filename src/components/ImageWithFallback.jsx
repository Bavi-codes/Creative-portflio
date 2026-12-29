import React, { useState } from 'react';

export default function ImageWithFallback({ src, alt, className = '', fallbackText = '' }) {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div className={`bg-[#3A3A3A] text-[#F7F3EF]/70 flex items-center justify-center p-6 text-center text-xs uppercase tracking-widest ${className}`}>
        <span>{fallbackText || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  );
}
