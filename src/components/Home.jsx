import React from 'react';
import { ChevronRight } from 'lucide-react';

const Home = () => {
  const stats = [
    { label: 'Medical Professionals', val: '500+' },
    { label: 'Partner Hospitals', val: '120+' },
    { label: 'Years Experience', val: '10+' },
    { label: 'Cities Covered', val: '15+' }
  ];

  return (
    <div className="relative">
      {/* Hero Section with Background Image */}
      <div className="relative min-h-[600px] flex items-center justify-center text-white px-6">
        {/* Background Image Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80')`,
          }}
        >
          {/* Blue Tint Overlay to match image */}
          <div className="absolute inset-0 bg-blue-900/60 backdrop-blur-[2px]"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl text-center">
          <span className="inline-block bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-6 border border-white/30">
            India's Trusted Healthcare Staffing Partner
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Reliable Healthcare Staff, When You Need Them Most
          </h1>
          <p className="text-lg md:text-xl opacity-90 mb-10 max-w-3xl mx-auto leading-relaxed">
            DigiVera Healthcare Services provides qualified nurses, medical support staff, and equipment to hospitals and healthcare institutions across India.
          </p>
          <button className="border-2 border-white text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-blue-900 transition-all duration-300">
            Request Staff
          </button>
        </div>
      </div>

      {/* Floating Stats Grid */}
      <div className="max-w-6xl mx-auto px-6 -mt-20 relative z-20 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center transform hover:-translate-y-2 transition-transform duration-300">
              <p className="text-5xl font-extrabold text-blue-600 mb-2">{stat.val}</p>
              <p className="text-slate-500 font-medium text-lg">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;