import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, Calendar, Clock, Eye } from 'lucide-react';
import { fetchApi } from '../lib/api';
import Footer from '../components/layout/Footer';

type Blog = {
  _id?: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  category?: string;
  author?: string;
  img?: string;
  readTime?: string;
  views?: number;
  createdAt?: string;
};

export default function BlogDetail() {
  const { slug } = useParams();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      if (!slug) return;
      setLoading(true);
      try {
        const data = await fetchApi(`/blogs/${slug}`);
        if (!mounted) return;
        setBlog(data);
      } catch {
        setBlog(null);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading) return <div className="w-full flex-1 flex items-center justify-center">Loading blog...</div>;
  if (!blog) {
    return (
      <div className="w-full flex-1 flex flex-col items-center justify-center gap-3">
        <p className="text-xl font-bold">Blog not found</p>
        <Link to="/blog" className="text-vercel-violet font-semibold hover:underline">Back to Blogs</Link>
      </div>
    );
  }

  return (
    <div className="w-full flex-1 flex flex-col">
      <div className="max-w-4xl mx-auto px-4 py-8 w-full">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-vercel-violet hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to blogs
        </Link>

        {blog.img ? (
          <div className="mt-5 rounded-2xl overflow-hidden border border-border">
            <img src={blog.img} alt={blog.title} className="w-full h-[320px] object-cover" />
          </div>
        ) : null}

        <div className="mt-6 space-y-4">
          {blog.category ? (
            <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-vercel-violet/10 text-vercel-violet border border-vercel-violet/30">
              {blog.category}
            </span>
          ) : null}

          <h1 className="text-3xl md:text-4xl font-extrabold">{blog.title}</h1>
          {blog.excerpt ? <p className="text-lg text-muted-foreground">{blog.excerpt}</p> : null}

          <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
            <span>{blog.author || 'TravAI Team'}</span>
            <span className="inline-flex items-center gap-1"><Calendar className="w-4 h-4" /> {blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : '-'}</span>
            <span className="inline-flex items-center gap-1"><Clock className="w-4 h-4" /> {blog.readTime || '5 min'}</span>
            <span className="inline-flex items-center gap-1"><Eye className="w-4 h-4" /> {(blog.views || 0).toLocaleString()}</span>
          </div>
        </div>

        <article className="mt-8 prose prose-invert max-w-none">
          <p className="whitespace-pre-wrap text-foreground leading-7">{blog.content || 'No content available.'}</p>
        </article>
      </div>
      <Footer />
    </div>
  );
}

