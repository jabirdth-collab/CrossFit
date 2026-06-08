import { motion } from 'motion/react';
import { CheckCircle2, Award, ShieldAlert, Sparkles } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data';

interface MembershipProps {
  onSelectPlan: (planName: string) => void;
}

export default function Membership({ onSelectPlan }: MembershipProps) {
  return (
    <section id="pricing" className="relative py-24 bg-black overflow-hidden border-t border-white/5">
      {/* Background spot spotlights */}
      <div className="absolute left-1/4 top-1/3 w-80 h-80 bg-neon-green/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green font-semibold">
            METICULOUS VALUE
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase text-white mt-1 tracking-tight">
            MEMBERSHIP <span className="text-neon-green text-glow">PLANS</span>
          </h2>
          <p className="mt-4 text-gray-400 font-sans text-sm sm:text-base font-light">
            No locked contracts or hidden enrollment registration surcharges. Select the membership that matches your athletic goals, and start executing with certified coaches.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {MEMBERSHIP_PLANS.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                plan.popular
                  ? 'bg-luxury-card border-2 border-neon-green/60 box-glow scale-[1.02] z-10 hover:border-neon-green'
                  : 'bg-white/[0.02] border border-white/10 hover:border-white/20'
              }`}
            >
              {/* Popular glow overlay */}
              {plan.popular && (
                <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-neon-green via-emerald-400 to-neon-green"></div>
              )}

              {/* Tag header */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display font-extrabold text-lg text-white tracking-widest">
                    {plan.name}
                  </span>
                  
                  {plan.popular && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neon-green text-black font-display font-extrabold text-[9px] uppercase tracking-wider animate-pulse">
                      <Sparkles className="h-3 w-3" />
                      Recommended
                    </span>
                  )}
                </div>

                {/* Pricing layout */}
                <div className="mt-5 flex items-baseline">
                  <span className="font-display font-black text-4xl sm:text-5xl text-white">
                    {plan.price}
                  </span>
                  <span className="font-mono text-xs text-gray-400 ml-1.5 font-light">
                    / {plan.period}
                  </span>
                </div>

                <p className="mt-3 font-sans text-xs text-gray-400 font-light leading-relaxed min-h-[40px]">
                  {plan.tagline}
                </p>

                {/* Divider */}
                <div className="my-6 border-b border-white/10"></div>

                {/* Checklist */}
                <ul className="space-y-3.5">
                  <span className="block font-mono text-[8px] text-gray-500 uppercase tracking-widest">
                    WHAT'S ACCREDITED
                  </span>
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-300 font-sans">
                      <CheckCircle2 className={`h-4.5 w-4.5 mt-0.5 flex-shrink-0 ${plan.popular ? 'text-neon-green' : 'text-emerald-500'}`} />
                      <span className="text-[11.5px] leading-tight font-light">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-8 space-y-3">
                <button
                  onClick={() => onSelectPlan(plan.name)}
                  className={`cursor-pointer w-full text-center font-display font-bold text-xs tracking-wider uppercase py-3.5 rounded-xl transition-all duration-300 ${
                    plan.popular
                      ? 'bg-neon-green hover:bg-neon-green-dim text-black box-glow hover:scale-[1.02] active:scale-[0.98]'
                      : 'bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 hover:scale-[1.01]'
                  }`}
                >
                  {plan.ctaText}
                </button>
                <div className="flex justify-center items-center gap-1.5 text-[10px] font-mono text-gray-500">
                  <Award className="h-3.5 w-3.5 text-emerald-500" />
                  <span>GST inclusive pricing structure</span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Dynamic Warning Alert Banner */}
        <div className="text-center mt-12 bg-white/[0.01] border border-white/5 p-4 rounded-xl max-w-2xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 text-left">
            <ShieldAlert className="h-4 w-4 text-emerald-500 flex-shrink-0" />
            <p className="text-[10px] font-sans text-gray-400 leading-snug">
              <span className="font-mono font-bold text-white">CAPACITY CONSTRICTION ALERT:</span> In order to maintain absolute training quality, CrossFit sessions are capped at 18 members per slot max. Register dynamic slots today to secure your locker!
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
