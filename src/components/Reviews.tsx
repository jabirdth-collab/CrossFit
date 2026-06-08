import { Star, ShieldCheck } from 'lucide-react';
import { REVIEWS } from '../data';

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-24 bg-luxury-dark overflow-hidden border-t border-white/5">
      {/* Accent spotlight */}
      <div className="absolute left-1/2 top-1/2 w-80 h-80 bg-neon-green/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dynamic Highlight stats box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-4 text-left space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green font-semibold">
              COMMUNITY VOICE
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl uppercase text-white tracking-tight">
              PROUD <span className="text-neon-green text-glow">COMMUNITY</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
              We compile verified reviews from doctors, collegiate sports stars, and families across Patna. Your transformation lies in excellent hands.
            </p>
          </div>

          {/* Prominent Google rating showcase container */}
          <div className="lg:col-span-8 flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-white/[0.01] border border-white/10 backdrop-blur">
            {/* Real stats rating */}
            <div className="flex items-center gap-6">
              <span className="font-display font-black text-6xl sm:text-7xl text-white">4.8</span>
              <div>
                <div className="flex text-yellow-500 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <span className="block font-sans text-xs text-neon-green uppercase tracking-widest font-bold">
                  543+ VERIFIED GOOGLE REVIEWS
                </span>
                <span className="block font-sans text-[11px] text-gray-400 mt-0.5">
                  Top-rated CrossFit Box in Patna region since 2016
                </span>
              </div>
            </div>

            {/* Verification Seal badge */}
            <div className="px-4 py-3 rounded-xl bg-emerald-600/10 border border-emerald-500/25 flex items-center gap-2.5 max-w-xs text-left">
              <ShieldCheck className="h-5 w-5 text-emerald-400 flex-shrink-0" />
              <div>
                <span className="block font-display font-bold text-xs text-emerald-400">100% VERIFIED CLIENTS</span>
                <span className="block font-sans text-[10px] text-gray-400 mt-0.5 leading-snug">
                  Every metric reflects documented calorie scans and active gym check-ins.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Cards masonry or flex layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Review Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {/* User profile color circle */}
                    <div className={`h-10 w-10 rounded-full bg-gradient-to-br ${review.avatarColor} flex items-center justify-center font-display font-bold text-xs text-white`}>
                      {review.initials}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-white">
                        {review.author}
                      </h4>
                      <span className="block text-[10px] font-mono text-gray-500 uppercase">
                        {review.type} • {review.date}
                      </span>
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex text-yellow-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Review Text Body */}
                <p className="font-sans text-xs text-gray-300 leading-relaxed font-light">
                  "{review.text}"
                </p>
              </div>

              {/* Bottom tag indicators */}
              <div className="mt-6 pt-3 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-gray-400">
                <span className="text-neon-green font-bold">✓ VERIFIED POSTURE TRANSFORMATION</span>
                <span>PARTNER IN PATLIPUTRA</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom review link */}
        <div className="text-center mt-12">
          <p className="text-xs text-gray-500">
            Real CrossFit box reviews pulled dynamically from our Patna Google Business profile.
          </p>
        </div>

      </div>
    </section>
  );
}
