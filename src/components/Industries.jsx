import React from 'react';
import { Building2, PlusSquare, Stethoscope, Briefcase, Factory, Home } from 'lucide-react';

const Industries = () => {
  const sectors = [
    { title: "Hospitals", icon: <Building2 className="text-blue-600" size={32} /> },
    { title: "Nursing Homes", icon: <PlusSquare className="text-blue-600" size={32} /> },
    { title: "Clinics", icon: <Stethoscope className="text-blue-600" size={32} /> },
    { title: "Corporate Healthcare", icon: <Briefcase className="text-blue-600" size={32} /> },
    { title: "Pharma Companies", icon: <Factory className="text-blue-600" size={32} /> },
    { title: "Home Healthcare", icon: <Home className="text-blue-600" size={32} /> },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-blue-500 font-bold text-xs uppercase tracking-widest">Industries</span>
          <h2 className="text-4xl font-extrabold text-slate-900 mt-2 mb-4">Industries We Serve</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            We partner with healthcare institutions of all sizes across India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {sectors.map((sector, index) => (
            <div 
              key={index} 
              className="bg-slate-50/50 p-10 rounded-2xl border border-slate-100 flex flex-col items-center text-center gap-4 hover:bg-white hover:shadow-xl hover:border-blue-100 transition-all duration-300 group"
            >
              <div className="bg-blue-50 p-6 rounded-full group-hover:bg-blue-100 transition-colors">
                {sector.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800">{sector.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;