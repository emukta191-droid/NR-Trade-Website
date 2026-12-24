import Link from 'next/link';
import { askPrice } from '@/lib/site';
import { statusLabel } from '@/data/cars';
import { Photo } from './Photo';

const badge = { available: 'bg-red text-white', preorder: 'bg-white text-black', sold: 'bg-black text-white' };

export function CarCard({ car, large = false }) {
  const facts = [car.year, car.mileage, car.fuel, car.transmission, car.seats && `${car.seats} seats`, car.condition].filter(Boolean);
  return (
    <article className="group relative flex h-full flex-col bg-white text-black transition-transform duration-500 ease-out-soft hover:-translate-y-1.5">
      <div className={`relative overflow-hidden bg-neutral-300 ${large ? 'aspect-[4/3]' : 'aspect-[3/2]'}`}>
        <Photo src={car.photos[0]} alt={car.name} sizes={large ? '(min-width:768px) 50vw, 100vw' : '(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw'}
          className="size-full object-cover object-[50%_60%] transition-transform duration-700 ease-out-soft group-hover:scale-105" />
        <span className={`absolute top-0 left-0 px-3.5 py-2 text-sm font-semibold ${badge[car.status]}`}>{statusLabel[car.status]}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className={`wide font-bold ${large ? 'text-2xl' : 'text-xl'}`}>
          <Link href={`/cars/${car.id}/`} className="after:absolute after:inset-0">{car.name}</Link>
        </h3>
        <p className="mt-2 text-neutral-700">{car.summary}</p>
        {facts.length > 1 && <ul className="mt-4 flex flex-wrap gap-2">{facts.map((f) => <li key={f} className="bg-paper px-3 py-1.5 text-sm font-medium">{f}</li>)}</ul>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          {car.status === 'sold' ? <span /> : <a href={askPrice(car)} target="_blank" rel="noopener noreferrer" className="btn-red relative z-10">Call for price</a>}
          <span aria-hidden="true" className="font-semibold underline underline-offset-4">View details</span>
        </div>
      </div>
    </article>
  );
}
