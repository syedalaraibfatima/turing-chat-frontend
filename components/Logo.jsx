'use client';

import Image from 'next/image';

export default function Logo({ size = 40 }) {
  return (
    <Image
      src="/logo.png"
      alt="TuringTech Test"
      width={size}
      height={size}
      priority
      className="object-contain"
      style={{ width: size, height: size }}
    />
  );
}
