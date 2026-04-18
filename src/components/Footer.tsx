import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Globe, Github, Twitter, Instagram, 
  Linkedin, Mail, MapPin, Phone, 
  ArrowRight, Sparkles, ShieldCheck, Terminal
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-950 text-white overflow-hidden pt-40 pb-20 px-8">
      {/* Background Textures */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 mb-40">
           {/* Brandt Impact */}
           <div className="space-y-12">
              <div className="space-y-6">
                 <Link to="/" className="font-bebas text-7xl md:text-9xl tracking-tighter hover:text-primary transition-colors block leading-none">
                    AGRATHA <span className="text-stroke text-white/20">2K26</span>
                 </Link>
                 <p className="font-headline text-lg md:text-2xl text-white/40 font-black uppercase tracking-[0.3em] leading-tight max-w-md italic">
                    The Kinetic Manuscript of <br /> Engineering Excellence and <br /> Digital Evolution.
                 </p>
              </div>

              <div className="flex gap-6">
                 {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                   <a key={i} href="#" className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-primary hover:text-white transition-all transform hover:-translate-y-2">
                      <Icon size={24} />
                   </a>
                 ))}
              </div>
           </div>

           {/* Navigation Grid */}
           <div className="grid grid-cols-2 gap-12">
              <div className="space-y-10">
                 <h4 className="font-headline text-[10px] font-black uppercase tracking-[0.5em] text-primary">Protocol Links</h4>
                 <ul className="space-y-6">
                    {['Home', 'Events', 'Schedule', 'Gallery', 'Team'].map((item) => (
                      <li key={item}>
                        <Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="font-headline text-xl font-black uppercase tracking-tighter text-white/40 hover:text-white hover:pl-4 transition-all block">
                           {item}
                        </Link>
                      </li>
                    ))}
                 </ul>
              </div>
              <div className="space-y-10">
                 <h4 className="font-headline text-[10px] font-black uppercase tracking-[0.5em] text-primary">Support Nodes</h4>
                 <ul className="space-y-6">
                    {['Privacy', 'Operational Terms', 'Security Grid', 'Dev Resource'].map((item) => (
                      <li key={item}>
                        <a href="#" className="font-headline text-xl font-black uppercase tracking-tighter text-white/40 hover:text-white hover:pl-4 transition-all block">
                           {item}
                        </a>
                      </li>
                    ))}
                 </ul>
              </div>
           </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-20 border-t border-white/5 gap-10">
           <div className="flex items-center gap-6">
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                 <ShieldCheck className="text-secondary" />
              </div>
              <p className="font-headline text-[10px] font-black uppercase tracking-widest text-white/30 italic">
                 © {currentYear} AGRATHA KINETIC MANUSCRIPT. <br /> PARTICLE ID: 2K26-AGMR-ENGR
              </p>
           </div>
           
           <div className="flex items-center gap-10">
              <div className="hidden lg:flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] text-white/20">
                 <Terminal size={14} /> Systems Stable
              </div>
              <button 
                 onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                 className="flex items-center gap-3 font-headline text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-primary transition-colors group"
              >
                 Return to Apex <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all"><ArrowRight className="-rotate-90" size={16} /></div>
              </button>
           </div>
        </div>
      </div>
    </footer>
  );
}
