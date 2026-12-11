'use client';
import Image from 'next/image';
import { useState } from 'react';
import { Footprints } from 'lucide-react';

export default function Gallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  if (!images.length) return <div className="grid aspect-square place-items-center bg-beige/60 text-bronze"><Footprints size={64} /></div>;
  return (
    <div>
      <div className="relative aspect-square overflow-hidden bg-beige/50">
        <Image src={images[i]} alt={name} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((src, n) => (
            <button key={src} onClick={() => setI(n)} aria-label={`Photo ${n + 1}`} className={`relative h-20 w-20 shrink-0 overflow-hidden border-2 ${n === i ? 'border-bronze' : 'border-transparent'}`}>
              <Image src={src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
