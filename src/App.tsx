import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MessageSquare, Phone, X, Dumbbell, ShieldCheck, CheckCircle2, ChevronRight } from 'lucide-react';

import { CONTACT_DETAILS, PROGRAMS } from './data';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyChoose from './components/WhyChoose';
import Programs from './components/Programs';
import Transformations from './components/Transformations';
import Equipment from './components/Equipment';
import Trainers from './components/Trainers';
import Reviews from './components/Reviews';
import Membership from './components/Membership';
import BMICalculator from './components/BMICalculator';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState('CrossFit Box Sessions');
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  const [modalFormData, setModalFormData] = useState({
    name: '',
    phone: '',
    program: 'CrossFit Box Sessions',
    slotTime: '06:00 AM - 07:00 AM (Morning WOD)'
  });
  const [modalFormSent, setModalFormSent] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);

  // Focus and scroll to Contact Inquiry form
  const handleSelectProgram = (programTitle: string) => {
    setSelectedProgram(programTitle);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Directly scroll down to Membership, pre-open inquiry
  const handleSelectPlan = (planName: string) => {
    setSelectedProgram(`Inquiry for ${planName}`);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookTrainer = (trainerName: string) => {
    setSelectedProgram(`Private Coaching Session with ${trainerName}`);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setModalLoading(true);

    // Simulate sending lead and save to localStorage
    setTimeout(() => {
      setModalLoading(false);
      setModalFormSent(true);

      const leads = JSON.parse(localStorage.getItem('crossfit_patna_leads') || '[]');
      leads.push({
        ...modalFormData,
        source: 'Modal Window Click',
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('crossfit_patna_leads', JSON.stringify(leads));

      setModalFormData({
        name: '',
        phone: '',
        program: 'CrossFit Box Sessions',
        slotTime: '06:00 AM - 07:00 AM (Morning WOD)'
      });
    }, 1200);
  };

  return (
    <div className="bg-black text-white relative min-h-screen font-sans selection:bg-[#39FF14] selection:text-black">
      
      {/* Sticky Header Navigation */}
      <Navbar onOpenTrialModal={() => setIsTrialModalOpen(true)} />

      {/* Hero section */}
      <Hero onOpenTrialModal={() => setIsTrialModalOpen(true)} />

      {/* Why Choose CrossFit Studio Patna */}
      <WhyChoose />

      {/* Interactive Programs Offered */}
      <Programs onSelectProgram={handleSelectProgram} />

      {/* Transformation Stories Carousel */}
      <Transformations />

      {/* Custom Equipment Specs Spotlight */}
      <Equipment />

      {/* Certified Trainers Profiles */}
      <Trainers onBookTrainer={handleBookTrainer} />

      {/* Verified Google Reviews */}
      <Reviews />

      {/* Membership Pricing Matrices */}
      <Membership onSelectPlan={handleSelectPlan} />

      {/* Dynamic Fitness Photo Masonry Gallery */}
      <Gallery />

      {/* Body Mass Index Mathematical Calculator */}
      <BMICalculator />

      {/* Master Lead Inquiry Terminal & Maps */}
      <Contact preselectedProgram={selectedProgram} />

      {/* Final Conversion CTA Slogan */}
      <FinalCTA onOpenTrialModal={() => setIsTrialModalOpen(true)} />

      {/* Footer contacts & copyright bar */}
      <Footer />

      {/* Floating Dynamic WhatsApp Conversions Bubble */}
      <a
        href={`https://wa.me/${CONTACT_DETAILS.whatsapp}?text=${encodeURIComponent(CONTACT_DETAILS.whatsappText)}`}
        target="_blank"
        rel="noreferrer referrer"
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group"
        title="Direct WhatsApp Helpline"
      >
        <MessageSquare className="h-6 w-6 stroke-[2]" />
        
        {/* Pulsing neon light ring */}
        <span className="absolute -inset-1 rounded-full border border-emerald-500/40 animate-ping pointer-events-none"></span>
        <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-black/95 text-white border border-white/10 text-[10px] font-mono tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl whitespace-nowrap">
          WhatsApp Helpline Patna
        </span>
      </a>

      {/* Global Quick-Action Trial Booking HUD Modal */}
      <AnimatePresence>
        {isTrialModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl glass-panel-neon p-6 sm:p-8 relative overflow-hidden text-left"
            >
              {/* Core header accent strip */}
              <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-neon-green via-emerald-400 to-neon-green"></div>

              {/* Close Button */}
              <button
                onClick={() => {
                  setIsTrialModalOpen(false);
                  setModalFormSent(false);
                }}
                className="cursor-pointer h-9 w-9 text-gray-400 hover:text-white bg-white/5 border border-white/10 rounded-lg flex items-center justify-center absolute top-4 right-4 transition-colors"
                title="Dismiss"
              >
                <X className="h-4 w-4" />
              </button>

              {!modalFormSent ? (
                <form onSubmit={handleModalSubmit} className="space-y-6">
                  
                  {/* Title */}
                  <div className="space-y-1 pr-6">
                    <span className="text-[9px] font-mono tracking-widest uppercase text-neon-green font-extrabold flex items-center gap-1">
                      <Sparkles className="h-3.5 w-3.5" />
                      100% Free Initial Conditioning Trial
                    </span>
                    <h3 className="font-display font-black text-2xl text-white uppercase mt-1">
                      ACTIVATE YOUR MEMBERSHIP TRIAL
                    </h3>
                    <p className="font-sans text-xs text-gray-400 font-light">
                      Reserve a priority slot. Experience premium Rogue cages, customized training, and a 1-on-1 biometrics audit in Patna.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Full Name */}
                    <div className="space-y-1">
                      <label className="block text-[8px] font-mono text-gray-400 uppercase tracking-widest">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={modalFormData.name}
                        onChange={(e) => setModalFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g., Vikram Aditya Sen"
                        className="w-full bg-white/5 border border-white/10 focus:border-neon-green/60 px-4 py-3 text-xs rounded-xl text-white outline-none font-sans"
                      />
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-1">
                      <label className="block text-[8px] font-mono text-gray-400 uppercase tracking-widest">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        pattern="^[0-9\s\-\+]{10,15}$"
                        value={modalFormData.phone}
                        onChange={(e) => setModalFormData(prev => ({ ...prev, phone: e.target.value }))}
                        placeholder="e.g., 98765 43210"
                        className="w-full bg-white/5 border border-white/10 focus:border-neon-green/60 px-4 py-3 text-xs rounded-xl text-white outline-none font-sans"
                      />
                    </div>

                    {/* Program Option dropdown */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="block text-[8px] font-mono text-gray-400 uppercase tracking-widest">
                          Target Focus Program
                        </label>
                        <select
                          value={modalFormData.program}
                          onChange={(e) => setModalFormData(prev => ({ ...prev, program: e.target.value }))}
                          className="w-full bg-[#121212] border border-white/10 focus:border-neon-green/60 px-4 py-2.5 text-xs rounded-xl text-white outline-none font-sans"
                        >
                          {PROGRAMS.map((prog) => (
                            <option key={prog.id} value={prog.title}>
                              {prog.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[8px] font-mono text-gray-400 uppercase tracking-widest">
                          Preferred Timings
                        </label>
                        <select
                          value={modalFormData.slotTime}
                          onChange={(e) => setModalFormData(prev => ({ ...prev, slotTime: e.target.value }))}
                          className="w-full bg-[#121212] border border-white/10 focus:border-neon-green/60 px-4 py-2.5 text-xs rounded-xl text-white outline-none font-sans"
                        >
                          <option value="06:00 AM - 07:00 AM (Morning WOD)">06:00 AM - 07:00 AM (Morning)</option>
                          <option value="07:30 AM - 08:30 AM (Morning WOD)">07:30 AM - 08:30 AM (Morning)</option>
                          <option value="05:30 PM - 06:30 PM (Evening Metcon)">05:30 PM - 06:30 PM (Evening)</option>
                          <option value="07:00 PM - 08:00 PM (Evening Metcon)">07:00 PM - 08:00 PM (Evening)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Submission triggers */}
                  <div className="space-y-3 pt-2">
                    <button
                      type="submit"
                      disabled={modalLoading}
                      className="cursor-pointer w-full bg-neon-green hover:bg-neon-green-dim disabled:bg-neutral-800 text-black py-4 rounded-xl font-display font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 box-glow"
                    >
                      {modalLoading ? (
                        <span className="h-4 w-4 rounded-full border-2 border-black border-t-transparent animate-spin"></span>
                      ) : (
                        'Secure My Spot'
                      )}
                    </button>
                    <div className="flex justify-center items-center gap-1.5 text-[9px] font-mono text-gray-500">
                      <ShieldCheck className="h-4 w-4 text-emerald-500" />
                      <span>Schedules active for CrossFit Studio, Patliputra, Patna</span>
                    </div>
                  </div>

                </form>
              ) : (
                /* Success Message Dialog */
                <div className="flex flex-col items-center justify-center text-center space-y-4 py-8">
                  <div className="h-14 w-14 rounded-full bg-neon-green/5 text-neon-green border border-neon-green flex items-center justify-center box-glow animate-pulse">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-display font-black text-xl text-white uppercase">
                    SPOT ENROLLED IN SECURE LINE!
                  </h3>
                  <p className="font-sans text-xs text-gray-400 max-w-sm leading-relaxed">
                    Splendid choice! Coach Rajeev Singh has received this schedule details. We will dial your phone number within 15 minutes to confirm alignment.
                  </p>
                  <button
                    onClick={() => {
                      setIsTrialModalOpen(false);
                      setModalFormSent(false);
                    }}
                    className="cursor-pointer bg-white/5 hover:bg-white/10 text-white font-display font-semibold text-[10px] tracking-wider uppercase px-4 py-2.5 rounded-lg border border-white/10 mt-3"
                  >
                    Finish and Close
                  </button>
                </div>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
