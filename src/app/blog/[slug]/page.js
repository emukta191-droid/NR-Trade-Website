import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Photo } from '@/components/Photo';
import { BlogCard } from '@/components/BlogCard';
import { blogs, formatDate, getPost } from '@/data/blogs';

export const dynamicParams = false;
export const generateStaticParams = () => blogs.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) {
  const post = getPost((await params).slug);
  return { title: post?.title, description: post?.excerpt };
}

export default async function PostPage({ params }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <div className="bg-paper text-black">
      <div className="bg-black pb-40 text-white"><div className="mx-auto max-w-3xl px-5 pt-32 sm:px-8">
        <Link href="/blog/" className="inline-block py-2 text-silver underline underline-offset-4 hover:text-white">All articles</Link>
        <h1 className="wide mt-4 text-3xl leading-tight font-bold sm:text-5xl">{post.title}</h1>
        <p className="mt-4 text-silver">{post.category}, <time dateTime={post.date}>{formatDate(post.date)}</time></p></div></div>
      <article className="mx-auto -mt-28 max-w-3xl px-5 pb-20 sm:px-8">
        <Photo src={post.cover} alt="" eager className="aspect-[16/9] w-full object-cover" sizes="768px" />
        <p className="mt-10 text-xl leading-relaxed font-medium">{post.excerpt}</p>
        {post.body.map((b, i) => <section key={i} className="mt-8 text-lg leading-relaxed">
          {b.h && <h2 className="wide mb-3 text-2xl font-bold">{b.h}</h2>}
          {b.list && <ul className="mb-4 list-disc space-y-1.5 pl-6 marker:text-red">{b.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          {b.p && <p>{b.p}{b.source && <> <a href={b.source.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Source: {b.source.label}</a></>}</p>}
        </section>)}
      </article>
      <section className="border-t border-neutral-300 py-16"><div className="shell"><h2 className="title">Keep reading</h2><div className="mt-8 grid gap-8 md:grid-cols-3">{blogs.filter((b) => b.slug !== post.slug).slice(0, 3).map((b) => <BlogCard key={b.slug} post={b} />)}</div></div></section>
    </div>
  );
}
