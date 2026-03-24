import { useState } from 'react';
import { motion } from 'motion/react';
import ChatWidget from './components/ChatWidget';
import { 
  PhoneCall, 
  MessageCircle, 
  CheckCircle2, 
  ChevronRight, 
  Factory, 
  Ruler, 
  Package, 
  Ship, 
  Microscope, 
  Zap,
  Menu,
  X,
  Award,
  ShieldCheck,
  Globe,
  Mail,
  MapPin
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                66
              </div>
              <span className="font-bold text-2xl tracking-tight text-slate-900">glass</span>
            </div>
            
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#products" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Products</a>
              <a href="#about" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">About Factory</a>
              <a href="#why-us" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Why Us</a>
              <a href="#projects" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Projects</a>
              <a href="#inquiry" className="bg-blue-600 text-white px-5 py-2.5 rounded-md font-medium hover:bg-blue-700 transition-colors">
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
              <a href="#products" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-md">Products</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-md">About Factory</a>
              <a href="#why-us" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-md">Why Us</a>
              <a href="#projects" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-md">Projects</a>
              <a href="#inquiry" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-blue-600 font-medium hover:bg-blue-50 rounded-md">Get Quote</a>
            </div>
          </div>
        )}
      </nav>

      <main>
        {/* 1. HERO SECTION */}
        <section className="relative pt-20 pb-32 lg:pt-48 lg:pb-48 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80" 
              alt="Modern glass building facade" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-slate-900/70 mix-blend-multiply"></div>
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
                Professional Architectural Glass Manufacturer in China
              </h1>
              <p className="text-xl text-slate-200 mb-10 max-w-2xl leading-relaxed">
                Tempered, Laminated, Insulated & Custom Glass for Global Projects. High-quality solutions tailored to your architectural needs.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                <a href="#inquiry" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30">
                  Get a Free Quote
                  <ChevronRight className="ml-2 h-5 w-5" />
                </a>
                <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" aria-label="Contact us on WhatsApp" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-md text-white bg-green-500 hover:bg-green-600 transition-colors shadow-lg shadow-green-500/30">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp Us
                </a>
              </div>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 text-sm font-medium text-slate-300">
                <div className="flex items-center">
                  <Award className="h-5 w-5 text-blue-400 mr-2" />
                  CE / ISO Certified
                </div>
                <div className="flex items-center">
                  <Globe className="h-5 w-5 text-blue-400 mr-2" />
                  10+ Years Export Experience
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 text-blue-400 mr-2" />
                  OEM & Custom Sizes
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. PRODUCT CATEGORY SECTION */}
        <section id="products" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">Our Glass Products</h2>
              <p className="text-lg text-slate-600">Comprehensive architectural glass solutions manufactured to international standards.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: 'Tempered Glass', image: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&q=80', desc: 'High strength safety glass for facades and doors.' },
                { name: 'Laminated Glass', image: 'https://images.unsplash.com/photo-1541888078-0282121e4d33?auto=format&fit=crop&q=80', desc: 'Shatterproof glass for railings, skylights, and security.' },
                { name: 'Insulated Glass', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80', desc: 'Energy-efficient double/triple glazing for windows.' },
                { name: 'Curved Glass', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80', desc: 'Custom bent glass for unique architectural designs.' },
                { name: 'Decorative Glass', image: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&q=80', desc: 'Frosted, tinted, and printed glass for interiors.' },
                { name: 'Safety Glass', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80', desc: 'Impact-resistant glass for high-traffic areas.' },
              ].map((product, idx) => (
                <motion.a 
                  href="#inquiry" 
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
                >
                  <div className="aspect-w-16 aspect-h-10 relative overflow-hidden h-64">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                    <div className="absolute bottom-0 left-0 p-6">
                      <h3 className="text-xl font-bold text-white mb-2 flex items-center">
                        {product.name}
                        <ChevronRight className="ml-2 h-5 w-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </h3>
                      <p className="text-slate-200 text-sm line-clamp-2">{product.desc}</p>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* 3. ABOUT FACTORY */}
        <section id="about" className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              <div className="mb-12 lg:mb-0 relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1565610222536-ce12550520ab?auto=format&fit=crop&q=80" 
                    alt="66glass Factory Interior" 
                    className="w-full h-[500px] object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl"></div>
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-blue-50 rounded-2xl -z-10"></div>
                <div className="absolute -top-6 -left-6 w-48 h-48 bg-slate-50 rounded-2xl -z-10"></div>
              </div>
              
              <div>
                <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-6">About 66glass (Kunxing Glass)</h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  As a leading architectural glass manufacturer in China, we specialize in producing premium glass products for commercial and residential projects worldwide. Our state-of-the-art facility ensures precision and quality in every pane.
                </p>
                
                <ul className="space-y-5 mb-10">
                  {[
                    '10+ years manufacturing experience',
                    'Advanced tempering & laminating lines',
                    'Export to 30+ countries globally',
                    'Strict quality control at every stage'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <div className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center mt-0.5">
                        <CheckCircle2 className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="ml-3 text-slate-700 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <a href="#inquiry" className="inline-flex items-center px-6 py-3 border border-slate-300 shadow-sm text-base font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 transition-colors">
                  View Factory Details
                  <ChevronRight className="ml-2 -mr-1 h-5 w-5 text-slate-400" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 4. WHY CHOOSE US */}
        <section id="why-us" className="py-24 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold sm:text-4xl mb-4">Why Choose Us</h2>
              <p className="text-lg text-slate-400">Partner with a manufacturer that prioritizes quality, efficiency, and reliability.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {[
                { icon: Factory, title: 'Factory Direct Price', desc: 'Eliminate middlemen and get competitive pricing directly from the source.' },
                { icon: Ruler, title: 'Custom Sizes & OEM', desc: 'Tailored glass solutions cut, shaped, and finished to your exact specifications.' },
                { icon: Package, title: 'Safe Export Packaging', desc: 'Strong plywood crates and steel banding ensure your glass arrives intact.' },
                { icon: Ship, title: 'Global Shipping Experience', desc: 'Expert logistics handling for seamless delivery to over 30 countries.' },
                { icon: Microscope, title: 'Strict Quality Inspection', desc: 'Rigorous testing for strength, clarity, and durability before shipment.' },
                { icon: Zap, title: 'Fast Delivery', desc: 'Optimized production lines guarantee quick turnaround times for urgent projects.' },
              ].map((feature, idx) => (
                <div key={idx} className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors">
                  <div className="h-14 w-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6">
                    <feature.icon className="h-7 w-7 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. PROJECT CASES */}
        <section id="projects" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">Global Project Cases</h2>
                <p className="text-lg text-slate-600">See how our glass solutions are transforming architecture around the world.</p>
              </div>
              <a href="#inquiry" className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700">
                Discuss Your Project <ChevronRight className="ml-1 h-5 w-5" />
              </a>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: 'Building Facade', country: 'USA', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80' },
                { title: 'Glass Railings', country: 'Australia', image: 'https://images.unsplash.com/photo-1600566753086-00f18efc2065?auto=format&fit=crop&q=80' },
                { title: 'Shower Rooms', country: 'UAE', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80' },
                { title: 'Office Partitions', country: 'UK', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80' },
              ].map((project, idx) => (
                <div key={idx} className="group relative rounded-2xl overflow-hidden shadow-md h-80">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-80"></div>
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-200 border border-blue-500/30">
                          <MapPin className="mr-1.5 h-3 w-3" />
                          {project.country}
                        </span>
                      </div>
                      <div className="h-10 w-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-4 group-hover:translate-x-0 duration-300">
                        <ChevronRight className="h-5 w-5 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CERTIFICATIONS */}
        <section className="py-16 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-8">
              Compliant with international architectural standards
            </p>
            <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-10 w-10 text-slate-800" />
                <span className="text-2xl font-bold text-slate-800">CE</span>
              </div>
              <div className="flex items-center gap-3">
                <Award className="h-10 w-10 text-slate-800" />
                <span className="text-2xl font-bold text-slate-800">ISO 9001</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-10 w-10 text-slate-800" />
                <span className="text-2xl font-bold text-slate-800">SGCC</span>
              </div>
            </div>
          </div>
        </section>

        {/* 7. INQUIRY SECTION */}
        <section id="inquiry" className="py-24 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="p-8 sm:p-12">
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">Get Your Glass Solution & Quote Within 12 Hours</h2>
                  <p className="text-lg text-slate-600">Fill out the form below and our sales engineers will contact you shortly.</p>
                </div>
                
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                      <input type="text" id="name" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-shadow outline-none" placeholder="John Doe" required />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                      <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-shadow outline-none" placeholder="john@company.com" required />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label htmlFor="product" className="block text-sm font-medium text-slate-700 mb-2">Product Type</label>
                      <select id="product" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-shadow outline-none bg-white">
                        <option>Tempered Glass</option>
                        <option>Laminated Glass</option>
                        <option>Insulated Glass</option>
                        <option>Curved Glass</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="size" className="block text-sm font-medium text-slate-700 mb-2">Size / Dimensions</label>
                      <input type="text" id="size" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-shadow outline-none" placeholder="e.g. 2000x1500mm" />
                    </div>
                    <div>
                      <label htmlFor="quantity" className="block text-sm font-medium text-slate-700 mb-2">Quantity</label>
                      <input type="text" id="quantity" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-shadow outline-none" placeholder="e.g. 100 sq.m" />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Project Details / Message *</label>
                    <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-shadow outline-none resize-none" placeholder="Please describe your project requirements, thickness, color, etc." required></textarea>
                  </div>
                  
                  <div className="pt-2">
                    <button type="submit" className="w-full flex justify-center py-4 px-8 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 transition-colors">
                      Send Inquiry
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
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
                <li><a href="#about" className="text-slate-400 hover:text-white transition-colors text-sm">About Factory</a></li>
                <li><a href="#why-us" className="text-slate-400 hover:text-white transition-colors text-sm">Why Choose Us</a></li>
                <li><a href="#projects" className="text-slate-400 hover:text-white transition-colors text-sm">Project Cases</a></li>
                <li><a href="#inquiry" className="text-slate-400 hover:text-white transition-colors text-sm">Request a Quote</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Products</h4>
              <ul className="space-y-3">
                <li><a href="#products" className="text-slate-400 hover:text-white transition-colors text-sm">Tempered Glass</a></li>
                <li><a href="#products" className="text-slate-400 hover:text-white transition-colors text-sm">Laminated Glass</a></li>
                <li><a href="#products" className="text-slate-400 hover:text-white transition-colors text-sm">Insulated Glass</a></li>
                <li><a href="#products" className="text-slate-400 hover:text-white transition-colors text-sm">Custom Glass</a></li>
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
              <a href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
      <ChatWidget />
    </div>
  );
}
