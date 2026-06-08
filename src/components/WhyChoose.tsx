import React from 'react';
import { motion } from 'motion/react';
import { Star, Dumbbell, ShieldCheck, Activity, Clock, Layers } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data';

// Custom mapper for the dynamic Lucide icons to avoid bundle compile issues
const iconMap: { [key: string]: React.ComponentType<any> } = {
  Boxes: Layers,
  Star: Star,
  Dumbbell: Dumbbell,
  ShieldCheck: ShieldCheck,
  Activity: Activity,
  Clock: Clock,
};

export default function WhyChoose() {
  return (
    <section id="why-choose" className="relative py-24 bg-black overflow-hidden border-t border-white/5">
      {/* Background soft lighting effects */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-neon-green/5 rounded-full blur-[100px] z-0"></div>
      <div className="absolute left-0 top-1/3 w-72 h-72 bg-white/5 rounded-full blur-[120px] z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green font-semibold">
            THE BEST IN PATNA
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase text-white mt-3 tracking-tight">
            WHY CROSS FIT STUDIO IS <br className="hidden sm:inline" />
            THE <span className="text-neon-green text-glow">ULTIMATE CHOICE</span>
          </h2>
          <p className="mt-4 text-gray-400 font-sans text-sm sm:text-base font-light">
            We don't offer standard gym memberships; we deliver structural posture upgrades, explosive strength benchmarks, and highly supportive team training environments.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, index) => {
            const IconComponent = iconMap[item.iconName] || Dumbbell;
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative rounded-2xl p-6 bg-white/[0.02] border border-white/10 hover:border-neon-green/40 transition-all duration-300 hover:scale-[1.02] bg-gradient-to-br hover:from-white/[0.03] hover:to-transparent"
              >
                {/* Background neon hover indicator */}
                <span className="absolute right-4 top-4 text-xs font-mono text-neutral-800 group-hover:text-neon-green/25 font-black transition-colors duration-300">
                  0{index + 1}
                </span>

                {/* Icon wrapper */}
                <div className="h-12 w-12 rounded-xl bg-white/5 group-hover:bg-neon-green/10 flex items-center justify-center border border-white/10 group-hover:border-neon-green/35 text-white group-hover:text-neon-green transition-all duration-300">
                  <IconComponent className="h-6 w-6 stroke-[1.5]" />
                </div>

                {/* Body Content */}
                <h3 className="font-display font-bold text-lg text-white mt-6 group-hover:text-neon-green transition-colors duration-200">
                  {item.title}
                </h3>
                
                <p className="font-sans text-xs text-gray-400 mt-3 font-light leading-relaxed">
                  {item.description}
                </p>

                {/* Corner highlight line */}
                <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-neon-green scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></div>
              </motion.div>
            );
          })}
        </div>

        {/* Highlight trust box underneath */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-white/[0.02] to-transparent border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <span className="px-2 py-0.5 rounded bg-neon-green/10 border border-neon-green/30 text-neon-green font-mono text-[9px] tracking-widest font-bold">
              ESTD. 2016
            </span>
            <h4 className="font-display font-bold text-xl text-white mt-2">
              Join the most supportive fitness community in Patliputra, Patna
            </h4>
            <p className="text-gray-400 font-sans text-xs font-light mt-1">
              From business professionals to collegiate athletes—our scaled programming is customized for everyone.
            </p>
          </div>
          <a
            href="#contact"
            className="cursor-pointer bg-white hover:bg-neon-green text-black font-display font-bold text-xs tracking-wider uppercase px-6 py-3 rounded-lg transition-all duration-300 whitespace-nowrap"
          >
            Schedule Facility Tour
          </a>
        </motion.div>
      </div>
    </section>
  );
}
