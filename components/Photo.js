'use client';
import { useState } from 'react';

const alt = (s) => (/\.jpe?g$/i.test(s) ? s.replace(/\.jpe?g$/i, '.png') : s.replace(/\.png$/i, '.jpg'));

export default function Photo({ src, alt: altText, className = '' }) {
  const [current, setCurrent] = useState(src);
  const [tried, setTried] = useState(false);
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <img
      src={current}
      alt={altText}
      loading="lazy"
      onError={() => {
        if (!tried) {
          setTried(true);
          setCurrent(alt(src));
        } else setOk(false);
      }}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}
