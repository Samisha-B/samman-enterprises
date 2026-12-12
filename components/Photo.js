'use client';
import { useState } from 'react';

export default function Photo({ src, alt, className = '' }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return <img src={src} alt={alt} loading="lazy" onError={() => setOk(false)} className={`absolute inset-0 h-full w-full object-cover ${className}`} />;
}
