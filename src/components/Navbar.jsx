'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { nav, site, tel } from '@/lib/site';
import { ease } from './MotionPrimitives';

export function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drop, setDrop] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const dropRef = useRef(null);
  const drawerRef = useRef(null);
  const menuButton = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { setDrop(false); setDrawer(false); }
      if (e.key === 'Tab' && drawerRef.current) {
        const els = [...drawerRef.current.querySelectorAll('a,button')];
        if (e.shiftKey && document.activeElement === els[0]) { e.preventDefault(); els.at(-1).focus(); }
        else if (!e.shiftKey && document.activeElement === els.at(-1)) { e.preventDefault(); els[0].focus(); }
      }
    };
    const onDown = (e) => { if (!dropRef.current?.contains(e.target)) setDrop(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, []);

  useEffect(() => {
    if (!drawer) return undefined;
    const button = menuButton.current;
    document.body.style.overflow = 'hidden';
    drawerRef.current?.querySelector('button')?.focus();
    return () => { document.body.style.overflow = ''; button?.focus(); };
  }, [drawer]);

  const active = (href) => (href === '/' ? path === '/' : path.startsWith(href.replace(/\/$/, '')));
  const linkClass = (href) => `relative py-2 text-[15px] font-medium transition-colors hover:text-white ${active(href) ? 'text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-red' : 'text-silver'}`;

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ${scrolled ? 'border-line bg-black/80 backdrop-blur-xl' : 'border-transparent bg-black/20 backdrop-blur-sm'}`}>
        <div className={`shell flex items-center justify-between gap-6 transition-[height] duration-500 ${scrolled ? 'h-16' : 'h-20'}`}>
          <Link href="/" aria-label={`${site.name}, home`}>
            <img src="/images/brand/logo.png" alt={site.name} width="1057" height="395" className={`w-auto transition-[height] duration-500 ${scrolled ? 'h-10' : 'h-12'}`} />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => item.children ? (
              <div key={item.href} ref={dropRef} className="relative flex items-center gap-1"
                onPointerEnter={(e) => e.pointerType === 'mouse' && setDrop(true)} onPointerLeave={(e) => e.pointerType === 'mouse' && setDrop(false)}>
                <Link href={item.href} className={linkClass(item.href)}>{item.label}</Link>
                <button type="button" aria-label="Show services" aria-expanded={drop} onClick={(e) => setDrop(e.detail === 0 ? !drop : true)} className="p-1 text-silver hover:text-white">
                  <ChevronDown size={16} className={`transition-transform ${drop ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {drop && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.25, ease }} className="absolute top-full -left-5 w-80 pt-4">
                      <div className="border-t-2 border-red bg-white py-2 text-black shadow-2xl">
                        {item.children.map((c) => (
                          <Link key={c.href} href={c.href} onClick={() => setDrop(false)} className="block px-5 py-3 hover:bg-paper">
                            <span className="block font-semibold">{c.label}</span>
                            <span className="text-sm text-neutral-600">{c.text}</span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : <Link key={item.href} href={item.href} className={linkClass(item.href)}>{item.label}</Link>)}
          </nav>
          <Link href="/contact/#message" className="btn-red hidden min-h-11 px-5 py-2 lg:inline-flex">Book a visit</Link>
          <button ref={menuButton} type="button" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)} className="grid size-12 place-items-center lg:hidden"><Menu size={26} /></button>
        </div>
      </header>
      <AnimatePresence>
        {drawer && (
          <motion.div className="fixed inset-0 z-[60] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <div className="absolute inset-0 bg-black/70" onClick={() => setDrawer(false)} />
            <motion.div ref={drawerRef} role="dialog" aria-modal="true" aria-label="Menu" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.45, ease }}
              className="absolute inset-y-0 right-0 flex w-[min(88vw,380px)] flex-col overflow-y-auto bg-coal p-5">
              <button type="button" aria-label="Close menu" onClick={() => setDrawer(false)} className="mb-2 grid size-12 place-items-center self-end"><X size={26} /></button>
              <nav aria-label="Mobile">
                {nav.map((item) => (
                  <div key={item.href} className="border-b border-line">
                    <Link href={item.href} onClick={() => setDrawer(false)} className={`wide block py-3.5 text-xl font-semibold ${active(item.href) ? 'text-white' : 'text-silver'}`}>{item.label}</Link>
                    {item.children && <div className="pb-3">{item.children.map((c) => <Link key={c.href} href={c.href} onClick={() => setDrawer(false)} className="block py-2.5 pl-4 text-silver">{c.label}</Link>)}</div>}
                  </div>
                ))}
              </nav>
              <div className="mt-auto grid gap-3 pt-8">
                <Link href="/contact/#message" onClick={() => setDrawer(false)} className="btn-red">Book a visit</Link>
                <a href={tel(site.phones[0])} className="btn-line">Call {site.phones[0]}</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
