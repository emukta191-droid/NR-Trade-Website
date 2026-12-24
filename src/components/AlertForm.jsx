'use client';
import { useState } from 'react';
import { whatsappLink } from '@/lib/site';

export function AlertForm() {
  const [model, setModel] = useState('');
  return (
    <form className="mt-4 flex" onSubmit={(e) => { e.preventDefault(); window.open(whatsappLink(`Hello NR Trade Corporation, please tell me when you have a ${model.trim()}.`), '_blank', 'noopener'); }}>
      <label htmlFor="alert-model" className="sr-only">Car model</label>
      <input id="alert-model" required pattern=".*\S.*" value={model} onChange={(e) => setModel(e.target.value)} placeholder="Toyota Axio" className="field min-w-0 rounded-r-none" />
      <button className="btn-red shrink-0 rounded-l-none px-5">Ask us</button>
    </form>
  );
}
