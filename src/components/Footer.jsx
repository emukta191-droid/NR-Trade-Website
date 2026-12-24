import Link from 'next/link';
import { nav, site, tel, whatsappLink } from '@/lib/site';
import { AlertForm } from './AlertForm';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black">
      <div className="flag" aria-hidden="true" />
      {/* Line drawing of a van, original artwork */}
      <svg viewBox="0 0 900 360" fill="none" stroke="#26262a" strokeWidth="2.5" aria-hidden="true" className="pointer-events-none absolute -right-10 bottom-0 w-[min(1000px,120vw)]">
        <path d="M40 270V130q4-60 60-72 180-26 350-8 60 8 110 58l70 66 150 34q60 16 62 62v24H766M620 294H296M160 294H60q-20 0-20-24" />
        <path d="M92 160l10-62q40-14 118-18v80zM238 80h150v80H238zM406 82q60 4 96 40l40 38H406zM228 80v196M398 80v200M600 180v96M250 190h28M420 190h28M40 210h560M690 208l90 24" />
        <circle cx="228" cy="290" r="62" /><circle cx="228" cy="290" r="38" /><circle cx="692" cy="290" r="62" /><circle cx="692" cy="290" r="38" />
      </svg>
      <div className="shell relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_1fr_1.2fr]">
        <div>
          <img src="/images/brand/logo.png" alt={site.name} width="1057" height="395" loading="lazy" className="h-16 w-auto" />
          <p className="mt-5 max-w-xs text-silver">{site.slogan}.</p>
          <p className="mt-4 text-sm text-silver">Dhaka South City Corporation trade licence<br />{site.license}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-semibold">Pages</h2>
          <ul className="mt-3">{nav.map((n) => <li key={n.href}><Link href={n.href} className="inline-block py-1.5 text-silver hover:text-white">{n.label}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="font-semibold">Showroom</h2>
          <address className="mt-4 text-silver not-italic">{site.address.map((l) => <span key={l} className="block">{l}</span>)}</address>
          <p className="mt-3 text-silver">{site.hours}</p>
          <div className="mt-3">{site.phones.map((p) => <a key={p} href={tel(p)} className="block w-fit py-1 text-silver hover:text-white">{p}</a>)}</div>
          <a href={`mailto:${site.email}`} className="inline-block py-1 break-all text-silver hover:text-white">{site.email}</a>
        </div>
        <div>
          <h2 className="font-semibold">Waiting for a certain car?</h2>
          <p className="mt-4 text-silver">Type the model and ask us on WhatsApp to tell you when one arrives.</p>
          <AlertForm />
          <div className="mt-6 flex flex-wrap gap-x-6">
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="py-2 underline underline-offset-4 hover:text-silver">Facebook</a>
            <a href={whatsappLink('Hello NR Trade Corporation.')} target="_blank" rel="noopener noreferrer" className="py-2 underline underline-offset-4 hover:text-silver">WhatsApp</a>
            <a href={site.map} target="_blank" rel="noopener noreferrer" className="py-2 underline underline-offset-4 hover:text-silver">Google Maps</a>
          </div>
        </div>
      </div>
      <p className="shell relative border-t border-line py-6 pr-24 text-sm text-silver">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
