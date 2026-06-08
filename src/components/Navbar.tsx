import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell, Menu, X, Phone, MessageSquare, Sparkles } from 'lucide-react';
import { CONTACT_DETAILS } from '../data';

interface NavbarProps {
  onOpenTrialModal: () => void;
}

export default function Navbar({ onOpenTrialModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Why Us', href: '#why-choose' },
    { name: 'Programs', href: '#programs' },
    { name: 'Transformations', href: '#transformations' },
    { name: 'Equipment', href: '#equipment' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Plans', href: '#pricing' },
    { name: 'BMI Calculator', href: '#bmi' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-3 shadow-lg'
            : 'bg-gradient-to-b from-black/80 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <div className="bg-neon-green text-black p-1.5 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Dumbbell className="h-5 w-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="font-display font-bold text-lg md:text-xl tracking-wider text-white">
                  CROSS<span className="text-neon-green">FIT</span>
                </span>
                <span className="block text-[8px] font-mono tracking-[0.25em] text-gray-400">STUDIO • PATNA</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-sans font-medium text-xs uppercase tracking-widest text-gray-300 hover:text-neon-green transition-colors duration-200 relative group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-green transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href={`tel:${CONTACT_DETAILS.phone}`}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-200"
                title="Call CrossFit Studio Patna"
              >
                <Phone className="h-4 w-4 text-neon-green" />
                <span className="text-xs font-mono">{CONTACT_DETAILS.phoneDisplay}</span>
              </a>

              <button
                onClick={onOpenTrialModal}
                className="cursor-pointer bg-neon-green hover:bg-neon-green-dim text-black font-display font-semibold text-xs tracking-wider uppercase px-4 py-2.5 rounded-lg transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] box-glow flex items-center gap-1.5"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Free Trial
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden gap-3">
              <button
                onClick={onOpenTrialModal}
                className="cursor-pointer bg-neon-green text-black font-display font-semibold text-[10px] tracking-wider uppercase px-3 py-2 rounded-md transition-all duration-300"
              >
                Trial
              </button>
              
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-gray-400 hover:text-white focus:outline-none focus:ring-1 focus:ring-neon-green/30"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[65px] z-40 lg:hidden bg-luxury-dark/95 backdrop-blur-lg border-b border-white/10 px-4 py-6 shadow-2xl space-y-6"
          >
            <div className="grid grid-cols-2 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block font-display font-semibold text-sm tracking-wider uppercase text-gray-200 hover:text-neon-green p-3 rounded-lg bg-white/5 transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="border-t border-white/10 pt-6 flex flex-col gap-4">
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span className="font-mono">CALL SUPPORT</span>
                <a href={`tel:${CONTACT_DETAILS.phone}`} className="font-bold text-white hover:text-neon-green flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-neon-green" />
                  {CONTACT_DETAILS.phoneDisplay}
                </a>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenTrialModal();
                  }}
                  className="w-full text-center bg-neon-green text-black font-display font-bold py-3 text-xs tracking-wider uppercase rounded-lg shadow-lg flex items-center justify-center gap-2"
                >
                  <Sparkles className="h-4 w-4" />
                  Book Free Trial Session
                </button>
              </div>

              <a
                href={`https://wa.me/${CONTACT_DETAILS.whatsapp}?text=${encodeURIComponent(CONTACT_DETAILS.whatsappText)}`}
                target="_blank"
                rel="noreferrer referrer"
                className="w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold py-3 text-xs tracking-wider uppercase rounded-lg shadow-lg flex items-center justify-center gap-2"
              >
                <MessageSquare className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
