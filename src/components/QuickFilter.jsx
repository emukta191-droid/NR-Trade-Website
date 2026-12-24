'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { unique } from '@/data/cars';
import { Select } from './Select';

export function QuickFilter() {
  const router = useRouter();
  const [f, setF] = useState({ brand: '', body: '', condition: '' });
  const set = (k) => (v) => setF({ ...f, [k]: v });
  const submit = (e) => {
    e.preventDefault();
    const q = new URLSearchParams(Object.entries(f).filter(([, v]) => v)).toString();
    router.push(`/cars/${q ? `?${q}` : ''}`);
  };
  return (
    <form onSubmit={submit} className="relative z-10 -mt-14 grid gap-4 bg-white p-5 text-black shadow-2xl shadow-black/30 sm:grid-cols-2 sm:p-6 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
      <Select label="Brand" value={f.brand} onChange={set('brand')} options={unique('brand')} all="Any brand" />
      <Select label="Body type" value={f.body} onChange={set('body')} options={unique('body')} all="Any type" />
      <Select label="Condition" value={f.condition} onChange={set('condition')} options={['New', 'Reconditioned', 'Used']} all="Any condition" />
      <button className="btn-red"><Search size={18} />Find a car</button>
    </form>
  );
}
