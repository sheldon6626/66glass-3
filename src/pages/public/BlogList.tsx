import React, { useState, useEffect } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../../firebase';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';

export default function BlogList() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const q = query(collection(db, 'blogs'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setBlogs(data);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="py-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Glass Industry Insights</h1>
          <p className="text-lg text-slate-600">Stay updated with the latest trends, manufacturing techniques, and architectural glass news.</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <article key={blog.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100 flex flex-col">
                <Link to={`/blog/${blog.id}`} className="block aspect-w-16 aspect-h-10 relative overflow-hidden h-64">
                  <img 
                    src={blog.imageUrl || 'https://images.unsplash.com/photo-1541888078-0282121e4d33?auto=format&fit=crop&q=80'} 
                    alt={blog.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center text-sm text-slate-500 mb-4 gap-4">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1.5" />
                      {blog.createdAt?.toDate().toLocaleDateString() || 'Recent'}
                    </div>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1.5" />
                      {blog.author || 'Admin'}
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 hover:text-blue-600 transition-colors">
                    <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
                  </h2>
                  <p className="text-slate-600 mb-6 line-clamp-3 flex-1">
                    {blog.content}
                  </p>
                  <Link 
                    to={`/blog/${blog.id}`} 
                    className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 mt-auto"
                  >
                    Read Full Article <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
            {blogs.length === 0 && (
              <div className="col-span-full text-center py-20 text-slate-500">
                No blog posts available yet. Check back soon!
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
