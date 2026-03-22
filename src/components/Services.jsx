import React from 'react';
import { Users, HeartPulse, Stethoscope, Syringe, Bed, UserCheck } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Nursing Staff",
      icon: <Users className="w-8 h-8 text-white" />,
      iconBg: "bg-blue-500",
      desc: "Qualified nurses for all departments - general wards, OPD, and speciality care."
    },
    {
      title: "ICU & Emergency",
      icon: <HeartPulse className="w-8 h-8 text-white" />,
      iconBg: "bg-cyan-500",
      desc: "Trained critical care staff for ICU, CCU, NICU, and emergency departments."
    },
    {
      title: "Medical Coordinators",
      icon: <Stethoscope className="w-8 h-8 text-white" />,
      iconBg: "bg-blue-500",
      desc: "Patient care coordinators and medical operations support staff."
    },
    {
      title: "Medical Equipment",
      icon: <Syringe className="w-8 h-8 text-white" />,
      iconBg: "bg-cyan-500",
      desc: "Supply of essential medical equipment and consumables to hospitals."
    },
    {
      title: "Ward Boys & Attendants",
      icon: <Bed className="w-8 h-8 text-white" />,
      iconBg: "bg-blue-500",
      desc: "Reliable ward boys, patient attendants, and hospital support staff."
    },
    {
      title: "Manpower Outsourcing",
      icon: <UserCheck className="w-8 h-8 text-white" />,
      iconBg: "bg-cyan-500",
      desc: "End-to-end hospital manpower outsourcing and managed staffing solutions."
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Our Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition">
              <div className={`${item.iconBg} w-14 h-14 rounded-lg flex items-center justify-center mb-4`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;