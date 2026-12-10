import { useState } from 'react';

interface Props {
  images: string[];
  title: string;
}

export default function ProductGallery({ images, title }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4">
        <img
          src={images[activeIndex]}
          alt={`${title} - vista ${activeIndex + 1}`}
          width={600}
          height={450}
          className="h-80 w-full object-contain sm:h-96"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((img, idx) => (
            <button
              key={img + idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`overflow-hidden rounded-xl border bg-white p-2 transition ${
                activeIndex === idx
                  ? 'border-amber-500 ring-2 ring-amber-400/40'
                  : 'border-slate-200 hover:border-slate-400'
              }`}
              aria-label={`Ver imagen ${idx + 1}`}
            >
              <img
                src={img}
                alt={`${title} miniatura ${idx + 1}`}
                width={150}
                height={112}
                className="h-16 w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
