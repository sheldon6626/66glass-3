import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase';
import { Plus, Trash2, X } from 'lucide-react';

export default function ImagesAdmin() {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    url: '',
    altText: '',
    category: ''
  });

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'images'));
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setImages(data);
    } catch (error) {
      console.error('Error fetching images:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'images'), {
        ...formData,
        uploadedAt: serverTimestamp()
      });
      
      setIsModalOpen(false);
      setFormData({ url: '', altText: '', category: '' });
      fetchImages();
    } catch (error) {
      console.error('Error saving image:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this image record?')) {
      try {
        await deleteDoc(doc(db, 'images', id));
        fetchImages();
      } catch (error) {
        console.error('Error deleting image:', error);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Image Gallery Management</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" /> Add Image
        </button>
      </div>

      {loading ? (
        <div className="text-center py-10">Loading...</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {images.map((image) => (
            <div key={image.id} className="relative group bg-white rounded-lg overflow-hidden border border-slate-200 shadow-sm">
              <div className="aspect-w-1 aspect-h-1 w-full bg-slate-100">
                <img src={image.url} alt={image.altText} className="w-full h-40 object-cover" />
              </div>
              <div className="p-3">
                <p className="text-xs font-medium text-slate-900 truncate" title={image.altText}>{image.altText || 'No alt text'}</p>
                <p className="text-xs text-slate-500 truncate">{image.category || 'Uncategorized'}</p>
              </div>
              <button 
                onClick={() => handleDelete(image.id)}
                className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          {images.length === 0 && (
            <div className="col-span-full text-center py-10 text-slate-500 bg-white rounded-lg border border-slate-200">
              No images found in the gallery.
            </div>
          )}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Add Image Record</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Image URL</label>
                <input type="url" required value={formData.url} onChange={e => setFormData({...formData, url: e.target.value})} className="mt-1 w-full border border-slate-300 rounded-md p-2" placeholder="https://..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Alt Text</label>
                <input type="text" required value={formData.altText} onChange={e => setFormData({...formData, altText: e.target.value})} className="mt-1 w-full border border-slate-300 rounded-md p-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Category</label>
                <input type="text" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="mt-1 w-full border border-slate-300 rounded-md p-2" placeholder="e.g. Products, Factory, Projects" />
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
                Save Image
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
