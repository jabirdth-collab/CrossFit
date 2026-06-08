import { Dumbbell, MapPin, Phone, Mail, Clock, ShieldCheck, Heart } from 'lucide-react';
import { CONTACT_DETAILS } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#030303] text-gray-500 text-xs py-16 border-t border-white/5 relative overflow-hidden">
      
      {/* Visual background lights */}
      <div className="absolute right-0 bottom-0 w-64 h-64 bg-neon-green/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Logo & Slogan Column */}
          <div className="space-y-4">
            <a href="#" className="flex items-center gap-2 group">
              <div className="bg-neon-green text-black p-1.5 rounded-lg flex items-center justify-center">
                <Dumbbell className="h-5 w-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="font-display font-bold text-lg tracking-wider text-white">
                  CROSS<span className="text-neon-green">FIT</span>
                </span>
                <span className="block text-[8px] font-mono tracking-[0.25em] text-gray-400">STUDIO • PATNA</span>
              </div>
            </a>
            <p className="font-sans font-light text-gray-400 text-[11px] leading-relaxed">
              Patna's first premium CrossFit-affiliated facility scaling fitness and high-intensity athletics output safely for over 10 years.
            </p>
            <div className="inline-flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded text-[9.5px] font-mono text-neon-green border border-white/5">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>4.8★ Top Rated Box</span>
            </div>
          </div>

          {/* Quick Anchor Links Column */}
          <div>
            <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-4">
              CHANNELS
            </h4>
            <ul className="space-y-2 font-sans font-light">
              <li><a href="#why-choose" className="hover:text-neon-green transition-colors">Why Choose Us</a></li>
              <li><a href="#programs" className="hover:text-neon-green transition-colors">Our Programs</a></li>
              <li><a href="#transformations" className="hover:text-neon-green transition-colors">Mutations Diary</a></li>
              <li><a href="#equipment" className="hover:text-neon-green transition-colors">Imported Gear Specs</a></li>
              <li><a href="#trainers" className="hover:text-neon-green transition-colors">Certified Trainers</a></li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="space-y-3">
            <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-4">
              CONTACT DIAL
            </h4>
            <div className="flex items-start gap-2 max-w-xs font-sans text-gray-400 font-light text-[11px]">
              <MapPin className="h-4 w-4 text-neon-green flex-shrink-0 mt-0.5" />
              <span>Patliputra golambar Kurji road, Patliputra, Patna, Bihar 800013</span>
            </div>
            <a href={`tel:${CONTACT_DETAILS.phone}`} className="flex items-center gap-2 text-[11px] font-mono text-white hover:text-neon-green transition-colors">
              <Phone className="h-3.5 w-3.5 text-neon-green" />
              {CONTACT_DETAILS.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACT_DETAILS.email}`} className="flex items-center gap-2 text-[11px] font-mono text-white hover:text-neon-green transition-colors">
              <Mail className="h-3.5 w-3.5 text-neon-green" />
              {CONTACT_DETAILS.email}
            </a>
          </div>

          {/* Business Timings column */}
          <div>
            <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-4">
              OPERATION TIMINGS
            </h4>
            <div className="space-y-2 text-[11px] font-sans font-light">
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span className="text-gray-400">Monday - Saturday:</span>
                <span className="text-white font-mono">5 AM - 10 PM</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span className="text-gray-400">Sundays (WOD):</span>
                <span className="text-white font-mono">7 AM - 12 PM</span>
              </div>
              <p className="text-[10px] text-gray-500 italic mt-2 leading-relaxed">
                *Booking required for special guest athletes during Sunday open-mat.
              </p>
            </div>
          </div>

        </div>

        {/* Brand Copyright Bar footer bottom */}
        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[9px] text-gray-600">
          <div>
            &copy; {currentYear} CrossFit Studio Patna. All Rights Reserved. Crafted with Premium Modern Standards.
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-neon-green uppercase font-bold">CROSSFIT BOX ID : PAT-800013</span>
            <span>•</span>
            <span className="flex items-center gap-0.5">
              Made with <Heart className="h-2.5 w-2.5 text-red-500 fill-current" /> in Bihar
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
