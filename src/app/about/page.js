import Link from 'next/link';
import { PageHead } from '@/components/PageHead';
import { Photo } from '@/components/Photo';
import { site } from '@/lib/site';

export const metadata = { title: 'About', description: 'Who runs NR Trade Corporation, and how we help you check a car before you buy.' };

const team = [
  { name: 'Md. Rasedul Alam', role: 'Managing Director', photo: '/images/team/rasedul.webp' },
  {
    name: 'Ahmed Mejbah Shamol',
    role: 'Automotive Presenter & Customer Relations Executive\nDepartment: Sales & Digital',
    photo: '/images/team/shamol.webp',
  },
];
const checks = [
  ['Body and paint', 'Look at every panel in daylight, inside and out.'],
  ['Engine and hybrid system', 'Start the car, listen, and check the dashboard for warnings.'],
  ['Cabin and equipment', 'Try the doors, air conditioning, screens and switches.'],
  ['Papers', 'Go through the registration, or the auction sheet for a reconditioned car.'],
];

export default function AboutPage() {
  return (
    <>
      <PageHead title="A car showroom in Demra, run by people you can meet">We buy, sell and exchange cars, and we want you to see the car and its papers before you decide.</PageHead>
      <section className="bg-paper py-20 text-black sm:py-28"><div className="shell grid gap-12 lg:grid-cols-2 lg:items-center">
        <div><h2 className="title">Our story</h2><div className="mt-6 max-w-prose space-y-4 text-lg text-neutral-700">
          <p>NR Trade Corporation started trading in September {site.since}. We are a licensed business dealing in the purchase, sale and supply of used cars.</p>
          <p>Our aim is simple: help families and businesses in Bangladesh buy a car they can feel sure about. Some choose one from the showroom. Others ask us to find a model for them, or bring in an old car to exchange.</p></div>
          <dl className="mt-8 border-t border-neutral-400">{[['Trading since', `September ${site.since}`], ['Trade licence', site.license], ['Issued by', 'Dhaka South City Corporation']].map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-x-6 border-b border-neutral-400 py-3.5"><dt className="text-neutral-700">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div>
        <Photo src="/images/cars/noah-7" alt="Toyota Noah in front of the NR Trade Corporation showroom" className="aspect-square w-full object-cover" />
      </div></section>
      <section className="py-20 sm:py-28"><div className="shell">
        <h2 className="title">The people behind it</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr_1fr]">
          <figure className="relative"><img src="/images/team/chairman.webp" alt="" loading="lazy" className="aspect-square w-full object-cover lg:aspect-[5/4] lg:h-full" /><figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black to-transparent p-6 pt-20"><span className="wide block text-2xl font-bold">Md. Myenuddin Miah (Ovi)</span>Chairman</figcaption></figure>
          {team.map((p) => <figure key={p.name}>{p.photo ? <img src={p.photo} alt="" loading="lazy" className="aspect-square w-full object-cover" /> : <div aria-hidden="true" className="wide silver-text grid aspect-square place-items-center border border-line text-7xl font-bold">{p.initials}</div>}<figcaption className="mt-4"><span className="wide block text-lg font-bold">{p.name}</span><span className="text-silver">{p.role}</span></figcaption></figure>)}
        </div></div></section>
      <section className="bg-paper py-20 text-black sm:py-28"><div className="shell">
        <h2 className="title max-w-3xl">What to check with us before you pay</h2>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{checks.map(([h, p]) => <li key={h} className="border-t-2 border-black pt-4"><h3 className="wide text-lg font-bold">{h}</h3><p className="mt-2 text-neutral-700">{p}</p></li>)}</ul>
        <Link href="/contact/#message" className="btn-red mt-12">Book a visit</Link></div></section>
    </>
  );
}
