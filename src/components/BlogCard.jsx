import Link from 'next/link';
import { Photo } from './Photo';

export function BlogCard({ post }) {
  return (
    <article className="group relative flex h-full flex-col text-black">
      <div className="aspect-[3/2] overflow-hidden bg-neutral-300"><Photo src={post.cover} alt="" sizes="(min-width:1024px) 33vw, 100vw" className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105" /></div>
      <p className="mt-4 text-sm font-semibold text-red-deep">{post.category}</p>
      <h3 className="wide mt-1 text-xl leading-snug font-bold"><Link href={`/blog/${post.slug}/`} className="group-hover:underline after:absolute after:inset-0">{post.title}</Link></h3>
      <p className="mt-2 text-neutral-700">{post.excerpt}</p>
    </article>
  );
}
