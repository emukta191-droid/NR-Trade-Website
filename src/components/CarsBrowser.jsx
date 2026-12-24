'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { cars, statusLabel, unique } from '@/data/cars';
import { CarCard } from './CarCard';
import { Select } from './Select';
import { ease } from './MotionPrimitives';

const empty = { search: '', brand: '', body: '', condition: '', status: '', sort: 'stock' };
const rank = { available: 0, preorder: 1, sold: 2 };
const sorts = {
  stock: (a, b) => rank[a.status] - rank[b.status],
  name: (a, b) => a.name.localeCompare(b.name),
  year: (a, b) => (b.year || 0) - (a.year || 0),
};

export function CarsBrowser() {
  const params = useSearchParams();
  const [f, setF] = useState(() => ({ ...empty, brand: params.get('brand') || '', body: params.get('body') || '', condition: params.get('condition') || '', status: params.get('status') || '' }));
  const set = (k) => (v) => setF((old) => ({ ...old, [k]: v }));
  const list = useMemo(() => {
    const words = f.search.toLowerCase().split(/\s+/).filter(Boolean);
    return cars
      .filter((c) => ['brand', 'body', 'condition', 'status'].every((k) => !f[k] || c[k] === f[k]))
      .filter((c) => words.every((w) => `${c.name} ${c.body} ${c.fuel || ''} ${c.year || ''} ${c.summary}`.toLowerCase().includes(w)))
      .sort(sorts[f.sort]);
  }, [f]);
  const filtered = Object.keys(empty).some((k) => k !== 'sort' && f[k]);

  return (
    <>
      <div className="grid grid-cols-2 gap-4 bg-white p-5 text-black sm:p-6 lg:grid-cols-6">
        <div className="col-span-2 lg:col-span-1">
          <label htmlFor="car-search" className="mb-1.5 block text-sm font-semibold">Search</label>
          <input id="car-search" type="search" value={f.search} onChange={(e) => set('search')(e.target.value)} placeholder="Noah, hybrid" className="field" />
        </div>
        <Select label="Brand" value={f.brand} onChange={set('brand')} options={unique('brand')} all="Any brand" />
        <Select label="Body type" value={f.body} onChange={set('body')} options={unique('body')} all="Any type" />
        <Select label="Condition" value={f.condition} onChange={set('condition')} options={['New', 'Reconditioned', 'Used']} all="Any condition" />
        <Select label="Availability" value={f.status} onChange={set('status')} options={unique('status').map((s) => [s, statusLabel[s]])} all="All cars" />
        <Select label="Sort by" value={f.sort} onChange={set('sort')} options={[['stock', 'In stock first'], ['year', 'Newest model'], ['name', 'Name']]} />
      </div>
      <div className="flex min-h-16 items-center justify-between gap-4 text-black">
        <p aria-live="polite" className="font-medium">{list.length} {list.length === 1 ? 'car' : 'cars'}</p>
        {filtered && <button type="button" onClick={() => setF({ ...empty, sort: f.sort })} className="min-h-11 font-semibold underline underline-offset-4">Clear filters</button>}
      </div>
      {list.length ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((car) => (
              <motion.li key={car.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}><CarCard car={car} /></motion.li>
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <div className="bg-white p-8 text-black sm:p-12">
          <h2 className="wide text-2xl font-bold">No car matches these filters</h2>
          <p className="mt-2 max-w-prose text-neutral-700">Tell us what you are looking for and we will try to source it for you.</p>
          <Link href="/services/#pre-order" className="btn-red mt-6">Pre-order a car</Link>
        </div>
      )}
    </>
  );
}
