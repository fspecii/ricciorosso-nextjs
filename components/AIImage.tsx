'use client';

import React from 'react';
import Image from 'next/image';
import { getAssetPath } from '@/lib/assets';

interface AIImageProps {
  imageKey: string;
  prompt: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
}

export const AIImage: React.FC<AIImageProps> = ({
  imageKey,
  alt,
  className = "",
  aspectRatio = "aspect-video"
}) => {
  const imagePath = getAssetPath(imageKey);

  return (
    <div className={`relative w-full ${aspectRatio}`} style={aspectRatio === 'h-full' ? { height: '100%' } : undefined}>
      <Image
        src={imagePath}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        priority={imageKey === 'home-hero-v3-real'}
        unoptimized
      />
    </div>
  );
};
