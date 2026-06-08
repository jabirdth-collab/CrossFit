import { motion } from 'motion/react';
import { Sparkles, MessageSquare, ArrowRight, Star, ShieldCheck, MapPin } from 'lucide-react';
import { CONTACT_DETAILS, IMAGES, CORE_STATS } from '../data';

interface HeroProps {
  onOpenTrialModal: () => void;
}

export default function Hero({ onOpenTrialModal }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
      {/* Background Graphic Image with Premium Dark Multi-Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.heroBg}
          alt="CrossFit Studio Patna Interior"
          className="w-full h-full object-cover object-center opacity-45 scale-105 transition-transform duration-10000"
          referrerPolicy="no-referrer"
        />
        {/* Cinematic shadows, bottom and top fades, and neon glow overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/90"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
        {/* Premium Location trust badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 mb-6"
        >
          <MapPin className="h-3 w-3 text-neon-green" />
          <span className="font-mono text-[10px] tracking-widest uppercase">
            PATLIPUTRA, PATNA • BEST GYM IN PATNA
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display font-black text-4xl sm:text-6xl lg:text-8xl tracking-tight text-white uppercase leading-none"
        >
          PATNA'S MOST TRUSTED <br className="hidden sm:inline" />
          <span className="text-neon-green text-glow">FITNESS DESTINATION</span>
        </motion.h1>

        {/* Subheadline as bullet points in visual tag style */}
        <motion.p
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-3xl mx-auto mt-6 text-gray-300 font-sans text-sm sm:text-base md:text-lg leading-relaxed font-light"
        >
          <span className="font-semibold text-white">10+ Years of Excellence</span> • <span className="text-neon-green font-semibold inline-flex items-center gap-1">543+ Google Reviews <Star className="h-4 w-4 fill-neon-green text-neon-green inline" /></span> • Professional L1/L2 Certified Trainers • Complete Life-Changing Fitness Transformation
        </motion.p>

        {/* Core Quick trust ratings indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex flex-wrap justify-center items-center gap-4 mt-8"
        >
          <div className="flex items-center gap-1.5 bg-luxury-card/60 backdrop-blur border border-white/10 px-4 py-1.5 rounded-lg">
            <span className="font-bold text-white text-sm">4.8</span>
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <span className="text-gray-400 text-xs font-mono border-l border-white/10 pl-2">543+ Verified Reviews</span>
          </div>

          <div className="flex items-center gap-1.5 bg-luxury-card/60 backdrop-blur border border-white/10 px-4 py-1.5 rounded-lg text-xs font-mono text-neon-green">
            <ShieldCheck className="h-4 w-4" />
            <span>CROSSFIT APPROVED BOX</span>
          </div>
        </motion.div>

        {/* CTA Buttons Layout */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 max-w-lg sm:max-w-none mx-auto"
        >
          {/* Main CTA */}
          <button
            onClick={onOpenTrialModal}
            className="cursor-pointer w-full sm:w-auto bg-neon-green hover:bg-neon-green-dim text-black font-display font-extrabold text-xs tracking-wider uppercase px-8 py-4.5 rounded-xl transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] box-glow-strong flex items-center justify-center gap-2"
          >
            Start Your Fitness Journey
            <ArrowRight className="h-4 w-4 text-black stroke-[2.5]" />
          </button>

          {/* Book Trial CTA */}
          <button
            onClick={onOpenTrialModal}
            className="cursor-pointer w-full sm:w-auto bg-white/10 hover:bg-white/15 border border-white/20 hover:border-neon-green/40 text-white font-display font-bold text-xs tracking-wider uppercase px-8 py-4.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Sparkles className="h-4 w-4 text-neon-green" />
            Book Free Trial Desk
          </button>

          {/* WhatsApp CTA */}
          <a
            href={`https://wa.me/${CONTACT_DETAILS.whatsapp}?text=${encodeURIComponent(CONTACT_DETAILS.whatsappText)}`}
            target="_blank"
            rel="noreferrer referrer"
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-xs tracking-wider uppercase px-8 py-4.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-emerald-900/30"
          >
            <MessageSquare className="h-4 w-4" />
            WhatsApp Now
          </a>
        </motion.div>

        {/* Modern Stats Grid display underneath Hero to force conversion */}
        <div id="stats" className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-20 pt-12 border-t border-white/10">
          {CORE_STATS.map((stat, index) => (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={stat.label}
              className="text-left p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-neon-green/20 transition-all duration-300 group"
            >
              <span className="block font-display font-black text-3xl sm:text-5xl text-white group-hover:text-neon-green transition-colors duration-300">
                {stat.value}
              </span>
              <span className="block font-display font-bold text-xs text-neon-green uppercase tracking-wider mt-1">
                {stat.label}
              </span>
              <span className="block font-sans text-[11px] text-gray-500 mt-1 font-light">
                {stat.detail}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
