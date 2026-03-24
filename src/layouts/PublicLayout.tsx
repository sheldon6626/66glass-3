import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall, MessageCircle, MapPin, Mail } from 'lucide-react';
import ChatWidget from '../components/ChatWidget';
import SEOUpdater from '../components/SEOUpdater';

export default function PublicLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 flex flex-col">
      <SEOUpdater />
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                66
              </div>
              <span className="font-bold text-2xl tracking-tight text-slate-900">glass</span>
            </Link>
            
            <div className="hidden md:flex space-x-8 items-center">
              <Link to="/" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Home</Link>
              {isHome ? (
                <>
                  <a href="#products" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Products</a>
                  <a href="#about" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">About Factory</a>
                  <a href="#projects" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Projects</a>
                </>
              ) : (
                <>
                  <Link to="/#products" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Products</Link>
                  <Link to="/#about" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">About Factory</Link>
                  <Link to="/#projects" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Projects</Link>
                </>
              )}
              <Link to="/blog" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Blog</Link>
              <a href={isHome ? "#inquiry" : "/#inquiry"} className="bg-blue-600 text-white px-5 py-2.5 rounded-md font-medium hover:bg-blue-700 transition-colors">
                Get Quote
              </a>
            </div>

            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-slate-900 focus:outline-none"
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 shadow-lg">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-md">Home</Link>
              <a href={isHome ? "#products" : "/#products"} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-md">Products</a>
              <a href={isHome ? "#about" : "/#about"} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-md">About Factory</a>
              <a href={isHome ? "#projects" : "/#projects"} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-md">Projects</a>
              <Link to="/blog" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-md">Blog</Link>
              <a href={isHome ? "#inquiry" : "/#inquiry"} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-blue-600 font-medium hover:bg-blue-50 rounded-md">Get Quote</a>
            </div>
          </div>
        )}
      </nav>

      <main className="flex-grow pt-20">
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-sm">
                  66
                </div>
                <span className="font-bold text-xl tracking-tight text-white">glass</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Professional architectural glass manufacturer in China, providing high-quality tempered, laminated, and insulated glass for global projects.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href={isHome ? "#about" : "/#about"} className="text-slate-400 hover:text-white transition-colors text-sm">About Factory</a></li>
                <li><a href={isHome ? "#why-us" : "/#why-us"} className="text-slate-400 hover:text-white transition-colors text-sm">Why Choose Us</a></li>
                <li><a href={isHome ? "#projects" : "/#projects"} className="text-slate-400 hover:text-white transition-colors text-sm">Project Cases</a></li>
                <li><Link to="/blog" className="text-slate-400 hover:text-white transition-colors text-sm">Blog</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Products</h4>
              <ul className="space-y-3">
                <li><a href={isHome ? "#products" : "/#products"} className="text-slate-400 hover:text-white transition-colors text-sm">Tempered Glass</a></li>
                <li><a href={isHome ? "#products" : "/#products"} className="text-slate-400 hover:text-white transition-colors text-sm">Laminated Glass</a></li>
                <li><a href={isHome ? "#products" : "/#products"} className="text-slate-400 hover:text-white transition-colors text-sm">Insulated Glass</a></li>
                <li><a href={isHome ? "#products" : "/#products"} className="text-slate-400 hover:text-white transition-colors text-sm">Custom Glass</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <MapPin className="h-5 w-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-400 text-sm">Dongguan City, Guangdong Province, China</span>
                </li>
                <li className="flex items-center">
                  <PhoneCall className="h-5 w-5 text-blue-400 mr-3 flex-shrink-0" />
                  <a href="tel:+861234567890" className="text-slate-400 hover:text-white transition-colors text-sm">+86 123 456 7890</a>
                </li>
                <li className="flex items-center">
                  <MessageCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0" />
                  <a href="https://wa.me/1234567890" className="text-slate-400 hover:text-white transition-colors text-sm">WhatsApp Us</a>
                </li>
                <li className="flex items-center">
                  <Mail className="h-5 w-5 text-blue-400 mr-3 flex-shrink-0" />
                  <a href="mailto:sales@66glass.com" className="text-slate-400 hover:text-white transition-colors text-sm">sales@66glass.com</a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} 66glass (Kunxing Glass). All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/admin/login" className="text-slate-500 hover:text-white text-sm transition-colors">Admin Login</Link>
            </div>
          </div>
        </div>
      </footer>
      <ChatWidget />
    </div>
  );
}
