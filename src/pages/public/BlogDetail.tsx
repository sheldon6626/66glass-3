import React, { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft, Tag } from 'lucide-react';

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const [blog, setBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, 'blogs', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setBlog({ id: docSnap.id, ...docSnap.data() });
          
          // Update document title for SEO
          if (docSnap.data().seoTitle) {
            document.title = docSnap.data().seoTitle;
          } else {
            document.title = `${docSnap.data().title} | 66glass Blog`;
          }
        }
      } catch (error) {
        console.error('Error fetching blog:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Article Not Found</h1>
        <p className="text-slate-600 mb-8">The blog post you are looking for does not exist or has been removed.</p>
        <Link to="/blog" className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
          <ArrowLeft className="mr-2 h-5 w-5" /> Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/blog" className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-8 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to all articles
        </Link>
        
        <article>
          <header className="mb-10 text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              {blog.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-center gap-6 text-slate-500">
              <div className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                <span className="font-medium">{blog.author || 'Admin'}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                <time dateTime={blog.createdAt?.toDate().toISOString()}>
                  {blog.createdAt?.toDate().toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  }) || 'Recent'}
                </time>
              </div>
            </div>
          </header>

          {blog.imageUrl && (
            <div className="mb-12 rounded-2xl overflow-hidden shadow-lg">
              <img 
                src={blog.imageUrl} 
                alt={blog.title} 
                className="w-full h-auto max-h-[600px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          <div className="prose prose-lg prose-slate max-w-none mb-12">
            {/* Simple rendering for now. In a real app, you might use react-markdown */}
            {blog.content.split('\n').map((paragraph: string, idx: number) => (
              paragraph.trim() ? <p key={idx} className="mb-6 leading-relaxed text-slate-700">{paragraph}</p> : <br key={idx} />
            ))}
          </div>

          {blog.tags && blog.tags.length > 0 && (
            <div className="pt-8 border-t border-slate-200">
              <div className="flex items-center flex-wrap gap-2">
                <Tag className="h-5 w-5 text-slate-400 mr-2" />
                {blog.tags.map((tag: string, idx: number) => (
                  <span key={idx} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-slate-100 text-slate-700">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
