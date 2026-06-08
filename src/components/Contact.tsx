import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, MessageSquare, Send, CheckCircle2, Clock, Globe } from 'lucide-react';
import { CONTACT_DETAILS, PROGRAMS } from '../data';

interface ContactProps {
  preselectedProgram: string;
}

export default function Contact({ preselectedProgram }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    program: preselectedProgram || 'CrossFit Box Sessions',
    slotTime: '06:00 AM - 07:00 AM (Morning WOD)',
    hasInjury: 'no',
    notes: ''
  });

  const [formSent, setFormSent] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sync state if prop changes
  React.useEffect(() => {
    if (preselectedProgram) {
      setFormData(prev => ({ ...prev, program: preselectedProgram }));
    }
  }, [preselectedProgram]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate sending lead to Google Sheet or server
    setTimeout(() => {
      setLoading(false);
      setFormSent(true);
      
      // Store locally to persist submission indicator
      const leads = JSON.parse(localStorage.getItem('crossfit_patna_leads') || '[]');
      leads.push({
        ...formData,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('crossfit_patna_leads', JSON.stringify(leads));

      // Reset form fields
      setFormData({
        name: '',
        phone: '',
        email: '',
        program: 'CrossFit Box Sessions',
        slotTime: '06:00 AM - 07:00 AM (Morning WOD)',
        hasInjury: 'no',
        notes: ''
      });
    }, 1250);
  };

  const slotToggles = [
    '06:00 AM - 07:00 AM (Morning WOD)',
    '07:30 AM - 08:30 AM (Morning WOD)',
    '05:30 PM - 06:30 PM (Evening Metcon)',
    '07:00 PM - 08:00 PM (Evening Metcon)'
  ];

  return (
    <section id="contact" className="relative py-24 bg-luxury-dark overflow-hidden border-t border-white/5">
      {/* Background spotlights */}
      <div className="absolute left-0 bottom-1/4 w-80 h-80 bg-neon-green/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green font-semibold">
            LOCK YOUR SLOT TODAY
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase text-white mt-3 tracking-tight">
            MEMBERSHIP & <span className="text-neon-green text-glow">INQUIRY DESK</span>
          </h2>
          <p className="mt-4 text-gray-400 font-sans text-sm sm:text-base font-light">
            Fill out Patna's fastest fitness inquiry sheet. Our membership coordinators will call you back within 15 minutes to configure your customized bi-weekly scans.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Column 1: Contact Methods, Work Hours and Google Map (LHS) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Direct Dial / Chat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Call Direct */}
              <a
                href={`tel:${CONTACT_DETAILS.phone}`}
                className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-neon-green/45 transition-all duration-300 group text-left"
              >
                <div className="h-9 w-9 rounded-lg bg-neon-green/5 text-neon-green flex items-center justify-center border border-neon-green/20 mb-4 group-hover:bg-neon-green group-hover:text-black transition-all">
                  <Phone className="h-4 w-4" />
                </div>
                <span className="block font-mono text-[9px] uppercase tracking-wider text-gray-400">
                  Call Booking Desk
                </span>
                <span className="block font-display font-bold text-sm text-white mt-0.5 whitespace-nowrap">
                  {CONTACT_DETAILS.phoneDisplay}
                </span>
              </a>

              {/* Chat Direct */}
              <a
                href={`https://wa.me/${CONTACT_DETAILS.whatsapp}?text=${encodeURIComponent(CONTACT_DETAILS.whatsappText)}`}
                target="_blank"
                rel="noreferrer referrer"
                className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-emerald-500/40 transition-all duration-300 group text-left"
              >
                <div className="h-9 w-9 rounded-lg bg-emerald-500/5 text-emerald-400 flex items-center justify-center border border-emerald-500/20 mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <span className="block font-mono text-[9px] uppercase tracking-wider text-gray-400">
                  WhatsApp Support
                </span>
                <span className="block font-display font-bold text-sm text-white mt-0.5 whitespace-nowrap">
                  Chat With Team
                </span>
              </a>

            </div>

            {/* Timing specifications & physical location specifics */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4 text-left">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-neon-green mt-1 flex-shrink-0" />
                <div>
                  <span className="block font-mono text-[9px] text-gray-500 uppercase tracking-widest font-bold">
                    HQ VENUE LOCATION
                  </span>
                  <p className="font-sans text-xs text-gray-300 leading-relaxed mt-1 font-light">
                    {CONTACT_DETAILS.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/5 pt-4">
                <Clock className="h-5 w-5 text-neon-green mt-0.5 flex-shrink-0" />
                <div>
                  <span className="block font-mono text-[9px] text-gray-500 uppercase tracking-widest font-bold">
                    BUSINESS OPERATION HOURS
                  </span>
                  <div className="space-y-1 mt-1">
                    {CONTACT_DETAILS.hours.map((item, idx) => (
                      <div key={idx} className="flex justify-between gap-4 text-xs font-sans text-gray-300 font-light">
                        <span className="text-gray-400">{item.days}:</span>
                        <span>{item.timings}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Maps container */}
            <div className="rounded-2xl overflow-hidden h-52 border border-white/10 relative">
              <iframe
                title="CrossFit Studio Patliputra Patna Google Map"
                src={CONTACT_DETAILS.iframeMapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="filter grayscale invert"
              ></iframe>
              <div className="absolute top-3 left-3 bg-black/80 backdrop-blur border border-white/10 px-2.5 py-1 rounded text-[9px] font-mono uppercase text-neon-green tracking-widest flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5" />
                <span>Patliputra golambar anchor</span>
              </div>
            </div>

          </div>

          {/* Column 2: The actual Lead Inquiry Form (RHS) */}
          <div className="lg:col-span-7 bg-white/[0.01] border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between text-left relative overflow-hidden">
            
            <AnimatePresence mode="wait">
              {!formSent ? (
                <motion.form
                  key="inquiry-form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-emerald-400 font-bold block">
                      SECURE FREE PRIORITY ACCESS
                    </span>
                    <h3 className="font-display font-bold text-xl text-white uppercase">
                      VIP Registration Portal
                    </h3>
                  </div>

                  {/* Form fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="space-y-1">
                      <label className="block text-[8px] font-mono text-gray-400 uppercase tracking-widest">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g., Vikram Kumar"
                        className="w-full bg-white/5 border border-white/10 focus:border-neon-green/60 px-4 py-3 text-xs rounded-xl text-white outline-none font-sans"
                      />
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-1">
                      <label className="block text-[8px] font-mono text-gray-400 uppercase tracking-widest">
                        Patna Handphone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        pattern="^[0-9\s\-\+]{10,15}$"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        placeholder="e.g., 98765 43210"
                        className="w-full bg-white/5 border border-white/10 focus:border-neon-green/60 px-4 py-3 text-xs rounded-xl text-white outline-none font-sans"
                      />
                    </div>
                  </div>

                  {/* Email address */}
                  <div className="space-y-1">
                    <label className="block text-[8px] font-mono text-gray-400 uppercase tracking-widest">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="e.g., vikram@gmail.com"
                      className="w-full bg-white/5 border border-white/10 focus:border-neon-green/60 px-4 py-3 text-xs rounded-xl text-white outline-none font-sans"
                    />
                  </div>

                  {/* Program selection and Timing in secondary row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Program dropdown */}
                    <div className="space-y-1">
                      <label className="block text-[8px] font-mono text-gray-400 uppercase tracking-widest">
                        Target Fitness Program
                      </label>
                      <select
                        value={formData.program}
                        onChange={(e) => setFormData(prev => ({ ...prev, program: e.target.value }))}
                        className="w-full bg-[#121212] border border-white/10 focus:border-neon-green/60 px-4 py-3 text-xs rounded-xl text-white outline-none font-sans"
                      >
                        {PROGRAMS.map((prog) => (
                          <option key={prog.id} value={prog.title}>
                            {prog.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Preferred Slot */}
                    <div className="space-y-1">
                      <label className="block text-[8px] font-mono text-gray-400 uppercase tracking-widest">
                        Desired Slot Timings
                      </label>
                      <select
                        value={formData.slotTime}
                        onChange={(e) => setFormData(prev => ({ ...prev, slotTime: e.target.value }))}
                        className="w-full bg-[#121212] border border-white/10 focus:border-neon-green/60 px-4 py-3 text-xs rounded-xl text-white outline-none font-sans"
                      >
                        {slotToggles.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Injury or Rehabilitation warnings */}
                  <div className="space-y-1.5">
                    <span className="block text-[8px] font-mono text-gray-400 uppercase tracking-widest">
                      Do you have any current or past orthopaedic injuries?
                    </span>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-1.5 cursor-pointer text-xs text-gray-300">
                        <input
                          type="radio"
                          name="hasInjury"
                          value="no"
                          checked={formData.hasInjury === 'no'}
                          onChange={() => setFormData(prev => ({ ...prev, hasInjury: 'no' }))}
                          className="accent-neon-green"
                        />
                        <span>No injuries (Fit to WOD)</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer text-xs text-gray-300">
                        <input
                          type="radio"
                          name="hasInjury"
                          value="yes"
                          checked={formData.hasInjury === 'yes'}
                          onChange={() => setFormData(prev => ({ ...prev, hasInjury: 'yes' }))}
                          className="accent-neon-green"
                        />
                        <span className="text-amber-400 font-medium">Yes, require scaling / recovery guidance</span>
                      </label>
                    </div>
                  </div>

                  {/* Additional note info */}
                  <div className="space-y-1">
                    <label className="block text-[8px] font-mono text-gray-400 uppercase tracking-widest">
                      Your workout background / Comments
                    </label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="e.g., Want to shed 10kgs and learn standard powerlifting deadlifts"
                      rows={2}
                      className="w-full bg-white/5 border border-white/10 focus:border-neon-green/60 px-4 py-3 text-xs rounded-xl text-white outline-none font-sans resize-none"
                    ></textarea>
                  </div>

                  {/* Action submit button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="cursor-pointer w-full bg-neon-green hover:bg-neon-green-dim disabled:bg-neutral-850 disabled:text-gray-500 font-display font-extrabold text-xs tracking-wider uppercase py-4 rounded-xl text-black flex items-center justify-center gap-2 transition-all duration-300 box-glow"
                  >
                    {loading ? (
                      <span className="block h-4 w-4 rounded-full border-2 border-black border-t-transparent animate-spin"></span>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-black stroke-[2.5]" />
                        Secure Free Trial Booking
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                /* Successful Submission Message */
                <motion.div
                  key="form-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center space-y-5 py-12 h-full"
                >
                  <div className="h-16 w-16 rounded-full bg-neon-green/5 text-neon-green flex items-center justify-center border-2 border-neon-green box-glow animate-bounce">
                    <CheckCircle2 className="h-9 w-9 stroke-[2]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight">
                      REGISTRATION ACCOMPLISHED!
                    </h3>
                    <p className="font-mono text-xs text-neon-green tracking-widest">
                      Slot Reserved in System
                    </p>
                  </div>

                  <p className="font-sans text-xs text-gray-400 max-w-md leading-relaxed font-light">
                    Thank you! Our head CrossFit intake coordinator has allocated your pre-filled details. We will contact you at your phone number shortly to schedule your initial biometric composition audit.
                  </p>

                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => setFormSent(false)}
                      className="cursor-pointer bg-white/5 hover:bg-white/10 border border-white/10 text-white font-display font-semibold text-[10px] tracking-wider uppercase px-4 py-2.5 rounded-lg transition-colors"
                    >
                      Fill Another Session
                    </button>
                    <a
                      href={`https://wa.me/${CONTACT_DETAILS.whatsapp}?text=${encodeURIComponent('Hi CrossFit Studio, I just completed my online VIP Desk Inquiry registration and would like to confirm my spot schedule!')}`}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-[10px] tracking-wider uppercase px-4 py-2.5 rounded-lg flex items-center gap-1.5 shadow-md"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      Speedup Over WhatsApp
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>
      </div>
    </section>
  );
}
