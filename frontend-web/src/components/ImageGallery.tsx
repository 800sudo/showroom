'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ImageGallery({ images, alt }: { images: { id: number; image_path: string }[]; alt: string }) {
  const [selected, setSelected] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  if (!images || images.length === 0) {
    return (
      <div className="rounded-2xl bg-gray-200 aspect-[4/3] flex items-center justify-center text-gray-400">No Image</div>
    );
  }

  const imgUrl = (path: string) => {
    if (path.startsWith('http')) return path;
    const base = process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') || 'http://localhost:8000';
    return `${base}/storage/${path}`;
  };

  return (
    <>
      <div>
        {/* Main Image - clickable */}
        <div className="rounded-2xl overflow-hidden bg-gray-200 aspect-[4/3] cursor-pointer" onClick={() => setLightbox(true)}>
          <img src={imgUrl(images[selected].image_path)} alt={alt}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="grid grid-cols-5 gap-2 mt-3">
            {images.map((img, i) => (
              <div key={img.id}
                onClick={() => setSelected(i)}
                className={`rounded-xl overflow-hidden aspect-square cursor-pointer border-2 transition ${i === selected ? 'border-primary ring-2 ring-primary/30' : 'border-transparent hover:border-gray-300'}`}>
                <img src={imgUrl(img.image_path)} alt=""
                  className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center" onClick={() => setLightbox(false)}>
          {/* Close */}
          <button className="absolute top-4 right-4 text-white/80 hover:text-white z-10" onClick={() => setLightbox(false)}>
            <X size={32} />
          </button>

          {/* Prev */}
          {images.length > 1 && (
            <button className="absolute left-4 text-white/80 hover:text-white z-10"
              onClick={(e) => { e.stopPropagation(); setSelected((selected - 1 + images.length) % images.length); }}>
              <ChevronLeft size={40} />
            </button>
          )}

          {/* Image */}
          <img src={imgUrl(images[selected].image_path)} alt={alt}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()} />

          {/* Next */}
          {images.length > 1 && (
            <button className="absolute right-4 text-white/80 hover:text-white z-10"
              onClick={(e) => { e.stopPropagation(); setSelected((selected + 1) % images.length); }}>
              <ChevronRight size={40} />
            </button>
          )}

          {/* Counter */}
          <div className="absolute bottom-4 text-white/70 text-sm">
            {selected + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
