// Business details used across the whole site. Change them once here.
export const site = {
  name: 'NR Trade Corporation',
  url: '', // Your web address, for example 'https://nrtradecorporation.com'.
  slogan: 'Your trusted destination for quality cars',
  tagline: 'Make your ride better',
  since: 2023,
  license: 'TRAD/DSCC/012440/2023',
  whatsapp: '8801726523556',
  whatsappLabel: '+880 1726-523556',
  phones: ['01335-125135', '01335-125136', '01335-125133'],
  email: 'nrtradecorporationbd@gmail.com',
  address: ['Plot 244, Noraibagh, Staff Quarter', 'Banasree Road, Demra, Dhaka 1360'],
  map: 'https://maps.app.goo.gl/sZgevnorcxVfGFRTA',
  facebook: 'https://www.facebook.com/nrtradecorporation',
  hours: 'Call before you come and we will confirm a time',
};

export const tel = (phone) => `tel:+88${phone.replace(/\D/g, '')}`;

export const whatsappLink = (message) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const askPrice = (car) =>
  whatsappLink(`Hello NR Trade Corporation, please tell me the price of the ${car.name}${car.year ? ` (${car.year})` : ''}.`);

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Cars', href: '/cars/' },
  {
    label: 'Services',
    href: '/services/',
    children: [
      { label: 'Pre-order', href: '/services/#pre-order', text: 'We source the car you want' },
      { label: 'Exchange or trade-in', href: '/services/#exchange', text: 'Swap your old car for another' },
      { label: 'Financing', href: '/services/#financing', text: 'Bank loan support and EMI calculator' },
    ],
  },
  { label: 'Blog', href: '/blog/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];
