
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ServiceCard from './components/ServiceCard';
import PrintAdvisor from './components/PrintAdvisor';
import { PRINT_SERVICES } from './constants.tsx';
import { ServiceCategory } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ServiceCategory | 'All'>('All');

  const filteredServices = activeTab === 'All' 
    ? PRINT_SERVICES 
    : PRINT_SERVICES.filter(s => s.category === activeTab);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-blue-50 rounded-bl-[100px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest text-blue-600 uppercase bg-blue-100 rounded-full">
                Global Printing Excellence
              </span>
              <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-[1.1] mb-8">
                Your Ideas, <br/>
                <span className="text-blue-600">Perfectly Printed.</span>
              </h1>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
                From luxury business cards to industrial banners, Digital Globe delivers 
                world-class printing solutions powered by precision technology and 
                premium materials.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#services" className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                  Browse Services
                </a>
                <a href="#advisor" className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-200 font-bold rounded-2xl hover:bg-gray-50 transition-all">
                  AI Print Advisor
                </a>
              </div>
              
              <div className="mt-12 flex items-center gap-8">
                <div>
                  <div className="text-3xl font-bold text-gray-900">15k+</div>
                  <div className="text-gray-500 font-medium">Happy Clients</div>
                </div>
                <div className="w-px h-10 bg-gray-200"></div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">24h</div>
                  <div className="text-gray-500 font-medium">Turnaround</div>
                </div>
                <div className="w-px h-10 bg-gray-200"></div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">99.9%</div>
                  <div className="text-gray-500 font-medium">Quality Rating</div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 relative">
              <img 
                src="https://picsum.photos/seed/printing-hero/1200/1000" 
                alt="Printing Press" 
                className="rounded-3xl shadow-2xl z-10 relative object-cover w-full h-[500px]"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 flex items-center gap-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Quality Guaranteed</p>
                  <p className="text-xs text-gray-500">ISO 9001 Certified Printing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Our Core Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Explore our comprehensive range of printing technologies designed to 
              bring your vision to life with vibrant colors and unmatched clarity.
            </p>
          </div>

          {/* Filtering */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {['All', ...Object.values(ServiceCategory)].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-6 py-2.5 rounded-full font-bold transition-all ${
                  activeTab === tab 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Service Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <PrintAdvisor />

      {/* About / Quality Section */}
      <section id="about" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900 rounded-[3rem] overflow-hidden text-white flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 lg:p-20">
              <h2 className="text-4xl lg:text-5xl font-bold mb-8">Precision. Speed. <br/>Scalability.</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-blue-600/20 rounded-2xl flex items-center justify-center shrink-0">
                    <span className="text-2xl text-blue-400">01</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">High-End Machinery</h4>
                    <p className="text-gray-400">We use the latest Heidelberg and HP Indigo technology for crisp, consistent results across all formats.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-blue-600/20 rounded-2xl flex items-center justify-center shrink-0">
                    <span className="text-2xl text-blue-400">02</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Eco-Friendly Inks</h4>
                    <p className="text-gray-400">Our soy-based and water-soluble inks provide brilliant colors while minimizing environmental footprint.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-blue-600/20 rounded-2xl flex items-center justify-center shrink-0">
                    <span className="text-2xl text-blue-400">03</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Dedicated Support</h4>
                    <p className="text-gray-400">Our design experts review every file to ensure your final product is nothing short of perfect.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative min-h-[400px]">
              <img 
                src="https://picsum.photos/seed/printing-factory/1000/1000" 
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-50"
                alt="Facility"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">D</span>
                </div>
                <span className="text-xl font-bold tracking-tight text-gray-900">DIGITAL<span className="text-blue-600">GLOBE</span></span>
              </div>
              <p className="text-gray-500 max-w-sm mb-8">
                Your global partner for high-quality printing solutions. From small business needs to large corporate branding, we deliver excellence at scale.
              </p>
              <div className="flex gap-4">
                {['facebook', 'instagram', 'linkedin', 'twitter'].map(social => (
                  <div key={social} className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all cursor-pointer">
                    <span className="sr-only">{social}</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h5 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Services</h5>
              <ul className="space-y-4 text-gray-500">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Digital Printing</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Offset Solutions</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Sublimation Art</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Security Printing</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Contact</h5>
              <ul className="space-y-4 text-gray-500">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600">📍</span>
                  123 Printing Blvd, <br/>Creative District, NY 10001
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-blue-600">📞</span>
                  +1 (555) 123-4567
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-blue-600">✉️</span>
                  hello@digitalglobe.com
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>© 2024 Digital Globe Printing. All rights reserved.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-gray-900">Privacy Policy</a>
              <a href="#" className="hover:text-gray-900">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
