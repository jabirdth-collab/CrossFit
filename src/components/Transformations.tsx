import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ArrowLeftRight, Check, Dumbbell, Star, HeartCrack } from 'lucide-react';
import { TRANSFORMATION_STORIES, IMAGES } from '../data';

export default function Transformations() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextStory = () => {
    setActiveIndex((prev) => (prev + 1) % TRANSFORMATION_STORIES.length);
  };

  const prevStory = () => {
    setActiveIndex((prev) => (prev - 1 + TRANSFORMATION_STORIES.length) % TRANSFORMATION_STORIES.length);
  };

  const current = TRANSFORMATION_STORIES[activeIndex];

  return (
    <section id="transformations" className="relative py-24 bg-black overflow-hidden border-t border-white/5">
      {/* Background glow overlay */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-[#39FF14]/5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute left-0 bottom-1/4 w-80 h-80 bg-white/5 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green font-semibold">
            PROVEN METRICS
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase text-white mt-3 tracking-tight">
            MUTATION & <span className="text-neon-green text-glow">TRANSFORMATION</span>
          </h2>
          <p className="mt-4 text-gray-400 font-sans text-sm sm:text-base font-light">
            We don't sell hope; we deliver tracked anatomical results. Read the documented milestones of real Patna residents who committed to the CrossFit programming.
          </p>
        </div>

        {/* Master Slider Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white/[0.01] border border-white/10 rounded-3xl p-6 sm:p-10 backdrop-blur">
          
          {/* Column 1: Dramatic Fitness Accomplishment Graphic (using our generated transformation_story image) */}
          <div className="col-span-1 lg:col-span-5 relative rounded-2xl overflow-hidden aspect-square border border-white/10">
            <img
              src={IMAGES.transformationBig}
              alt="Anatomical Strength Fitness Transformation"
              className="w-full h-full object-cover object-center scale-102"
              referrerPolicy="no-referrer"
            />
            {/* Dark contrast vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
            
            {/* Live active widget banner on top of image */}
            <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl glass-panel border border-neon-green/20">
              <span className="text-[10px] font-mono tracking-widest uppercase text-neon-green font-bold block">
                PEAK METRIC ATTAINED
              </span>
              <p className="font-display font-black text-2xl text-white mt-1 uppercase">
                {current.statValue}
              </p>
              <p className="text-[10px] text-gray-400 font-mono tracking-wider mt-0.5">
                {current.statHeading}
              </p>
            </div>
          </div>

          {/* Column 2: Specific Transformation Story Details */}
          <div className="col-span-1 lg:col-span-7 flex flex-col justify-between h-full space-y-6">
            
            {/* Top Info */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
              >
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded bg-neon-green/10 text-neon-green font-mono text-[9px] tracking-widest font-bold">
                    {current.program.toUpperCase()}
                  </span>
                  <span className="text-gray-400 text-xs font-mono">• TIMEFRAME: {current.timeframe.toUpperCase()}</span>
                </div>

                <h3 className="font-display font-black text-3xl sm:text-4xl text-white uppercase mt-4">
                  {current.name}, <span className="text-gray-400 font-light text-2xl sm:text-3xl">{current.age} y/o</span>
                </h3>

                {/* Weights Badge Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-center">
                    <span className="block text-[8px] font-mono uppercase text-gray-500 tracking-wider">Before State</span>
                    <span className="block font-display font-bold text-lg text-red-400 mt-1">{current.beforeWeight}</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-neon-green/5 border border-neon-green/10 text-center relative overflow-hidden group">
                    <span className="block text-[8px] font-mono uppercase text-neon-green/60 tracking-wider">AFTER STATE</span>
                    <span className="block font-display font-bold text-lg text-neon-green mt-1">{current.afterWeight}</span>
                    <div className="absolute right-1.5 top-1.5">
                      <Check className="h-3 w-3 text-neon-green" />
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-center col-span-2 sm:col-span-1">
                    <span className="block text-[8px] font-mono uppercase text-gray-500 tracking-wider">Net Result</span>
                    <span className="block font-display font-bold text-sm text-white mt-1.5 truncate">{current.achievement.split(',')[0]}</span>
                  </div>
                </div>

                {/* Testimonial Quote quote box */}
                <div className="relative mt-8 p-6 rounded-2xl bg-white/[0.01] border border-white/5 italic">
                  <Quote className="h-8 w-8 text-neon-green/10 absolute -top-4 left-4" />
                  <p className="font-sans text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                    {current.quote}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Slider Nav Controllers */}
            <div className="flex items-center justify-between pt-6 border-t border-white/5">
              {/* Pagination Dots indicator */}
              <div className="flex gap-1.5">
                {TRANSFORMATION_STORIES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer h-1.5 transition-all duration-300 rounded-full ${
                      idx === activeIndex ? 'w-8 bg-neon-green' : 'w-2 bg-gray-600 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              {/* Arrow Triggers */}
              <div className="flex gap-2">
                <button
                  onClick={prevStory}
                  className="cursor-pointer h-10 w-10 rounded-lg bg-white/5 hover:bg-neon-green border border-white/10 hover:border-neon-green hover:text-black flex items-center justify-center transition-colors duration-200 text-white"
                  aria-label="Previous story"
                >
                  <ArrowLeftRight className="h-4 w-4 transform rotate-180" />
                </button>
                <button
                  onClick={nextStory}
                  className="cursor-pointer h-10 w-10 rounded-lg bg-white/5 hover:bg-neon-green border border-white/10 hover:border-neon-green hover:text-black flex items-center justify-center transition-colors duration-200 text-white"
                  aria-label="Next story"
                >
                  <ArrowLeftRight className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
