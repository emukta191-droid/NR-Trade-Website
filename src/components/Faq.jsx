'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { faqs } from '@/data/services';
import { ease } from './MotionPrimitives';

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="border-t border-line">
      {faqs.map((f, i) => (
        <div key={f.q} className="border-b border-line">
          <h3><button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold">{f.q}<Plus className={`shrink-0 transition-transform duration-300 ${open === i ? 'rotate-45 text-red' : ''}`} /></button></h3>
          <div id={`faq-${i}`}><AnimatePresence initial={false}>{open === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }} className="overflow-hidden"><p className="max-w-prose pb-6 text-silver">{f.a}</p></motion.div>}</AnimatePresence></div>
        </div>
      ))}
    </div>
  );
}
