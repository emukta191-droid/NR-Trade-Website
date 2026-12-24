import Link from 'next/link';
import { ArrowLeftRight, ArrowRight, ClipboardCheck, Landmark, SearchCheck } from 'lucide-react';
import { HeroShowcase } from '@/components/HeroShowcase';
import { QuickFilter } from '@/components/QuickFilter';
import { CarCard } from '@/components/CarCard';
import { BlogCard } from '@/components/BlogCard';
import { Photo } from '@/components/Photo';
import { Reveal, Stagger, StaggerItem } from '@/components/MotionPrimitives';
import { available, preorder, sold } from '@/data/cars';
import { services, steps } from '@/data/services';
import { reviews } from '@/data/reviews';
import { blogs } from '@/data/blogs';
import { site } from '@/lib/site';

const icons = { search: SearchCheck, swap: ArrowLeftRight, bank: Landmark, check: ClipboardCheck };

const orbitCards = [
  { pos: 'lg:top-6 lg:left-0', width: 'w-full lg:w-64' },
  { pos: 'lg:top-10 lg:right-0', width: 'w-full lg:w-60' },
  { pos: 'lg:top-[44%] lg:left-8', width: 'w-full lg:w-56' },
  { pos: 'lg:top-[46%] lg:right-6', width: 'w-full lg:w-56' },
  { pos: 'lg:bottom-4 lg:left-24', width: 'w-full lg:w-60' },
  { pos: 'lg:bottom-0 lg:right-20', width: 'w-full lg:w-72' },
];

