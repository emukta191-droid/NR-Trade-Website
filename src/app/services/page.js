import { PageHead } from '@/components/PageHead';
import { RequestForm } from '@/components/RequestForm';
import { EmiCalculator } from '@/components/EmiCalculator';
import { Faq } from '@/components/Faq';

export const metadata = { title: 'Services', description: 'Pre-order a car, exchange your old one, or estimate a bank loan instalment.' };

const contact = [
  { name: 'name', label: 'Your name', required: true, ask: 'your name' },
  { name: 'phone', label: 'Mobile number', type: 'tel', required: true, ask: 'your mobile number', placeholder: '01712345678' },
];
const preorder = [
  { name: 'model', label: 'Car model', required: true, ask: 'the car model', placeholder: 'Toyota Axio' },
  { name: 'year', label: 'Model year', type: 'year', placeholder: '2019' },
  { name: 'budget', label: 'Budget', type: 'select', required: true, ask: 'a budget', options: ['Under 15 lakh', '15 to 25 lakh', '25 to 35 lakh', '35 to 50 lakh', 'Over 50 lakh'] },
  { name: 'condition', label: 'Condition', type: 'select', options: ['New', 'Reconditioned', 'Used', 'Any'] },
  ...contact,
  { name: 'notes', label: 'Anything else', type: 'textarea', full: true, placeholder: 'Colour, fuel type, features' },
];
const exchange = [
  { name: 'model', label: 'Your current car', required: true, ask: 'your current car', placeholder: 'Toyota Premio' },
  { name: 'year', label: 'Model year', type: 'year', required: true, ask: 'the model year', placeholder: '2014' },
  { name: 'mileage', label: 'Mileage', placeholder: '85,000 km' },
  { name: 'condition', label: 'Condition', type: 'select', required: true, ask: 'its condition', options: ['Excellent', 'Good', 'Fair', 'Needs repair'] },
  { name: 'want', label: 'Car you want', full: true, placeholder: 'Toyota Noah Hybrid' },
  ...contact,
];

function Block({ id, title, text, points, children, light }) {
  return (
    <section id={id} className={light ? 'bg-paper py-20 text-black' : 'bg-black py-20'}>
      <div className="shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div><h2 className="title">{title}</h2><p className={`mt-5 text-lg ${light ? 'text-neutral-700' : 'text-silver'}`}>{text}</p>
          <ul className="mt-6 grid gap-3">{points.map((p) => <li key={p} className="border-l-2 border-red pl-4">{p}</li>)}</ul></div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHead title="Order, exchange or finance your car">Three services that sit alongside the cars in our showroom.</PageHead>
      <Block id="pre-order" title="Pre-order" light text="Want a car we do not have? Tell us what it is and what you can spend." points={['We look for a match to your model and budget', 'You see the details before you decide', 'We confirm price and delivery time with you directly']}>
        <RequestForm heading="Request a car" button="Send pre-order request" intro="Hello NR Trade Corporation, I want to pre-order a car." fields={preorder} />
      </Block>
      <Block id="exchange" title="Exchange or trade-in" text="Use the value of your current car towards the next one." points={['Fill in the form for a first conversation', 'You can add photos of your car in WhatsApp', 'We agree the final value after seeing the car']}>
        <RequestForm heading="Tell us about your car" button="Send exchange request" intro="Hello NR Trade Corporation, I want to exchange my car." fields={exchange} />
      </Block>
      <section id="financing" className="bg-paper py-20 text-black"><div className="shell"><h2 className="title">Bank loan and EMI</h2><p className="mt-5 max-w-2xl text-lg text-neutral-700">Move the sliders to see roughly what you would pay each month.</p><div className="mt-10"><EmiCalculator /></div></div></section>
      <section className="py-20"><div className="shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><h2 className="title">Common questions</h2><Faq /></div></section>
    </>
  );
}
