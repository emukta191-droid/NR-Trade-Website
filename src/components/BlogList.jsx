'use client';
import { useState } from 'react';
import { blogs } from '@/data/blogs';
import { BlogCard } from './BlogCard';

export function BlogList() {
  const [tag, setTag] = useState('');
  const tags = ['', ...new Set(blogs.map((b) => b.category))];
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter articles">
        {tags.map((t) => <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(t)} className={`min-h-11 px-4 font-medium ${tag === t ? 'bg-black text-white' : 'bg-white text-black hover:bg-silver'}`}>{t || 'All articles'}</button>)}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{blogs.filter((b) => !tag || b.category === tag).map((b) => <BlogCard key={b.slug} post={b} />)}</div>
    </>
  );
}
