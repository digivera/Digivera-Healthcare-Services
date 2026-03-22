import React from 'react';
import { Target, Eye, ShieldCheck } from 'lucide-react';

const AboutUs = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-blue-900 text-sm font-bold uppercase tracking-widest mb-2">About Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900">
              Modern Healthcare Support for a Digital Age
            </h3>
            <p className="text-slate-600 mb-4 leading-relaxed">
              DigiVera Healthcare Services LLP is a modern healthcare support organization committed to delivering 
              <strong> skilled manpower and smart operational solutions</strong> to hospitals, clinics, and healthcare institutions[cite: 7].
            </p>
            <p className="text-slate-600 leading-relaxed">
              By combining trained professionals with technology-driven systems, we help healthcare providers streamline operations, 
              maintain compliance, and focus on delivering high-quality patient care[cite: 8].
            </p>
          </div>
          <div className="bg-slate-50 p-8 rounded-2xl border-l-4 border-digiTeal shadow-sm">
            <h4 className="text-xl font-bold mb-4 text-blue-900 flex items-center gap-2">
              <ShieldCheck className="text-digiTeal" /> Our Foundation
            </h4>
            <p className="text-slate-700 italic">
              "Our foundation is built on reliability, quality, scalability, and trust, making us a dependable partner in the healthcare ecosystem." [cite: 9]
            </p>
          </div>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-10 bg-blue-900 text-white rounded-3xl relative overflow-hidden">
            <Eye className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10" />
            <h4 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <Eye className="text-digiTeal" /> Our Vision
            </h4>
            <p className="opacity-90 leading-relaxed">
              To be a trusted leader in healthcare support services, delivering innovative workforce and technology solutions 
              that elevate patient care and operational excellence[cite: 59, 60].
            </p>
          </div>

          <div className="p-10 bg-digiTeal text-white rounded-3xl relative overflow-hidden">
            <Target className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10" />
            <h4 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <Target className="text-blue-900" /> Our Mission
            </h4>
            <p className="opacity-90 leading-relaxed">
              To empower healthcare providers with reliable manpower and smart solutions, enabling them to focus on 
              delivering exceptional patient outcomes[cite: 61, 62].
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;