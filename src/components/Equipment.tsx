import { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Star, Zap, Ruler, Award, Dumbbell } from 'lucide-react';
import { EQUIPMENT_SPECS, IMAGES } from '../data';

export default function Equipment() {
  const [selectedEqId, setSelectedEqId] = useState(EQUIPMENT_SPECS[0].id);
  const activeEq = EQUIPMENT_SPECS.find((eq) => eq.id === selectedEqId) || EQUIPMENT_SPECS[0];

  return (
    <section id="equipment" className="relative py-24 bg-luxury-dark overflow-hidden border-t border-white/5">
      {/* Background spot overlays */}
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-neon-green/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green font-semibold">
            MILITARY GRADED DESIGN
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase text-white mt-3 tracking-tight">
            PREMIUM GEAR <span className="text-neon-green text-glow">SHOWCASE</span>
          </h2>
          <p className="mt-4 text-gray-400 font-sans text-sm sm:text-base font-light">
            We support your safety with the world's most premium fitness engineering. CrossFit Studio imports 100% genuine machinery from Rogue, Concept2, and Assault Fitness.
          </p>
        </div>

        {/* Interactive Showcase Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Column 1: Interactive Selection Buttons & Specifications Sheet */}
          <div className="col-span-1 lg:col-span-4 space-y-4">
            <span className="block font-mono text-[10px] tracking-widest text-gray-500 uppercase font-bold mb-2">
              SELECT MACHINERY SPECIFICATION
            </span>

            {/* Quick selector buttons */}
            <div className="flex flex-col gap-2.5">
              {EQUIPMENT_SPECS.map((eq) => (
                <button
                  key={eq.id}
                  onClick={() => setSelectedEqId(eq.id)}
                  className={`cursor-pointer text-left p-4 rounded-xl border transition-all duration-300 relative overflow-hidden ${
                    selectedEqId === eq.id
                      ? 'bg-neon-green/5 border-neon-green text-white box-glow'
                      : 'bg-white/[0.01] border-white/10 hover:border-white/20 text-gray-400 hover:text-white'
                  }`}
                >
                  <span className="block text-[8px] font-mono tracking-wider uppercase text-emerald-400">
                    {eq.brand}
                  </span>
                  <span className="block font-display font-bold text-sm uppercase mt-0.5">
                    {eq.name.split(' ').slice(0, 3).join(' ')}
                  </span>
                  
                  {/* Small neon accent bar */}
                  {selectedEqId === eq.id && (
                    <div className="absolute right-0 top-0 bottom-0 w-1 bg-neon-green"></div>
                  )}
                </button>
              ))}
            </div>

            {/* Dynamic Quote Box */}
            <div className="p-5 rounded-2xl bg-white/[0.01] border border-white/5 space-y-3 mt-6">
              <div className="flex items-center gap-1.5 text-xs font-mono text-neon-green">
                <ShieldCheck className="h-4 w-4" />
                <span>100% IMPORTED ACCREDITATION</span>
              </div>
              <p className="font-sans text-[11px] text-gray-400 leading-relaxed font-light">
                All barbells, safety straps, metric fans, and frame anchors undergo deep bi-weekly torque verification checks by Coach Rajeev to maintain top industrial safety levels in Patna.
              </p>
            </div>
          </div>

          {/* Column 2: Full details of the Active selected machine with Specs Checklist */}
          <div className="col-span-1 lg:col-span-4 rounded-2xl bg-white/[0.02] border border-white/5 p-6 space-y-6 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[9px] text-gray-300 uppercase">
                  {activeEq.brand}
                </span>
                <span className="flex items-center gap-0.5 font-mono text-[10px] text-yellow-400">
                  <Star className="h-3 w-3 fill-current" />
                  {activeEq.rating.split(' ')[0]}
                </span>
              </div>

              <h3 className="font-display font-bold text-xl uppercase mt-4 text-white">
                {activeEq.name}
              </h3>
              
              <span className="block font-mono text-[10.5px] text-neon-green font-semibold mt-1">
                {activeEq.category}
              </span>

              <p className="font-sans text-xs text-gray-400 mt-3 font-light leading-relaxed">
                {activeEq.description}
              </p>

              {/* Technical Specifications Checklist */}
              <div className="space-y-2 mt-6">
                <span className="block font-mono text-[9px] text-gray-500 uppercase tracking-widest font-bold">
                  MACHINERY ACCENTS
                </span>
                {activeEq.specs.map((spec, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs font-sans text-gray-300">
                    <span className="h-4 w-4 rounded bg-neon-green/10 border border-neon-green/30 text-neon-green text-[9px] font-bold flex items-center justify-center mt-0.5 flex-shrink-0">
                      ✓
                    </span>
                    <span className="text-[11px] leading-tight">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="#contact"
              className="cursor-pointer text-center w-full bg-white/5 hover:bg-neon-green border border-white/10 hover:border-neon-green text-white hover:text-black font-display font-semibold py-3.5 text-xs tracking-wider uppercase rounded-xl transition-all duration-300 mt-6"
            >
              Request Spec Tour
            </a>
          </div>

          {/* Column 3: Beautiful visual graphics card (loading our generated equipment asset) */}
          <div className="col-span-1 lg:col-span-4 relative rounded-2xl overflow-hidden aspect-square lg:aspect-auto lg:h-[430px] border border-white/5 shadow-2xl">
            <img
              src={IMAGES.gymEquipment}
              alt="Luxury Gym Equipment Showcase"
              className="w-full h-full object-cover object-center scale-102 hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            {/* Cinematic shadows */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent"></div>
            
            {/* Brand overlay sticker */}
            <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl glass-panel-neon">
              <span className="font-mono text-[9px] uppercase tracking-widest text-neon-green font-extrabold flex items-center gap-1.5 animate-pulse">
                <Zap className="h-3.5 w-3.5 fill-current" />
                ACTIVE DEALS ONLY
              </span>
              <p className="font-display font-bold text-sm text-white uppercase mt-1">
                Experience Genuine USA Rogue Rig Racks
              </p>
              <p className="font-sans text-[10px] text-gray-400 mt-0.5">
                Exclusively compiled inside CrossFit Studio Patna!
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
