import { Mail, Phone, MapPin, Shield } from 'lucide-react';
const Footer = () => (
  <footer className="bg-slate-900 text-slate-300 py-16 px-6">
    <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
      <div>
        <h4 className="text-white font-bold text-xl mb-6">DigiVera Healthcare</h4>
        <p className="text-sm leading-relaxed mb-4">
          India's trusted healthcare staffing partner providing qualified nurses, medical support staff, and equipment.
        </p>
      </div>
      
      <div>
        <h4 className="text-white font-bold mb-6 text-lg">Contact Details</h4>
        <ul className="space-y-4">
          <li className="flex items-start gap-3">
            <MapPin className="text-digiTeal shrink-0" size={20} />
            <span>Noida, Uttar Pradesh, India</span>
          </li>
          <li className="flex items-center gap-3">
            <Phone className="text-digiTeal shrink-0" size={20} />
            <span>+91 9958795117</span>
          </li>
          <li className="flex items-center gap-3">
            <Mail className="text-digiTeal shrink-0" size={20} />
            <span>info@digivera.in </span>
          </li>
        </ul>
      </div>

      <div>
        <h4 className="text-white font-bold mb-6 text-lg">Compliance</h4>
        <p className="text-xs opacity-60">
          © 2026 DigiVera Healthcare Services LLP. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer