"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Calendar } from 'lucide-react';

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative h-[400px] lg:h-[500px] bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 flex items-center justify-center">
        <div className="absolute top-6 left-6 z-10 bg-orange-500 text-white px-4 py-2 rounded-full font-bold shadow-lg flex items-center gap-2">
          <Calendar size={18} />
          Arriving Soon
        </div>
        <div className="relative h-full w-full">
            <Image
            src={selectedImage}
            alt={name}
            fill
            className="object-contain p-8"
            priority
            />
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-4">
          {images.map((image, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImage(image)}
              className={`relative h-24 rounded-lg overflow-hidden border-2 transition-all ${
                selectedImage === image 
                  ? 'border-orange-500 ring-2 ring-orange-200' 
                  : 'border-slate-200 hover:border-orange-300'
              }`}
            >
              <Image
                src={image}
                alt={`${name} view ${idx + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

