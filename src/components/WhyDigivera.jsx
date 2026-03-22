import React from 'react';
import { ShieldCheck, Clock, Award, Zap, Search, Globe } from 'lucide-react';

const WhyDigivera = () => {
  const features = [
    {
      title: "Verified Professionals",
      desc: "All staff undergo thorough background checks and credential verification.",
      icon: <ShieldCheck className="text-teal-500" size={24} />,
    },
    {
      title: "24/7 Availability",
      desc: "Round-the-clock staffing support for emergency and regular requirements.",
      icon: <Clock className="text-teal-500" size={24} />,
    },
    {
      title: "Industry Compliance",
      desc: "Fully compliant with healthcare regulations and labour laws.",
      icon: <Award className="text-teal-500" size={24} />,
    },
    {
      title: "Quick Deployment",
      desc: "Rapid deployment of trained staff within 24–48 hours.",
      icon: <Zap className="text-teal-500" size={24} />,
    },
    {
      title: "Quality Assurance",
      desc: "Continuous performance monitoring and quality reviews.",
      icon: <Search className="text-teal-500" size={24} />,
    },
    {
      title: "Pan-India Reach",
      desc: "Serving hospitals and healthcare facilities across major Indian cities.",
      icon: <Globe className="text-teal-500" size={24} />,
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-bold text-xs uppercase tracking-widest">Why Digivera</span>
          <h2 className="text-4xl font-extrabold text-slate-900 mt-2 mb-4">Why Choose Us</h2>
          <p className="text-slate-500 text-lg">
            Trusted by 120+ hospitals, we bring reliability, speed, and quality to healthcare staffing in India.
          </p>
        </div>

        <div className="grid gap-4">
          {features.map((item, index) => (
            <div 
              key={index} 
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-6 hover:shadow-md transition-shadow"
            >
              <div className="bg-teal-50 p-3 rounded-xl shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                <p className="text-slate-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyDigivera;