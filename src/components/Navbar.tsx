import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar, Home, Layout, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Events', path: '/events', icon: Layout },
    { name: 'Schedule', path: '/schedule', icon: Calendar },
    { name: 'Gallery', path: '/gallery', icon: Layout },
    { name: 'Team', path: '/team', icon: User },
    { name: 'About', path: '/about', icon: Home },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/70 backdrop-blur-xl shadow-[0_0_20px_rgba(124,58,237,0.1)] py-4' : 'bg-transparent py-6'}`}>
      {/* Scroll Progress Indicator */}
      <motion.div 
        className="absolute top-0 left-0 h-1 bg-primary z-[60] origin-left"
        initial={{ scaleX: 0 }}
        style={{ scaleX: useSpring(useScroll().scrollYProgress, { stiffness: 100, damping: 30 }) }}
      />
      <div className="max-w-[1920px] mx-auto px-8 flex justify-between items-center">
        <Link to="/" className="text-2xl font-black italic tracking-tighter text-slate-900 font-headline uppercase">
          AGRATHA <span className="text-primary NOT-italic">2K26</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`font-headline font-bold uppercase tracking-tighter transition-all duration-300 hover:text-primary hover:scale-105 ${
                location.pathname === link.path ? 'text-primary border-b-2 border-primary' : 'text-slate-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4 text-on-surface">
          <Link 
            to="/dashboard" 
            className="hidden sm:block bg-primary text-on-primary px-6 py-2 rounded-full font-label font-bold uppercase tracking-widest text-[10px] hover:bg-primary-dim transition-all active:scale-95 shadow-lg shadow-primary/20"
          >
            Register Now
          </Link>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-slate-100/50 rounded-full transition-all"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-0 h-screen w-full bg-white/95 backdrop-blur-2xl z-[70] p-8 flex flex-col justify-center items-center md:hidden"
          >
             <button className="absolute top-8 right-8 text-slate-900" onClick={() => setIsOpen(false)}>
              <X size={32} />
            </button>
            <div className="space-y-10 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block text-4xl font-headline font-black text-slate-900 hover:text-primary uppercase tracking-tighter"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className="block text-2xl font-headline font-black text-primary border-t border-slate-100 pt-8"
              >
                REGISTER NOW
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
