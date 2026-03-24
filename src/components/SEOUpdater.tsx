import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

export default function SEOUpdater() {
  const location = useLocation();

  useEffect(() => {
    const updateSEO = async () => {
      try {
        const q = query(
          collection(db, 'seo'),
          where('page', '==', location.pathname)
        );
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
          const seoData = querySnapshot.docs[0].data();
          
          if (seoData.title) {
            document.title = seoData.title;
          }
          
          if (seoData.description) {
            let metaDesc = document.querySelector('meta[name="description"]');
            if (!metaDesc) {
              metaDesc = document.createElement('meta');
              metaDesc.setAttribute('name', 'description');
              document.head.appendChild(metaDesc);
            }
            metaDesc.setAttribute('content', seoData.description);
          }
          
          if (seoData.keywords && seoData.keywords.length > 0) {
            let metaKeywords = document.querySelector('meta[name="keywords"]');
            if (!metaKeywords) {
              metaKeywords = document.createElement('meta');
              metaKeywords.setAttribute('name', 'keywords');
              document.head.appendChild(metaKeywords);
            }
            metaKeywords.setAttribute('content', seoData.keywords.join(', '));
          }
        }
      } catch (error) {
        console.error('Error fetching SEO data:', error);
      }
    };

    // Only run for public routes (not admin)
    if (!location.pathname.startsWith('/admin')) {
      updateSEO();
    }
  }, [location.pathname]);

  return null;
}
