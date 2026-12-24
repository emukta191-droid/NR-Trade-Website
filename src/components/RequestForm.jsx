'use client';
import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '@/lib/site';

export function RequestForm({
  heading,
  button = 'Send on WhatsApp',
  intro = 'Hello NR Trade Corporation,',
  fields = [],
  dark = true,
}) {
  const [values, setValues] = useState({});
  const set = (name) => (e) => setValues((old) => ({ ...old, [name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const lines = [intro];
    fields.forEach((f) => {
      const v = (values[f.name] || '').trim();
      if (v) lines.push(`${f.label}: ${v}`);
    });
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  const cardClass = dark
    ? 'rounded-3xl border border-white/10 bg-[#121210] p-6 sm:p-8 lg:p-10 text-white'
    : 'rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 text-black';

  const labelClass = dark
    ? 'mb-2 block text-sm font-medium text-neutral-300'
    : 'mb-2 block text-sm font-semibold text-neutral-800';

  const inputClass = dark
    ? 'w-full rounded-xl border border-white/15 bg-[#1c1b18] px-4 py-3.5 text-base text-white placeholder:text-neutral-500 transition-colors focus:border-red focus:outline-none'
    : 'w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-base text-black placeholder:text-neutral-400 transition-colors focus:border-red focus:outline-none';

  return (
    <form onSubmit={onSubmit} className={cardClass}>
      {heading && (
        <h2 className={`wide mb-6 text-2xl font-bold ${dark ? 'text-white' : 'text-black'}`}>
          {heading}
        </h2>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.full ? 'sm:col-span-2' : ''}>
            <label htmlFor={`rf-${f.name}`} className={labelClass}>
              {f.label}
              {!f.required && (
                <span className={dark ? 'ml-1.5 font-normal text-neutral-500' : 'ml-1.5 font-normal text-neutral-500'}>
                  (optional)
                </span>
              )}
            </label>

            {f.type === 'select' ? (
              <select
                id={`rf-${f.name}`}
                required={f.required}
                value={values[f.name] || ''}
                onChange={set(f.name)}
                className={inputClass}
              >
                <option value="" className={dark ? 'bg-[#121210] text-neutral-400' : ''}>
                  Choose one
                </option>
                {(f.options || []).map((opt) => (
                  <option key={opt} value={opt} className={dark ? 'bg-[#121210] text-white' : ''}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : f.type === 'textarea' ? (
              <textarea
                id={`rf-${f.name}`}
                rows={4}
                required={f.required}
                value={values[f.name] || ''}
                onChange={set(f.name)}
                placeholder={f.placeholder || ''}
                className={`${inputClass} resize-y`}
              />
            ) : (
              <input
                id={`rf-${f.name}`}
                type={f.type === 'year' ? 'number' : f.type || 'text'}
                required={f.required}
                value={values[f.name] || ''}
                onChange={set(f.name)}
                placeholder={f.placeholder || ''}
                className={inputClass}
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-7">
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-red px-7 py-3 text-base font-semibold text-white transition-colors duration-300 hover:bg-red-deep"
        >
          <MessageCircle size={18} aria-hidden="true" />
          {button}
        </button>
        <p className={`mt-3 text-sm ${dark ? 'text-neutral-400' : 'text-neutral-600'}`}>
          Opens WhatsApp with your details already written.
        </p>
      </div>
    </form>
  );
}