export default function Home() {
  const orbitCars = preorder.slice(0, 6);
  const featuredExchangeCar = available[1] || available[0];

  return (
    <>
      <HeroShowcase />

      {/* Showroom Available Cars */}
      <section className="bg-paper pb-20 text-black sm:pb-28">
        <div className="shell">
          <QuickFilter />
          <Reveal className="mt-20 flex flex-wrap items-end justify-between gap-6">
            <h2 className="title">In the showroom now</h2>
            <Link href="/cars/" className="py-2 font-semibold underline underline-offset-4">
              See all cars
            </Link>
          </Reveal>
          <Stagger className="mt-10 grid gap-6 md:grid-cols-2">
            {available
              .filter((c) => c.featured)
              .map((c) => (
                <StaggerItem key={c.id}>
                  <CarCard car={c} large />
                </StaggerItem>
              ))}
          </Stagger>
        </div>
      </section>

      {/* Section 2: Orbital Editorial Showcase (Pre-order Story) */}
      <section className="overflow-hidden bg-[#0a0a0c] py-24 text-white sm:py-32">
        <div className="shell">
          {/* Desktop Orbital Composition */}
          <div className="relative hidden min-h-[640px] items-center justify-center lg:flex">
            {orbitCars.map((car, idx) => (
              <Link
                key={car.id}
                href={`/cars/${car.id}/`}
                className={`group absolute ${orbitCards[idx].pos} ${orbitCards[idx].width} overflow-hidden rounded-xl border border-white/10 bg-coal transition-transform duration-500 ease-out-soft hover:-translate-y-1.5`}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <Photo
                    src={car.photos[0]}
                    alt={car.name}
                    sizes="300px"
                    className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                  <span className="font-semibold text-white">{car.name}</span>
                  <span className="text-silver">{car.body}</span>
                </div>
              </Link>
            ))}

            <Reveal className="relative z-10 mx-auto max-w-xl px-6 text-center">
              <p className="text-xs font-semibold tracking-[0.22em] text-silver uppercase">
                From your wish list to our showroom
              </p>
              <h2 className="wide mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                PRE-ORDER COLLECTION
              </h2>
              <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-silver">
                Not in stock today? Tell us your preferred model, year, and budget. We source
                verified cars directly and share full details before you decide.
              </p>
              <Link
                href="/services/#pre-order"
                className="btn-red mt-8 rounded-full px-8"
              >
                Explore Pre-order
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          {/* Mobile & Tablet Clean Grid Fallback */}
          <div className="lg:hidden">
            <Reveal className="text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-silver uppercase">
                From your wish list to our showroom
              </p>
              <h2 className="wide mt-3 text-3xl font-bold sm:text-4xl">
                PRE-ORDER COLLECTION
              </h2>
              <p className="mx-auto mt-4 max-w-md text-silver">
                Tell us your preferred model, year, and budget. We source verified cars and share
                full details before you decide.
              </p>
              <Link href="/services/#pre-order" className="btn-red mt-7 rounded-full px-7">
                Explore Pre-order
              </Link>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3">
              {orbitCars.map((car) => (
                <Link
                  key={car.id}
                  href={`/cars/${car.id}/`}
                  className="overflow-hidden rounded-xl border border-white/10 bg-coal"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <Photo src={car.photos[0]} alt={car.name} sizes="50vw" className="size-full object-cover" />
                  </div>
                  <div className="p-3">
                    <h3 className="truncate text-sm font-semibold">{car.name}</h3>
                    <p className="text-xs text-silver">{car.body}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-line bg-coal py-20 sm:py-28">
        <div className="shell">
          <Reveal>
            <h2 className="title max-w-3xl">More than one way to get your next car</h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-x-12 sm:grid-cols-2">
            {services.map((s) => {
              const Icon = icons[s.icon];
              return (
                <StaggerItem key={s.id} className="flex gap-5 border-t border-line py-8">
                  <Icon size={30} strokeWidth={1.6} className="mt-0.5 shrink-0 text-silver" aria-hidden="true" />
                  <div>
                    <h3 className="wide text-xl font-bold">{s.title}</h3>
                    <p className="mt-2 text-silver">{s.text}</p>
                    <Link
                      href={s.href || `/services/#${s.id}`}
                      className="mt-3 inline-block py-2 font-semibold underline underline-offset-4 hover:text-silver"
                    >
                      {s.action}
                    </Link>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Section 3: Dark Editorial Exchange Bento Grid */}
      <section className="bg-[#0a0a0c] py-24 text-white sm:py-32">
        <div className="shell">
          {/* Top split: Headline + Featured Card */}
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.2em] text-silver uppercase">
                Exchange &amp; Upgrade
              </p>
              <h2 className="wide mt-4 text-3xl leading-[1.08] font-bold sm:text-5xl">
                DRIVE IN WITH ONE CAR, LEAVE WITH ANOTHER.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-silver">
                Share your current car&apos;s model, year, and condition. Get a fair valuation and
                put that amount directly toward your next car.
              </p>
              <Link href="/services/#exchange" className="btn-red mt-8 rounded-full px-8">
                Exchange your car
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </Reveal>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-coal">
              <div className="aspect-[16/10] overflow-hidden">
                <Photo
                  src={featuredExchangeCar.photos[0]}
                  alt={featuredExchangeCar.name}
                  sizes="(min-width:1024px) 55vw, 100vw"
                  className="size-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Bottom 3-Column Bento Process Cards */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'SEND DETAILS',
                text: 'Share your model, year, mileage, and photos on WhatsApp for a fast first estimate.',
                img: '/images/cars/esquire-1',
              },
              {
                title: 'SHOWROOM INSPECTION',
                text: 'Bring the car to our Demra showroom so we can check condition and papers together.',
                img: '/images/cars/esquire-2',
              },
              {
                title: 'DRIVE AWAY',
                text: 'Adjust your car’s agreed value toward any showroom car or pre-order request.',
                img: '/images/cars/esquire-3',
              },
            ].map((item) => (
              <div key={item.title} className="group overflow-hidden rounded-2xl">
                <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-coal">
                  <Photo
                    src={item.img}
                    alt={item.title}
                    sizes="(min-width:768px) 33vw, 100vw"
                    className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                  />
                </div>
                <h3 className="wide mt-5 text-base font-bold tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-silver">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-paper py-20 text-black sm:py-28">
        <div className="shell">
          <Reveal>
            <h2 className="title">How it works</h2>
          </Reveal>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-black pt-5">
                <span className="wide text-5xl font-bold text-red">{i + 1}</span>
                <h3 className="wide mt-4 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-neutral-700">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {sold.length > 0 && (
        <section className="bg-paper pb-20 text-black">
          <div className="shell">
            <h2 className="title">Recently delivered</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sold.slice(0, 6).map((c) => (
                <CarCard key={c.id} car={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section className="border-t border-line py-20">
          <div className="shell">
            <h2 className="title">What customers say</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {reviews.map((r) => (
                <figure key={r.name + r.text}>
                  <blockquote className="text-lg">&ldquo;{r.text}&rdquo;</blockquote>
                  <figcaption className="mt-3 text-silver">
                    {r.name}, {r.car}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Chairman Section */}
      <section className="bg-black">
        <div className="shell grid gap-12 py-20 sm:py-28 lg:grid-cols-[.8fr_1fr] lg:items-center">
          <img
            src="/images/team/chairman.webp"
            alt="Md. Myenuddin Miah (Ovi), Chairman"
            loading="lazy"
            className="w-full max-w-md rounded-2xl"
          />
          <Reveal>
            <h2 className="title">Know who you are buying from</h2>
            <p className="mt-5 max-w-prose text-lg text-silver">
              NR Trade Corporation has traded in used cars since {site.since}. The business is led
              by Md. Myenuddin Miah (Ovi), Chairman, from our showroom in Demra.
            </p>
            <dl className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="border-t border-line pt-4">
                <dt className="text-silver">Dhaka South City Corporation trade licence</dt>
                <dd className="mt-1 font-semibold break-words">{site.license}</dd>
              </div>
              <div className="border-t border-line pt-4">
                <dt className="text-silver">Showroom</dt>
                <dd className="mt-1 font-semibold">{site.address.join(', ')}</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about/" className="btn-white rounded-full px-7">
                About us
              </Link>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-line rounded-full px-7"
              >
                Our Facebook page
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Blog Section */}
      <section className="bg-paper py-20 text-black sm:py-28">
        <div className="shell">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="title">Read before you buy</h2>
            <Link href="/blog/" className="py-2 font-semibold underline underline-offset-4">
              All articles
            </Link>
          </Reveal>
          <Stagger className="mt-10 grid gap-8 md:grid-cols-3">
            {blogs.slice(0, 3).map((b) => (
              <StaggerItem key={b.slug}>
                <BlogCard post={b} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
