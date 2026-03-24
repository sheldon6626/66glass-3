import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

export default function SeoAdmin() {
  const [seoConfigs, setSeoConfigs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    page: '',
    title: '',
    description: '',
    keywords: '',
    ogImage: ''
  });

  useEffect(() => {
    fetchSeoConfigs();
  }, []);

  const fetchSeoConfigs = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'seo'));
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setSeoConfigs(data);
    } catch (error) {
      console.error('Error fetching SEO configs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const seoData = {
        ...formData,
        keywords: formData.keywords.split(',').map(k => k.trim()),
        updatedAt: serverTimestamp()
      };

      if (editingId) {
        await updateDoc(doc(db, 'seo', editingId), seoData);
      } else {
        await addDoc(collection(db, 'seo'), seoData);
      }
      
      setIsModalOpen(false);
      setFormData({ page: '', title: '', description: '', keywords: '', ogImage: '' });
      setEditingId(null);
      fetchSeoConfigs();
    } catch (error) {
      console.error('Error saving SEO config:', error);
    }
  };

  const handleEdit = (config: any) => {
    setFormData({
      page: config.page,
      title: config.title,
      description: config.description,
      keywords: config.keywords ? config.keywords.join(', ') : '',
      ogImage: config.ogImage || ''
    });
    setEditingId(config.id);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this SEO configuration?')) {
      try {
        await deleteDoc(doc(db, 'seo', id));
        fetchSeoConfigs();
      } catch (error) {
        console.error('Error deleting SEO config:', error);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">SEO Optimization</h1>
        <button
          onClick={() => {
            setFormData({ page: '', title: '', description: '', keywords: '', ogImage: '' });
            setEditingId(null);
            setIsModalOpen(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" /> Add Page SEO
        </button>
      </div>

      {loading ? (
        <div className="text-center py-10">Loading...</div>
      ) : (
        <div className="bg-white shadow rounded-lg overflow-hidden border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Page Path</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Title Tag</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {seoConfigs.map((config) => (
                <tr key={config.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-slate-900">{config.page}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-slate-500 line-clamp-1">{config.title}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleEdit(config)} className="text-blue-600 hover:text-blue-900 mr-4">
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button onClick={() => handleDelete(config.id)} className="text-red-600 hover:text-red-900">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {seoConfigs.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-4 text-center text-slate-500">No SEO configurations found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">{editingId ? 'Edit SEO Config' : 'Add SEO Config'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Page Path (e.g., /, /about)</label>
                <input type="text" required value={formData.page} onChange={e => setFormData({...formData, page: e.target.value})} className="mt-1 w-full border border-slate-300 rounded-md p-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Meta Title</label>
                <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="mt-1 w-full border border-slate-300 rounded-md p-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Meta Description</label>
                <textarea required rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="mt-1 w-full border border-slate-300 rounded-md p-2"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Keywords (comma separated)</label>
                <input type="text" value={formData.keywords} onChange={e => setFormData({...formData, keywords: e.target.value})} className="mt-1 w-full border border-slate-300 rounded-md p-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">OG Image URL</label>
                <input type="url" value={formData.ogImage} onChange={e => setFormData({...formData, ogImage: e.target.value})} className="mt-1 w-full border border-slate-300 rounded-md p-2" />
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
                {editingId ? 'Update' : 'Save'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
