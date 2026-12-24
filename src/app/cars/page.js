import { Suspense } from 'react';
import { CarsBrowser } from '@/components/CarsBrowser';
import { PageHead } from '@/components/PageHead';

export const metadata = { title: 'Cars', description: 'Cars in our Demra showroom and models you can pre-order.' };

export default function CarsPage() {
  return (
    <>
      <PageHead title="Find your car">See what is in the showroom now, or choose a model for us to source. Every price is given on request.</PageHead>
      <div className="bg-paper py-10 sm:py-14"><div className="shell min-h-[60vh]"><Suspense><CarsBrowser /></Suspense></div></div>
    </>
  );
}
