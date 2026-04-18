import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  X, Info, Calendar, Clock, MapPin, 
  Zap, ChevronRight, Award, ShieldCheck,
  Cpu, LayoutGrid, Brain, Zap as ZapIcon, Radar, Settings2, Building2, FlaskConical,
  ArrowRight, Sparkles, Terminal, Globe, Rocket
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SCHEDULE_DATA, DEPARTMENTS_LIST, Event } from '../constants';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { MagneticWrapper, RevealText, ParallaxLayer, FadeInWhenVisible } from '../components/animations';

export default function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // Rotation settings
  const radius = 350; // Radius of the orbit

  return (
    <div ref={containerRef} className="bg-slate-50 font-sans text-slate-900 overflow-x-hidden min-h-screen antialiased selection:bg-violet-600/20 selection:text-violet-700">
      <Navbar />
      
      {/* SECTION 1: KINETIC HERO (Events) */}
      <section 
        className="relative h-screen flex flex-col items-center justify-center pt-24 pb-40 overflow-hidden bg-slate-50"
      >
        <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: `radial-gradient(circle, #7c3aed 2px, transparent 2px)`, backgroundSize: '40px 40px' }}></div>
        <motion.div style={{ scale: heroScale, opacity: heroOpacity }} className="relative z-10 text-center space-y-16 w-full max-w-7xl px-6 pt-10">
          <div className="flex flex-col items-center space-y-6">
            <FadeInWhenVisible delay={0.2} y={-20}>
              <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-violet-100 text-violet-800 font-bold mb-4 shadow-sm tracking-wider uppercase text-sm border border-violet-200">
                <span className="w-2.5 h-2.5 rounded-full bg-violet-500 animate-pulse"></span>
                GLOBAL PROTOCOL: EVENTS
              </div>
            </FadeInWhenVisible>
            
            <div className="overflow-hidden pb-4">
              <motion.h1 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                className="text-7xl md:text-9xl lg:text-[14vw] font-black uppercase text-slate-950 leading-[0.8] tracking-tighter"
              >
                THE ARENA
              </motion.h1>
            </div>
            
            <FadeInWhenVisible delay={0.6}>
              <p className="text-xl md:text-3xl text-slate-600 font-medium uppercase tracking-[0.2em]">Hosted Across All Technical Sectors</p>
            </FadeInWhenVisible>
          </div>

          {/* Aesthetic Orbit Layout */}
          <div className="relative h-[500px] w-full flex items-center justify-center scale-75 md:scale-100">
            {/* Central Node */}
            <div className="relative z-30">
              <motion.div 
                 initial={{ opacity: 0, scale: 0.8 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ type: "spring", stiffness: 200, delay: 0.8 }}
                 className="relative z-30 w-[300px] h-[300px] rounded-full bg-white shadow-2xl flex flex-col items-center justify-center text-center p-8 border-4 border-violet-100 group hover:border-violet-300 transition-colors duration-500"
              >
                <div className="absolute -inset-4 bg-violet-600/5 rounded-full blur-2xl group-hover:bg-violet-600/10 transition-colors"></div>
                <h2 className="text-5xl font-black text-slate-900 leading-none tracking-tight">AGRATHA</h2>
                <h3 className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-blue-600 leading-none tracking-tight">2K26</h3>
              </motion.div>
            </div>

            {/* Orbiting Elements */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
              className="absolute w-[800px] h-[800px] rounded-full border border-dashed border-primary/10 flex items-center justify-center pointer-events-none"
            >
              {DEPARTMENTS_LIST.map((node, i) => {
                const angle = (i * (360 / DEPARTMENTS_LIST.length));
                return (
                  <div 
                    key={node.id} 
                    className="absolute"
                    style={{
                      transform: `rotate(${angle}deg) translateY(-${radius}px) rotate(-${angle}deg)`
                    }}
                  >
                    <MagneticWrapper strength={0.4} className="pointer-events-auto">
                      <motion.div 
                         animate={{ rotate: -360 }}
                         transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
                         onClick={() => {
                           const element = document.getElementById(`${node.id.toLowerCase()}-section`);
                           element?.scrollIntoView({ behavior: 'smooth' });
                         }}
                         className="relative w-32 h-32 rounded-[2.5rem] bg-white border border-slate-100 shadow-xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:scale-110 hover:shadow-primary/20 transition-all group"
                      >
                         <node.icon size={32} style={{ color: node.color }} className="group-hover:translate-y-[-4px] transition-transform" />
                         <span className="font-headline text-[10px] font-black text-slate-950 tracking-widest uppercase">{node.short}</span>
                      </motion.div>
                    </MagneticWrapper>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>

        {/* Parallax Background */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <ParallaxLayer speed={0.3} className="absolute inset-0">
             <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[150px]"></div>
             <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[180px]"></div>
          </ParallaxLayer>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        </div>
      </section>

      {/* SECTION 2: CATEGORY TICKER */}
      <div className="w-full bg-slate-950 py-10 border-y border-white/5 relative z-20 overflow-hidden">
         <motion.div 
           animate={{ x: [0, -2500] }}
           transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
           className="flex whitespace-nowrap gap-20 text-white/10 italic font-bebas text-5xl tracking-widest"
         >
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex gap-20 items-center">
                 <span>HACKATHONS</span>
                 <Rocket size={32} className="text-primary" />
                 <span className="text-white">ROBOTICS</span>
                 <Brain size={32} className="text-secondary" />
                 <span>UI DESIGN</span>
                 <Zap size={32} className="text-tertiary" />
                 <span className="text-white">TECHNICAL PAPER</span>
                 <Sparkles size={32} className="text-primary" />
              </div>
            ))}
         </motion.div>
      </div>

      {/* SECTION 3: SECTOR BREAKDOWN */}
      <main className="max-w-7xl mx-auto px-8 py-60 space-y-80">
        {DEPARTMENTS_LIST.map((dept, i) => (
          <section key={dept.id} id={`${dept.id.toLowerCase()}-section`} className="relative space-y-16 mt-32">
            {/* Department Heading (Impact Design) */}
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
               <div className="space-y-4 border-l-8 pl-8 md:pl-12" style={{ borderColor: dept.color }}>
                  <FadeInWhenVisible delay={0.2} x={-20}>
                    <span className="text-violet-600 font-bold uppercase tracking-[0.4em] text-sm">Sector Entry Point: {i + 1}</span>
                  </FadeInWhenVisible>
                  <RevealText 
                    text={dept.name} 
                    className="text-6xl md:text-8xl text-slate-950 leading-[0.9] uppercase font-black tracking-tighter" 
                  />
               </div>
               <div className="flex flex-col items-start lg:items-end space-y-6">
                  <FadeInWhenVisible delay={0.4}>
                    <p className="text-xl md:text-2xl font-medium text-slate-600 uppercase tracking-tighter leading-tight max-w-sm text-left lg:text-right">
                      Core technical node focusing on the <span style={{ color: dept.color }} className="font-bold">evolution of {dept.short} systems</span>.
                    </p>
                  </FadeInWhenVisible>
                  <FadeInWhenVisible delay={0.6}>
                    <div className="flex gap-4">
                       <span className="px-6 py-2 bg-slate-100 rounded-full text-xs font-bold uppercase tracking-widest text-slate-900">03 Primary Engagements</span>
                       <span className="px-6 py-2 bg-slate-100 rounded-full text-xs font-bold uppercase tracking-widest text-slate-900 border border-slate-200">Sector Active</span>
                    </div>
                  </FadeInWhenVisible>
               </div>

               {/* Background Watermark */}
               <ParallaxLayer speed={-0.1} className="absolute top-0 right-0 pointer-events-none">
                <div className="text-[12rem] lg:text-[20rem] font-black text-slate-900 opacity-[0.02] select-none leading-none">
                    {dept.id}
                </div>
               </ParallaxLayer>
            </div>

            {/* Event Grid - Modular Kinetic Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {SCHEDULE_DATA.filter(e => e.department === dept.id).slice(0, 3).map((event, j) => (
                <FadeInWhenVisible key={event.id} delay={j * 0.1}>
                  <motion.div 
                    whileHover={{ y: -10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="group bg-white rounded-3xl p-6 border border-slate-100 shadow-xl hover:shadow-2xl hover:border-violet-200 transition-all duration-300 h-full flex flex-col overflow-hidden"
                  >
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden relative mb-8">
                       <img 
                          src={event.image || `https://picsum.photos/seed/${event.id}/1000/1000`} 
                          alt={event.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                          referrerPolicy="no-referrer"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent group-hover:opacity-0 transition-opacity"></div>
                       <div className="absolute top-4 left-4 p-4 bg-white/90 backdrop-blur-md shadow-lg rounded-2xl text-violet-600 transform transition-transform duration-300">
                          <Clock size={20} />
                       </div>
                    </div>

                    <div className="px-2 space-y-4 flex-1 flex flex-col">
                       <div className="space-y-2">
                          <span className="text-blue-600 font-bold text-xs uppercase tracking-[0.2em]">DAY 0{event.day} | {event.time}</span>
                          <h3 className="text-3xl font-black uppercase tracking-tight leading-none text-slate-950 transform group-hover:translate-x-1 transition-transform">{event.title}</h3>
                       </div>
                       <p className="text-slate-600 font-medium leading-relaxed line-clamp-3">
                          {event.description}
                       </p>
                       
                       <div className="mt-auto pt-8 space-y-6">
                          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-slate-500">
                             <MapPin size={16} style={{ color: dept.color }} />
                             {event.venue}
                          </div>
                          <div className="flex gap-4">
                               <button 
                                 onClick={() => setSelectedEvent(event)}
                                 className="flex-1 h-12 bg-slate-950 text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-violet-600 transition-all shadow-md hover:shadow-violet-600/30"
                               >
                                  Data Intel
                               </button>
                               <Link 
                                 to="/dashboard"
                                 className="w-12 h-12 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center text-slate-500 hover:border-violet-600 hover:text-violet-600 transition-all group/arrow"
                               >
                                  <ArrowRight size={20} className="group-hover/arrow:translate-x-1 transition-transform" />
                               </Link>
                          </div>
                       </div>
                    </div>
                  </motion.div>
                </FadeInWhenVisible>
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* SECTION 4: FINAL ARENA CTA */}
      <section className="px-8 pb-40 max-w-[1440px] mx-auto overflow-hidden">
        <FadeInWhenVisible>
          <div className="relative bg-white rounded-[3rem] p-12 md:p-24 overflow-hidden border border-slate-100 shadow-2xl flex flex-col items-center justify-center text-center group">
            <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(circle, #7c3aed 2px, transparent 2px)`, backgroundSize: '16px 16px' }}></div>
            
            <div className="relative z-10 space-y-10">
              <span className="px-6 py-2 bg-violet-100 text-violet-800 rounded-full font-bold text-sm tracking-widest uppercase inline-block border border-violet-200">Sector Entry Authorized</span>
              
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-slate-950 leading-[0.9]">
                READY TO <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-blue-600 drop-shadow-sm">COMPETE?</span>
              </h2>
              
              <div className="pt-8 flex flex-col sm:flex-row gap-6 justify-center">
                 <Link to="/dashboard" className="px-12 py-5 bg-violet-700 text-white rounded-full font-black text-xl tracking-tight hover:bg-violet-600 transition-all shadow-xl hover:shadow-violet-700/50 hover:scale-105 inline-flex items-center gap-4">
                    LAUNCH NEXUS <ArrowRight size={24} />
                 </Link>
              </div>
            </div>
          </div>
        </FadeInWhenVisible>
      </section>

      <Footer />

      {/* EVENT DATA MODAL (Overhauled) */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm"
          >
            <motion.div 
               initial={{ scale: 0.95, y: 20, opacity: 0 }}
               animate={{ scale: 1, y: 0, opacity: 1 }}
               exit={{ scale: 0.95, y: 20, opacity: 0 }}
               className="bg-white max-w-5xl w-full rounded-3xl shadow-2xl overflow-hidden relative flex flex-col md:flex-row h-[85vh] border border-slate-200/50"
            >
               <button 
                  onClick={() => setSelectedEvent(null)}
                  className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full bg-slate-100/50 backdrop-blur-md flex items-center justify-center text-slate-800 hover:bg-slate-200 transition-all"
               >
                  <X size={20} />
               </button>

               <div className="hidden md:block w-2/5 relative bg-slate-100">
                  <img 
                    src={selectedEvent.image} 
                    alt={selectedEvent.title} 
                    className="absolute inset-0 w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-violet-600/10 mix-blend-overlay"></div>
               </div>

               <div className="flex-1 p-10 md:p-14 overflow-y-auto space-y-12">
                  <div className="space-y-4">
                     <span className="text-violet-600 font-bold text-[10px] uppercase tracking-[0.3em]">Engagement Intel</span>
                     <h2 className="text-5xl md:text-6xl font-black text-slate-950 leading-none uppercase tracking-tighter">{selectedEvent.title}</h2>
                     <div className="flex gap-3 pt-2">
                        <span className="px-4 py-1.5 bg-slate-100 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-600">{selectedEvent.department} Sector</span>
                        <span className="px-4 py-1.5 bg-green-50 text-green-700 rounded-full text-[10px] font-bold uppercase tracking-widest">Active Status</span>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {[
                       { icon: Clock, label: 'Timing', val: selectedEvent.time },
                       { icon: Calendar, label: 'Schedule', val: `Day 0${selectedEvent.day}` },
                       { icon: MapPin, label: 'Sector Node', val: selectedEvent.venue },
                       { icon: ZapIcon, label: 'Prize Bounty', val: '₹' + (selectedEvent.registrationFee ? 'Excellent' : 'Registry') }
                     ].map((box, idx) => (
                       <div key={idx} className="p-5 bg-slate-50 rounded-2xl flex gap-4 items-center">
                          <div className="w-12 h-12 bg-white shadow-sm rounded-full flex items-center justify-center text-violet-600"><box.icon size={18} /></div>
                          <div>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">{box.label}</p>
                             <h4 className="font-bold text-slate-900 uppercase tracking-tight text-sm">{box.val}</h4>
                          </div>
                       </div>
                     ))}
                  </div>

                  <div className="space-y-4">
                     <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 border-b border-slate-100 pb-3">Mission Synopsis</h4>
                     <p className="text-xl text-slate-700 font-medium leading-[1.3] tracking-tight">
                        {selectedEvent.description}
                     </p>
                     <p className="text-base text-slate-500 leading-relaxed">
                        {selectedEvent.longDescription || "This transmission detail indicates a high-kinetic sequence of events. Participants must maintain synchronization with the central command staff throughout the operation. Failure to authenticate at the assigned venue node will lead to protocol termination."}
                     </p>
                  </div>

                  <div className="pt-8">
                     <Link to="/dashboard" className="h-16 w-full bg-slate-950 text-white rounded-full font-bold text-sm uppercase tracking-widest shadow-xl hover:bg-violet-600 transition-all flex items-center justify-center gap-3">
                        Access Nexus <Terminal size={18} />
                     </Link>
                  </div>
               </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
