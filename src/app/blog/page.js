import { PageHead } from '@/components/PageHead';
import { BlogList } from '@/components/BlogList';

export const metadata = { title: 'Blog', description: 'Guides to buying, owning and looking after a car in Bangladesh.' };

export default function BlogPage() {
  return <><PageHead title="Car guides in plain words">Help with choosing, checking and looking after a car in Bangladesh.</PageHead><div className="bg-paper py-12 sm:py-16"><div className="shell"><BlogList /></div></div></>;
}
