import { PageHead } from '@/components/PageHead';
import { RequestForm } from '@/components/RequestForm';
import { site, tel, whatsappLink } from '@/lib/site';

export const metadata = {
  title: 'Contact',
  description: 'Call, message or visit NR Trade Corporation in Demra, Dhaka.',
};

const fields = [
  { name: 'name', label: 'Your name', required: true, placeholder: 'Ekram Mukta' },
  { name: 'phone', label: 'Mobile number', type: 'tel', required: true, placeholder: '01xxxxxxxxx' },
  {
    name: 'topic',
    label: 'How can we help?',
    type: 'select',
    required: true,
    full: true,
    options: ['Book a showroom visit', 'Ask about a car', 'Pre-order', 'Exchange', 'Bank loan', 'Something else'],
  },
  { name: 'time', label: 'Preferred day and time', full: true, placeholder: 'Friday afternoon' },
  {
    name: 'message',
    label: 'Message',
    type: 'textarea',
    full: true,
    placeholder: 'Tell us which car you are interested in or any questions you have.',
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHead title="Come and see the cars">
        Call or message first so we can have the car you want ready for you.
      </PageHead>

      <section className="bg-[#09090b] py-16 text-white sm:py-24">
        <div className="shell grid items-start gap-8 lg:grid-cols-[1.35fr_0.85fr]">
          {/* Left: Professional Dark Form Card */}
          <div id="message">
            <RequestForm
              heading="Send a message or book a visit"
              button="Send on WhatsApp"
              intro="Hello NR Trade Corporation,"
              fields={fields}
              dark
            />
          </div>

          {/* Right: Stacked Direct Contact Info Cards (Reference Image 1 Style) */}
          <div className="grid gap-5">
            {/* Reach us directly */}
            <div className="rounded-3xl border border-white/10 bg-[#121210] p-6 sm:p-8">
              <h2 className="wide text-xl font-bold text-white">Reach us directly</h2>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-xs font-medium tracking-wide text-neutral-400">WhatsApp</p>
                  <a
                    href={whatsappLink('Hello NR Trade Corporation.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-lg font-semibold text-red transition-colors hover:text-white"
                  >
                    {site.whatsappLabel}
                  </a>
                </div>

                <div>
                  <p className="text-xs font-medium tracking-wide text-neutral-400">Phone</p>
                  <div className="mt-1 flex flex-col gap-1">
                    {site.phones.map((p) => (
                      <a
                        key={p}
                        href={tel(p)}
                        className="w-fit text-base font-medium text-neutral-200 transition-colors hover:text-white"
                      >
                        {p}
                      </a>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium tracking-wide text-neutral-400">Email</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-1 inline-block break-all text-base font-medium text-red transition-colors hover:text-white"
                  >
                    {site.email}
                  </a>
                </div>

                <div>
                  <p className="text-xs font-medium tracking-wide text-neutral-400">Showroom</p>
                  <address className="mt-1 text-base leading-relaxed text-neutral-200 not-italic">
                    {site.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </div>

                <div>
                  <p className="text-xs font-medium tracking-wide text-neutral-400">Hours</p>
                  <p className="mt-1 text-base text-neutral-200">{site.hours}</p>
                </div>
              </div>
            </div>

            {/* Highlight Card: Showroom Visit / Pre-order */}
            <div className="rounded-3xl border border-red/25 bg-red/5 p-6 sm:p-8">
              <h2 className="wide text-lg font-bold text-red">Book a visit before coming</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">
                Call or message us ahead of time so we can prepare the car and papers for your inspection at our Demra showroom.
              </p>
            </div>

            {/* Quick Note Card: Exchange or Bank Loan */}
            <div className="rounded-3xl border border-white/10 bg-[#121210] p-6 sm:p-8">
              <h2 className="wide text-lg font-bold text-white">Exchange or bank loan?</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                Pick &ldquo;Exchange&rdquo; or &ldquo;Bank loan&rdquo; in the form and share your car details. You can also send photos directly in WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Map" className="relative overflow-hidden bg-coal">
        <svg
          viewBox="0 0 1200 420"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="#34343a"
          strokeWidth="10"
          aria-hidden="true"
          className="absolute inset-0 size-full"
        >
          <path strokeWidth="26" d="M-20 300Q300 250 560 210T1220 60" />
          <path d="M200-20l70 460M470-20l60 460M760-20l90 460M1000-20l60 460M-20 120l1240 40M-20 400l1240-70" />
        </svg>
        <div className="shell relative py-24">
          <div className="max-w-md rounded-2xl border border-white/10 bg-[#121210] p-7 text-white">
            <h2 className="wide text-2xl font-bold">Find the showroom</h2>
            <p className="mt-3 text-neutral-300">{site.address.join(', ')}</p>
            <a
              href={site.map}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-red mt-6 rounded-full px-7"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
