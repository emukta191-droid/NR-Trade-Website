import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, Phone } from 'lucide-react';
import { Gallery } from '@/components/Gallery';
import { CarCard } from '@/components/CarCard';
import { cars, getCar, statusLabel } from '@/data/cars';
import { askPrice, site, tel, whatsappLink } from '@/lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => cars.map(({ id }) => ({ id }));
export async function generateMetadata({ params }) {
  const car = getCar((await params).id);
  return { title: car?.name, description: car?.summary };
}

export default async function CarPage({ params }) {
  const car = getCar((await params).id);
  if (!car) notFound();
  const specs = Object.entries({ 'Model year': car.year, Mileage: car.mileage, Condition: car.condition, Fuel: car.fuel, Transmission: car.transmission, Seats: car.seats, 'Body type': car.body, ...car.specs }).filter(([, v]) => v);
  const order = car.status === 'preorder';
  const others = cars.filter((c) => c.id !== car.id && c.status !== 'sold').sort((a, b) => (b.body === car.body) - (a.body === car.body)).slice(0, 3);
  return (
    <>
      <div className="shell pt-28 pb-20 sm:pt-32">
        <Link href="/cars/" className="inline-block py-2 text-silver underline underline-offset-4 hover:text-white">All cars</Link>
        <div className="mt-4 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="min-w-0"><Gallery photos={car.photos} name={car.name} /></div>
          <div>
            <p className={`w-fit px-3.5 py-1.5 text-sm font-semibold ${order ? 'bg-white text-black' : 'bg-red'}`}>{statusLabel[car.status]}</p>
            <h1 className="wide mt-4 text-3xl leading-tight font-bold sm:text-4xl">{car.name}</h1>
            <p className="mt-4 text-lg text-silver">{car.summary}</p>
            {order && <p className="mt-4 border-l-2 border-red pl-4 text-silver">This model is not in the showroom now. The photo shows the model only. Year, colour and condition depend on the car we find for you.</p>}
            {car.status !== 'sold' && <div className="mt-8 grid gap-3">
              <a href={askPrice(car)} target="_blank" rel="noopener noreferrer" className="btn-red">Call for price</a>
              {order ? <Link href="/services/#pre-order" className="btn-white">Pre-order this model</Link>
                : <a href={whatsappLink(`Hello NR Trade Corporation, I would like to book a test drive of the ${car.name} (${car.year}).`)} target="_blank" rel="noopener noreferrer" className="btn-white">Book a test drive</a>}
              <a href={tel(site.phones[0])} className="btn-line"><Phone size={18} />{site.phones[0]}</a>
            </div>}
          </div>
        </div>
        <div className="mt-16 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <section><h2 className="wide text-2xl font-bold">Specifications</h2>
            <dl className="mt-5 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">{specs.map(([k, v]) => <div key={k} className="flex justify-between gap-6 border-b border-line py-3.5"><dt className="text-silver">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>)}</dl></section>
          {car.features && <section><h2 className="wide text-2xl font-bold">Features</h2><ul className="mt-5 grid gap-3">{car.features.map((f) => <li key={f} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-red" aria-hidden="true" />{f}</li>)}</ul></section>}
        </div>
      </div>
      <section className="bg-paper py-16 text-black sm:py-20"><div className="shell"><h2 className="title">Other cars to consider</h2><div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{others.map((c) => <CarCard key={c.id} car={c} />)}</div></div></section>
    </>
  );
}
