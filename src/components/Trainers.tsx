import { motion } from 'motion/react';
import { Award, CheckCircle2, Instagram, MessageSquare, Clock, Zap } from 'lucide-react';
import { TRAINERS, CONTACT_DETAILS } from '../data';

interface TrainersProps {
  onBookTrainer: (trainerName: string) => void;
}

export default function Trainers({ onBookTrainer }: TrainersProps) {
  return (
    <section id="trainers" className="relative py-24 bg-black overflow-hidden border-t border-white/5">
      {/* Background spot overlays */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-neon-green/5 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green font-semibold">
            PATNA'S FINEST COACHING TEAM
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase text-white mt-3 tracking-tight">
            MEET OUR ELITE <span className="text-neon-green text-glow">COACHES</span>
          </h2>
          <p className="mt-4 text-gray-400 font-sans text-sm sm:text-base font-light">
            Our trainers don't stand around looking at their phones—they actively plan, check posture, scale movements, and map calorie satieties on every single rep.
          </p>
        </div>

        {/* Trainers Display Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {TRAINERS.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group rounded-3xl overflow-hidden bg-white/[0.02] border border-white/10 hover:border-neon-green/45 transition-all duration-300 flex flex-col sm:flex-row shadow-xl relative"
            >
              {/* Image Container with precise aspect crop ratios */}
              <div className="w-full sm:w-1/2 aspect-square sm:aspect-auto relative overflow-hidden bg-zinc-900 border-b sm:border-b-0 sm:border-r border-white/10">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Accent glow line */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/60 backdrop-blur text-neon-green text-[9px] font-mono border border-neon-green/20">
                  <Award className="h-3.5 w-3.5 fill-current" />
                  <span>ELITE L2</span>
                </div>
              </div>

              {/* Bio Details */}
              <div className="w-full sm:w-1/2 p-6 flex flex-col justify-between space-y-6">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#39FF14] font-bold">
                    {trainer.role}
                  </span>
                  
                  <h3 className="font-display font-black text-xl text-white mt-1 uppercase tracking-tight">
                    {trainer.name}
                  </h3>

                  <p className="font-sans text-[11px] text-gray-500 mt-0.5 italic">
                    {trainer.experience}
                  </p>

                  {/* Expertise list */}
                  <div className="mt-4 space-y-1.5">
                    <span className="block font-mono text-[8px] text-gray-400 uppercase tracking-widest">
                      CORE SPECIALTIES
                    </span>
                    {trainer.expertise.map((exp, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-xs text-gray-300 font-sans">
                        <Zap className="h-3 w-3 text-neon-green/60 mt-0.5 flex-shrink-0" />
                        <span className="text-[11px] font-light leading-snug">{exp}</span>
                      </div>
                    ))}
                  </div>

                  {/* Credentials / Certifications tags */}
                  <div className="mt-5 space-y-1">
                    <span className="block font-mono text-[8px] text-gray-400 uppercase tracking-widest">
                      ACCREDITATION REGISTRY
                    </span>
                    {trainer.certifications.map((cert, idx) => (
                      <div key={idx} className="flex items-start gap-1 text-[10px] text-gray-400 font-sans font-light leading-tight">
                        <CheckCircle2 className="h-2.5 w-2.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct buttons */}
                <div className="border-t border-white/5 pt-4 flex items-center justify-between gap-3">
                  {/* WhatsApp CTA */}
                  <button
                    onClick={() => onBookTrainer(trainer.name)}
                    className="cursor-pointer flex-1 text-center bg-neon-green hover:bg-neon-green-dim text-black font-display font-bold py-2.5 rounded-lg text-[10px] tracking-wider uppercase transition-all duration-300 hover:scale-[1.02]"
                  >
                    Request Private Consultation
                  </button>

                  {/* Instagram quick icon */}
                  {trainer.instagram && (
                    <a
                      href={`https://instagram.com/${trainer.instagram}`}
                      target="_blank"
                      rel="noreferrer referrer"
                      className="p-2.5 rounded-lg bg-white/5 hover:bg-neon-green/10 border border-white/10 hover:border-neon-green/30 text-gray-400 hover:text-white transition-colors duration-200"
                      title={`Follow ${trainer.name} on Instagram`}
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Slogan Banner */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="cursor-pointer inline-flex items-center gap-2 group text-xs text-gray-400 hover:text-white font-mono uppercase tracking-widest transition-colors duration-200"
          >
            <span>Have specific questions or injuries? Ask our trainers directly</span>
            <span className="text-neon-green group-hover:translate-x-1.5 transition-transform duration-200">→</span>
          </a>
        </div>

      </div>
    </section>
  );
}
