import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Calendar, Clock, MapPin, Users, 
  ArrowLeft, Share2, ShieldCheck, 
  Zap, Award, Info, ChevronRight,
  ArrowRight, Rocket
} from 'lucide-react';
import { SCHEDULE_DATA, Event } from '../constants';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { MagneticWrapper, RevealText, ParallaxLayer, FadeInWhenVisible } from '../components/animations';

export default function EventDetailPage() {
  const { id } = useParams();
  const event = (SCHEDULE_DATA as Event[]).find(e => e.id === id);

  if (!event) return null;

  return (
    <div className="min-h-screen bg-white font-body text-slate-900 antialiased overflow-x-hidden">
      <Navbar />

      {/* Hero Banner Section */}
      <section className="relative h-[85vh] flex flex-col items-center justify-center px-8 pt-20 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <ParallaxLayer speed={-0.1} className="absolute inset-0 pointer-events-none opacity-5">
           <div className="absolute top-20 left-10 w-96 h-96 bg-primary rounded-full blur-[150px]"></div>
           <div className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-secondary rounded-full blur-[200px]"></div>
        </ParallaxLayer>

        <div className="relative z-10 w-full max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col items-center text-center space-y-8">
            <FadeInWhenVisible delay={0.2} y={-20}>
              <Link to="/events" className="group h-16 px-10 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center gap-4 text-slate-400 font-headline font-black text-xs uppercase tracking-widest hover:border-primary hover:text-primary transition-all shadow-sm">
                <ArrowLeft size={18} className="group-hover:-translate-x-2 transition-transform" /> <span>Back to Sector Hub</span>
              </Link>
            </FadeInWhenVisible>
            
            <div className="space-y-6">
              <div className="flex justify-center gap-6">
                <span className="text-primary font-headline text-[10px] font-black uppercase tracking-[0.4em] bg-primary/5 px-6 py-2 rounded-full border border-primary/10">
                  {event.department}
                </span>
                <span className="text-slate-300 font-headline text-[10px] font-black uppercase tracking-[0.4em] bg-slate-50 px-6 py-2 rounded-full border border-slate-100">
                  {event.type}
                </span>
              </div>
              <RevealText 
                text={event.title} 
                className="text-8xl md:text-[14rem] font-headline font-black tracking-tighter uppercase leading-[0.8] text-slate-950 italic justify-center" 
              />
            </div>
          </div>

          <FadeInWhenVisible delay={0.8}>
            <div className="flex flex-wrap justify-center gap-16 text-slate-400 font-headline text-[10px] font-black uppercase tracking-[0.5em] pt-12 border-t border-slate-100">
               <div className="flex items-center gap-4 group cursor-default">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                    <Calendar size={20} />
                  </div>
                  <span>DAY 0{event.day}</span>
               </div>
               <div className="flex items-center gap-4 group cursor-default">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                    <Clock size={20} />
                  </div>
                  <span>{event.time}</span>
               </div>
               <div className="flex items-center gap-4 group cursor-default">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                    <MapPin size={20} />
                  </div>
                  <span>{event.venue}</span>
               </div>
            </div>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* Main Image Banner */}
      <section className="px-8 max-w-[1400px] mx-auto mb-40">
         <FadeInWhenVisible y={50}>
            <div className="relative aspect-[21/9] rounded-[5rem] overflow-hidden border-8 border-slate-50 shadow-3xl group">
               <img 
                src={event.image || `https://picsum.photos/seed/${event.id}/1920/800`}
                alt={event.title} 
                className="w-full h-full object-cover grayscale transition-all duration-[3s] group-hover:scale-110 group-hover:grayscale-0"
                referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
               <div className="absolute inset-0 bg-primary/5 mix-blend-overlay"></div>
            </div>
         </FadeInWhenVisible>
      </section>

      {/* Content Grid */}
      <section className="max-w-7xl mx-auto px-8 py-20 pb-60">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-32">
          
          <div className="lg:col-span-2 space-y-24">
             <div className="space-y-12">
                <FadeInWhenVisible x={-20}>
                  <div className="inline-flex items-center gap-4 text-primary font-headline text-[10px] font-black uppercase tracking-[0.5em] px-6 py-2 bg-primary/5 rounded-full border border-primary/10">
                    <Info size={16} /> Technical Transmission
                  </div>
                </FadeInWhenVisible>
                <FadeInWhenVisible delay={0.2}>
                  <p className="text-4xl md:text-6xl font-medium leading-[1.1] text-slate-800 italic border-l-8 border-primary pl-12 uppercase tracking-tighter">
                    {event.description}
                  </p>
                </FadeInWhenVisible>
                <FadeInWhenVisible delay={0.4}>
                  <div className="text-2xl text-slate-400 leading-relaxed font-medium uppercase tracking-tighter opacity-70">
                    {event.longDescription || "Establishing secure connection to the kinetic manuscript... This transmission contains high-fidelity data regarding the competition core. Participants are expected to engage with clinical precision across all operational layers of the symposium."}
                  </div>
                </FadeInWhenVisible>
             </div>

             {event.rules && (
               <FadeInWhenVisible y={30}>
                 <div className="p-16 rounded-[4rem] border border-slate-100 bg-slate-50/50 shadow-2xl space-y-16">
                    <h3 className="text-4xl font-headline font-black uppercase tracking-tighter text-slate-950 flex items-center gap-8">
                       <ShieldCheck size={48} className="text-primary" /> Operational Protocol
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                      {event.rules.map((rule, i) => (
                        <div key={i} className="flex gap-10 group">
                           <div className="w-16 h-16 rounded-3xl bg-white border border-slate-100 flex items-center justify-center text-primary font-headline font-black text-lg group-hover:bg-primary group-hover:text-white transition-all duration-700 shadow-xl shrink-0 italic">
                              {String(i + 1).padStart(2, '0')}
                           </div>
                           <p className="text-slate-500 italic font-medium pt-4 leading-snug text-lg uppercase tracking-tighter opacity-80">{rule}</p>
                        </div>
                      ))}
                    </div>
                 </div>
               </FadeInWhenVisible>
             )}
          </div>

          {/* Sidebar */}
          <div className="lg:relative">
             <FadeInWhenVisible x={30} className="sticky top-40">
                <div className="p-16 rounded-[4rem] border border-slate-100 bg-white shadow-3xl space-y-16">
                    <div className="space-y-12">
                       <div className="space-y-10 group cursor-default">
                          <h4 className="text-[10px] font-headline font-black uppercase tracking-[1em] text-slate-200 border-b border-slate-100 pb-6 group-hover:text-primary transition-colors">Nexus Data</h4>
                          <div className="space-y-10 pt-4">
                            {[
                              { icon: Users, label: event.participants || 'Individual' },
                              { icon: Award, label: `Pool: ₹25,000+` },
                              { icon: Zap, label: `Entry: ${event.registrationFee || 'Fixed Selection'}` }
                            ].map((item, i) => (
                              <div key={i} className="flex items-center space-x-8 group/item">
                                 <div className="w-16 h-16 rounded-[2rem] bg-slate-50 flex items-center justify-center text-slate-300 group-hover/item:text-primary group-hover/item:bg-primary/5 transition-all shadow-sm">
                                    <item.icon size={28} />
                                 </div>
                                 <span className="text-sm font-headline font-black text-slate-950 uppercase tracking-[0.2em]">{item.label}</span>
                              </div>
                            ))}
                          </div>
                       </div>

                       <div className="space-y-6 pt-10">
                          <MagneticWrapper>
                            <Link 
                              to="/dashboard"
                              className="w-full flex h-24 items-center justify-center bg-primary text-white rounded-[2.5rem] font-headline font-black uppercase tracking-tighter text-2xl hover:scale-[1.05] transition-all shadow-[0_30px_60px_rgba(112,42,225,0.3)] gap-6"
                            >
                              Register <Rocket size={24} />
                            </Link>
                          </MagneticWrapper>
                          <MagneticWrapper>
                            <button className="w-full flex h-20 items-center justify-center border-4 border-slate-100 text-slate-300 rounded-[2rem] font-headline font-black uppercase tracking-widest text-[10px] hover:border-primary hover:text-primary transition-all">
                              <Share2 size={20} className="mr-4" /> Broadcast Node
                            </button>
                          </MagneticWrapper>
                       </div>
                    </div>

                    <div className="p-10 bg-slate-50 rounded-[2.5rem] border-4 border-dotted border-slate-100">
                       <p className="text-[9px] font-headline font-black text-slate-300 uppercase tracking-[0.2em] text-center leading-relaxed">
                         By initiating <span className="text-primary opacity-50">registration</span>, you agree to the Kinetic Manuscript protocols.
                       </p>
                    </div>
                </div>
             </FadeInWhenVisible>
          </div>
        </div>
      </section>

      {/* Recommended Section (Simple Ticker) */}
      <section className="bg-slate-950 py-24 overflow-hidden">
        <motion.div 
           animate={{ x: [0, -1000] }}
           transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
           className="flex gap-40 whitespace-nowrap text-white/5 font-black font-headline text-[10rem] tracking-tighter italic select-none"
        >
          {Array(5).fill(0).map((_, i) => (
            <span key={i}>KINETIC EVOLUTION AGMR 2K26</span>
          ))}
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
