import { motion } from 'motion/react';
import { Flame, Sparkles } from 'lucide-react';

interface FinalCTAProps {
  onOpenTrialModal: () => void;
}

export default function FinalCTA({ onOpenTrialModal }: FinalCTAProps) {
  return (
    <section className="relative py-24 bg-black overflow-hidden border-t border-white/5">
      {/* Background radial glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#39FF14]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        {/* Simple athletic flame badge with neon border */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#39FF14]/5 border border-[#39FF14]/30 text-[#39FF14] tracking-widest font-mono text-[9px] uppercase font-bold">
          <Flame className="h-3.5 w-3.5 fill-current animate-pulse" />
          <span>NO EXCUSES • TIME IS TICKING</span>
        </div>

        {/* Headline */}
        <h2 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white leading-tight">
          READY TO BECOME THE <br />
          <span className="text-neon-green text-glow">BEST VERSION OF YOURSELF?</span>
        </h2>

        {/* Supporting pitch */}
        <p className="max-w-xl mx-auto text-gray-400 font-sans text-xs sm:text-sm font-light leading-relaxed">
          Unlock 100% free physical conditioning access for 1 full session. Zero obligations, unlimited support, and step-by-step guidance under Patna's elite CrossFit trainers.
        </p>

        {/* Button */}
        <motion.div
          initial={{ scale: 0.98 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          className="pt-4"
        >
          <button
            onClick={onOpenTrialModal}
            className="cursor-pointer bg-neon-green hover:bg-neon-green-dim text-black font-display font-black text-xs sm:text-sm tracking-wider uppercase px-12 py-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-[1.04] active:scale-[0.98] box-glow-strong inline-flex items-center gap-2"
          >
            <Sparkles className="h-4.5 w-4.5 text-black" />
            BOOK YOUR FREE TRIAL TODAY
          </button>
        </motion.div>
      </div>
    </section>
  );
}
