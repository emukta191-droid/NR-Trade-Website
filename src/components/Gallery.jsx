'use client';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Photo } from './Photo';

export function Gallery({ photos, name }) {
  const [i, setI] = useState(0);
  const strip = useRef(null);
  const start = useRef(null);
  const go = (n) => setI((n + photos.length) % photos.length);
  useEffect(() => {
    const el = strip.current; const t = el?.children[i];
    if (t) el.scrollTo({ left: t.offsetLeft - el.clientWidth / 2 + t.clientWidth / 2, behavior: 'smooth' });
  }, [i]);
  const many = photos.length > 1;
  return (
    <div role="group" aria-label={`Photos of ${name}`} onKeyDown={(e) => { if (!many) return; if (e.key === 'ArrowLeft') go(i - 1); if (e.key === 'ArrowRight') go(i + 1); }}>
      <div className="relative aspect-[4/3] touch-pan-y overflow-hidden bg-coal" onPointerDown={(e) => { start.current = e.clientX; }}
        onPointerUp={(e) => { const d = e.clientX - (start.current ?? e.clientX); if (many && Math.abs(d) > 45) go(i + (d < 0 ? 1 : -1)); }}>
        <AnimatePresence initial={false}>
          <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
            <Photo src={photos[i]} alt={`${name}, photo ${i + 1} of ${photos.length}`} eager className="pointer-events-none size-full object-contain" sizes="(min-width:1024px) 60vw, 100vw" />
          </motion.div>
        </AnimatePresence>
        {many && <>
          <button type="button" aria-label="Previous photo" onClick={() => go(i - 1)} className="absolute top-1/2 left-3 grid size-12 -translate-y-1/2 place-items-center bg-black/70 hover:bg-red"><ChevronLeft /></button>
          <button type="button" aria-label="Next photo" onClick={() => go(i + 1)} className="absolute top-1/2 right-3 grid size-12 -translate-y-1/2 place-items-center bg-black/70 hover:bg-red"><ChevronRight /></button>
          <span className="absolute right-3 bottom-3 bg-black/70 px-3 py-1 text-sm">{i + 1} / {photos.length}</span>
        </>}
      </div>
      {many && <div ref={strip} className="relative mt-3 flex gap-2 overflow-x-auto p-1">
        {photos.map((p, n) => <button key={p} type="button" aria-label={`Show photo ${n + 1}`} aria-current={n === i} onClick={() => setI(n)} className={`aspect-[4/3] w-24 shrink-0 overflow-hidden border-2 ${n === i ? 'border-red' : 'border-transparent opacity-60 hover:opacity-100'}`}><img src={`${p}-sm.webp`} alt="" loading="lazy" className="size-full object-cover" /></button>)}
      </div>}
    </div>
  );
}
