import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Zap, Award, Apple, Gauge, Wind, Smile, Target, CheckCircle2, ChevronRight } from 'lucide-react';
import { PROGRAMS } from '../data';
import { Program } from '../types';

const iconMap: { [key: string]: React.ComponentType<any> } = {
  Flame: Flame,
  Zap: Zap,
  Award: Award,
  Apple: Apple,
  Gauge: Gauge,
  Wind: Wind,
  Smile: Smile,
  Target: Target,
};

interface ProgramsProps {
  onSelectProgram: (programTitle: string) => void;
}

export default function Programs({ onSelectProgram }: ProgramsProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'strength' | 'cardio' | 'lifestyle'>('all');

  const filterMapping = {
    all: () => true,
    strength: (p: Program) => ['prog-crossfit', 'prog-pt', 'prog-kickboxing'].includes(p.id),
    cardio: (p: Program) => ['prog-hiit', 'prog-zumba', 'prog-weight', 'prog-kickboxing'].includes(p.id),
    lifestyle: (p: Program) => ['prog-diet', 'prog-yoga'].includes(p.id),
  };

  const filteredPrograms = PROGRAMS.filter(filterMapping[activeTab]);

  const getIntensityBadgeColor = (intensity: string) => {
    switch (intensity) {
      case 'Extreme':
        return 'bg-red-500/10 text-red-400 border border-red-500/35';
      case 'High':
        return 'bg-neon-green/10 text-neon-green border border-neon-green/35';
      default:
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/35';
    }
  };

  const tabs = [
    { id: 'all', name: 'ALL CLINICS' },
    { id: 'strength', name: 'STRENGTH & RIG' },
    { id: 'cardio', name: 'DYNAMIC CARDIO' },
    { id: 'lifestyle', name: 'BIOPHISYCAL & RECOVERY' },
  ];

  return (
    <section id="programs" className="relative py-24 bg-luxury-dark overflow-hidden border-t border-white/5">
      {/* Background radial spotlights */}
      <div className="absolute left-1/3 top-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl text-left">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green font-semibold">
              SCIENTIFIC ATHLETICS
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl uppercase text-white mt-3 tracking-tight">
              PROGRAMS WE <span className="text-neon-green text-glow">MASTER</span>
            </h2>
            <p className="mt-4 text-gray-400 font-sans text-sm sm:text-base font-light">
              Each module features scalable workout paradigms tailored for beginners up to advanced regional fitness competitors. Choose your focus and execute.
            </p>
          </div>

          {/* Navigation Category Tabs */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`cursor-pointer px-4 py-2 rounded-lg text-[10px] tracking-widest font-mono font-bold transition-all duration-350 border ${
                  activeTab === tab.id
                    ? 'bg-neon-green border-neon-green text-black shadow-lg box-glow'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/20'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Programs Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((program, index) => {
              const IconComponent = iconMap[program.iconName] || Flame;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  key={program.id}
                  className="rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 p-5 flex flex-col justify-between transition-all duration-300 group hover:bg-white/[0.04]"
                >
                  <div>
                    {/* Header: Icon & Intensity */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="h-10 w-10 rounded-lg bg-neon-green/5 text-neon-green flex items-center justify-center border border-neon-green/20">
                        <IconComponent className="h-5 w-5 stroke-[1.5]" />
                      </div>
                      <span className={`text-[9px] font-mono tracking-wider px-2 py-0.5 rounded-full ${getIntensityBadgeColor(program.intensity)}`}>
                        {program.intensity}
                      </span>
                    </div>

                    {/* Meta stats */}
                    <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-400 font-bold">
                      {program.duration}
                    </span>

                    {/* Title */}
                    <h3 className="font-display font-bold text-lg text-white mt-1 group-hover:text-neon-green transition-colors duration-200">
                      {program.title}
                    </h3>

                    {/* Description */}
                    <p className="font-sans text-xs text-gray-400 mt-2 font-light leading-relaxed">
                      {program.description}
                    </p>

                    {/* Bullet Specs */}
                    <ul className="mt-4 pt-4 border-t border-white/5 space-y-1.5">
                      {program.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-[10px] text-gray-300 font-sans">
                          <CheckCircle2 className="h-3 w-3 text-neon-green/70 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Immediate Action trigger */}
                  <button
                    onClick={() => onSelectProgram(program.title)}
                    className="cursor-pointer mt-8 w-full group/btn flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-white/5 group-hover:bg-neon-green group-hover:text-black border border-white/10 group-hover:border-neon-green transition-all duration-300 font-display font-bold text-[10px] tracking-wider uppercase text-white"
                  >
                    Select Program
                    <ChevronRight className="h-3.5 w-3.5 transition-transform duration-355 group-hover/btn:translate-x-1" />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
