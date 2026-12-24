// status: 'available' = in the showroom now
//         'preorder'  = not in stock, can be requested
//         'sold'      = delivered (appears under "Recently delivered" on the home page)
// Leave out any detail you are not sure of. Empty details are never shown.
const photos = (name, count) =>
  Array.from({ length: count }, (_, i) => `/images/cars/${name}-${i + 1}`);

export const cars = [
  {
    id: 'toyota-noah-g-push-hybrid-2021',
    name: 'Toyota Noah G Push Hybrid',
    brand: 'Toyota',
    body: 'Microbus / MPV',
    condition: 'Reconditioned',
    status: 'available',
    featured: true,
    year: 2021,
    mileage: '43,970 km',
    fuel: 'Hybrid',
    transmission: 'Automatic',
    seats: 7,
    summary:
      'A seven-seat hybrid family car in bronze, with power sliding doors on both sides and an auction grade of 4.5.',
    specs: {
      Package: 'Z Package Hybrid',
      Engine: '1800 cc hybrid',
      Colour: 'Bronze / brown',
      'Auction grade': '4.5 (B)',
      Interior: 'Black and beige trim, brown seats',
    },
    features: ['Power sliding doors on both sides', 'Push start', 'Cruise control', 'Parking sensors', 'Roof TV', 'Bank loan available'],
    photos: photos('noah', 13),
  },
  {
    id: 'toyota-esquire-2018',
    name: 'Toyota Esquire',
    brand: 'Toyota',
    body: 'Microbus / MPV',
    condition: 'Used',
    status: 'available',
    featured: true,
    year: 2018,
    fuel: 'Octane',
    summary:
      'A premium silver Esquire, often called Noah Square in Bangladesh. Registered in 2024, papers up to date.',
    specs: { Registration: '2024', Colour: 'Premium silver', Papers: 'Up to date', 'Name transfer': 'Available' },
    features: ['Strong air conditioning', 'Well-kept, Japan condition', 'Name transfer available'],
    photos: photos('esquire', 4),
  },
  { id: 'honda-vezel', name: 'Honda Vezel Hybrid', brand: 'Honda', body: 'SUV', status: 'preorder', fuel: 'Hybrid', summary: 'A compact SUV that is easy to park and light on fuel.', photos: photos('vezel', 2) },
  { id: 'toyota-allion', name: 'Toyota Allion A15', brand: 'Toyota', body: 'Sedan', status: 'preorder', summary: 'A comfortable family sedan and a familiar choice on Dhaka roads.', photos: photos('allion', 1) },
  { id: 'nissan-x-trail', name: 'Nissan X-Trail', brand: 'Nissan', body: 'SUV', status: 'preorder', summary: 'A roomy SUV with a high seating position for city and highway.', photos: photos('xtrail', 1) },
  { id: 'toyota-axio-fielder', name: 'Toyota Axio / Fielder', brand: 'Toyota', body: 'Sedan', status: 'preorder', summary: 'Choose the Axio sedan or the Fielder wagon with extra luggage space.', photos: photos('axio', 1) },
  { id: 'toyota-hiace', name: 'Toyota Hiace', brand: 'Toyota', body: 'Microbus / MPV', status: 'preorder', summary: 'A full-size van for large families, staff transport and rental work.', photos: photos('hiace', 1) },
  { id: 'mitsubishi-pajero', name: 'Mitsubishi Pajero V6 3000', brand: 'Mitsubishi', body: 'SUV', status: 'preorder', summary: 'A classic full-size SUV with a 3000 cc V6 engine.', photos: photos('pajero', 1) },
  { id: 'toyota-premio', name: 'Toyota Premio', brand: 'Toyota', body: 'Sedan', status: 'preorder', summary: 'A refined sedan with a spacious, quiet cabin.', photos: photos('premio', 1) },
  { id: 'toyota-prado', name: 'Toyota Land Cruiser Prado', brand: 'Toyota', body: 'SUV', status: 'preorder', summary: 'A large SUV for long journeys and rough roads.', photos: photos('prado', 1) },
  { id: 'nissan-sunny', name: 'Nissan Sunny', brand: 'Nissan', body: 'Sedan', status: 'preorder', summary: 'A simple, practical sedan for everyday city driving.', photos: photos('sunny', 1) },
];

export const statusLabel = { available: 'Available now', preorder: 'On pre-order', sold: 'Sold' };
export const available = cars.filter((c) => c.status === 'available');
export const preorder = cars.filter((c) => c.status === 'preorder');
export const sold = cars.filter((c) => c.status === 'sold');
export const getCar = (id) => cars.find((c) => c.id === id);
export const unique = (key) => [...new Set(cars.map((c) => c[key]).filter(Boolean))].sort();
