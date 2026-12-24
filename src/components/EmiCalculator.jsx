'use client';
import { useId, useState } from 'react';
import { whatsappLink } from '@/lib/site';

const taka = (n) => `৳${Math.round(n).toLocaleString('en-IN')}`;

export function monthlyPayment(loan, yearlyRate, months) {
  const r = yearlyRate / 1200;
  return r === 0 ? loan / months : (loan * r * (1 + r) ** months) / ((1 + r) ** months - 1);
}

function Slider({ label, value, set, min, max, step, show }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4"><label htmlFor={id} className="font-semibold">{label}</label><output htmlFor={id} className="wide text-lg font-bold">{show(value)}</output></div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={show(value)} onChange={(e) => set(+e.target.value)} className="mt-2 h-8 w-full accent-red" />
    </div>
  );
}

export function EmiCalculator() {
  const [price, setPrice] = useState(3000000);
  const [down, setDown] = useState(50);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(4);
  const loan = price * (1 - down / 100);
  const emi = monthlyPayment(loan, rate, years * 12);
  const total = emi * years * 12;
  return (
    <div className="grid bg-white text-black lg:grid-cols-[1.3fr_1fr]">
      <div className="grid gap-6 p-6 sm:p-8">
        <Slider label="Car price" value={price} set={setPrice} min={500000} max={10000000} step={50000} show={taka} />
        <Slider label="Down payment" value={down} set={setDown} min={10} max={90} step={5} show={(v) => `${v}% (${taka((price * v) / 100)})`} />
        <Slider label="Yearly interest" value={rate} set={setRate} min={0} max={20} step={0.25} show={(v) => `${v}%`} />
        <Slider label="Loan period" value={years} set={setYears} min={1} max={6} step={1} show={(v) => `${v} ${v === 1 ? 'year' : 'years'}`} />
      </div>
      <div className="flex flex-col bg-red p-6 text-white sm:p-8">
        <p className="font-semibold">Monthly instalment</p>
        <p aria-live="polite" className="wide mt-1 text-4xl font-bold sm:text-5xl">{taka(emi)}</p>
        <dl className="mt-8 divide-y divide-white/30">
          {[['Loan amount', loan], ['Total interest', total - loan], ['Total repaid', total]].map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-3"><dt>{k}</dt><dd className="font-semibold">{taka(v)}</dd></div>)}
        </dl>
        <a href={whatsappLink(`Hello NR Trade Corporation, I want to ask about a bank loan.\nCar price: ${taka(price)}\nDown payment: ${down}%\nPeriod: ${years} years`)} target="_blank" rel="noopener noreferrer" className="btn-white mt-8">Ask about a loan</a>
      </div>
      <p className="p-6 pt-4 text-sm text-neutral-700 sm:px-8 lg:col-span-2">An estimate with example figures. The bank sets the real rate, down payment, fees and approval.</p>
    </div>
  );
}
