import Link from 'next/link';

export default function NotFound() {
  return <div className="shell py-48"><h1 className="title">This page has moved or does not exist</h1><p className="mt-4 text-lg text-silver">The car may have been sold. See what is in the showroom now.</p><Link href="/cars/" className="btn-red mt-8">Browse cars</Link></div>;
}
