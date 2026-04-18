import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, Clock, MapPin, Search, LayoutGrid, List as ListIcon, 
  Target, Rocket, Zap, ChevronRight, X, Filter, ArrowRight, Terminal
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SCHEDULE_DATA, DEPARTMENTS_LIST, Event } from '../constants';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { MagneticWrapper, RevealText, ParallaxLayer, FadeInWhenVisible } from '../components/animations';

export default function SchedulePage() {
  const [selectedDay, setSelectedDay] = useState<number>(5);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDept, setFilterDept] = useState('All');

  const filteredEvents = useMemo(() => {
    return (SCHEDULE_DATA as Event[]).filter(event => 
      event.day === selectedDay &&
      (filterDept === 'All' || event.department === filterDept) &&
      (event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
       event.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [selectedDay, filterDept, searchQuery]);

  const days = [
    { num: 5, title: 'Day 05', subtitle: 'The Initiation', date: 'March 05' },
    { num: 6, title: 'Day 06', subtitle: 'The Progression', date: 'March 06' },
    { num: 7, title: 'Day 07', subtitle: 'The Culmination', date: 'March 07' },
    { num: 8, title: 'Day 08', subtitle: 'The Finale', date: 'March 08' },
  ];

  return (
    <div className="min-h-screen bg-white font-body text-slate-900 antialiased selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      <Navbar />

      {/* Premium Hero Section */}
      <section className="relative min-h-[60vh] flex flex-col items-center justify-center px-8 pt-40 pb-20 overflow-hidden bg-slate-50">
        <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: `radial-gradient(circle, #7c3aed 2px, transparent 2px)`, backgroundSize: '40px 40px' }}></div>
        
        <ParallaxLayer speed={-0.1} className="absolute inset-0 pointer-events-none opacity-40">
           <motion.div animate={{ scale: [1, 1.2, 1], transform: ['translate(0px, 0px)', 'translate(20px, -20px)', 'translate(0px, 0px)'] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} className="absolute top-20 left-10 w-[30rem] h-[30rem] bg-violet-400/30 rounded-full blur-[100px]"></motion.div>
           <motion.div animate={{ scale: [1, 1.3, 1], transform: ['translate(0px, 0px)', 'translate(-20px, 20px)', 'translate(0px, 0px)'] }} transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }} className="absolute bottom-20 right-10 w-[30rem] h-[30rem] bg-blue-400/30 rounded-full blur-[100px]"></motion.div>
        </ParallaxLayer>
        
        <div className="max-w-6xl mx-auto text-center space-y-12 relative z-10">
          <div className="space-y-6">
            <FadeInWhenVisible delay={0.2} y={-20}>
              <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-violet-100 text-violet-800 font-bold mb-4 shadow-sm tracking-wider uppercase text-sm border border-violet-200">
                <span className="w-2.5 h-2.5 rounded-full bg-violet-500 animate-pulse"></span>
                CHRONICLE SEQUENCE: 5-8
              </div>
            </FadeInWhenVisible>
            
            <div className="overflow-hidden pb-4">
              <motion.h1 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                className="text-7xl md:text-9xl lg:text-[14vw] font-black uppercase text-slate-950 leading-[0.8] tracking-tighter"
              >
                THE SCHEDULE
              </motion.h1>
            </div>
            
            <FadeInWhenVisible delay={0.6}>
              <p className="max-w-3xl mx-auto text-xl md:text-2xl text-slate-600 leading-tight font-medium uppercase tracking-tighter text-balance">
                 Mapping the technical evolution across high-kinetic nodes during the 4-day symposium sequence.
              </p>
            </FadeInWhenVisible>
          </div>
        </div>
      </section>

      {/* Premium Day Selector & Filters */}
      <section className="bg-white/80 backdrop-blur-3xl sticky top-20 z-40 border-y border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-10">
          <div className="flex flex-col xl:flex-row gap-8 items-center justify-between">
            {/* Day Selector */}
            <div className="flex gap-4 overflow-x-auto pb-4 xl:pb-0 scrollbar-hide w-full xl:w-auto">
              {days.map((day, i) => (
                  <button
                    key={day.num}
                    onClick={() => setSelectedDay(day.num)}
                    className={`relative group px-10 py-6 rounded-3xl transition-all duration-300 border flex flex-col items-center min-w-[160px] overflow-hidden ${
                      selectedDay === day.num 
                        ? 'border-violet-600 bg-violet-600 text-white shadow-xl shadow-violet-600/30 scale-105' 
                        : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-4xl font-black tracking-tighter leading-none mb-1">
                      0{day.num}
                    </div>
                    <div className="text-xs font-bold uppercase tracking-[0.2em] opacity-80">
                      {day.date}
                    </div>
                  </button>
              ))}
            </div>

            {/* Department Filter */}
            <div className="flex flex-wrap items-center gap-6 w-full xl:w-auto">
              <div className="relative flex-1 xl:min-w-[400px] group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-violet-600 transition-colors" size={20} />
                <input 
                  type="text" 
                  placeholder="SEARCH PROTOCOL..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-16 pr-8 py-5 bg-slate-50 border border-slate-100 rounded-full outline-none focus:border-violet-600 focus:bg-white font-bold text-xs uppercase tracking-[0.2em] transition-all shadow-sm"
                />
              </div>

              <div className="relative min-w-[280px] group">
                <Filter className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-violet-600 transition-colors" size={18} />
                <select 
                  value={filterDept}
                  onChange={(e) => setFilterDept(e.target.value)}
                  className="w-full pl-16 pr-12 py-5 bg-slate-50 border border-slate-100 rounded-full font-bold text-xs uppercase tracking-[0.2em] outline-none focus:border-violet-600 focus:bg-white cursor-pointer appearance-none text-slate-600 transition-all shadow-sm"
                >
                  <option value="All">All Sectors</option>
                  {DEPARTMENTS_LIST.map(d => <option key={d.id} value={d.id}>{d.short} SECTOR</option>)}
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                   <ChevronRight className="rotate-90" size={16} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Flashcard Grid */}
      <section className="max-w-7xl mx-auto px-8 py-40">
        <AnimatePresence mode="wait">
          {filteredEvents.length > 0 ? (
            <motion.div
              key={selectedDay + filterDept}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              {filteredEvents.map((event, idx) => (
                <FadeInWhenVisible key={event.id} delay={idx * 0.05}>
                  <motion.div 
                    whileHover={{ y: -10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="group relative h-[450px] bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:border-violet-500 transition-all duration-300 flex flex-col"
                  >
                    {/* Image Background with Gradient Overlay */}
                    <div className="absolute inset-0">
                      <img 
                        src={event.image || `https://picsum.photos/seed/${event.id}/1000/1000`}
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 opacity-50 mix-blend-overlay" 
                        alt={event.title}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent"></div>
                    </div>

                    {/* Content Container */}
                    <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
                      <div className="space-y-6">
                         <div className="flex items-center justify-between">
                            <div className="px-4 py-2 bg-violet-600/30 backdrop-blur-md rounded-2xl border border-violet-500/30 text-violet-300 text-[10px] font-bold uppercase tracking-widest">
                               {event.department}
                            </div>
                            <div className="flex items-center gap-2 text-white/60 text-[10px] font-bold uppercase tracking-widest">
                               <Clock size={16} className="text-violet-400" /> {event.time}
                            </div>
                         </div>

                         <h3 className="text-4xl font-black text-white uppercase tracking-tight leading-none group-hover:text-violet-400 transition-colors duration-300">
                            {event.title}
                         </h3>
                         
                         <p className="text-slate-400 text-sm font-medium leading-relaxed line-clamp-3 uppercase tracking-tight">
                           {event.description}
                         </p>

                         <div className="flex items-center justify-between pt-6 border-t border-white/10 mt-4 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="flex items-center gap-3 text-[10px] font-bold text-white/50 uppercase tracking-[0.2em]">
                               <MapPin size={16} className="text-violet-500" />
                               {event.venue}
                            </div>
                            <Link to="/events" className="w-12 h-12 bg-white text-slate-950 rounded-full flex items-center justify-center transition-all hover:bg-violet-600 hover:text-white shadow-xl">
                               <ArrowRight size={20} />
                            </Link>
                         </div>
                      </div>
                    </div>
                  </motion.div>
                </FadeInWhenVisible>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-80 text-center space-y-16"
            >
               <div className="w-48 h-48 bg-slate-50 rounded-[4rem] flex items-center justify-center mx-auto border border-slate-100 relative group overflow-hidden shadow-inner">
                  <div className="absolute inset-0 bg-primary/5 rounded-[4rem] group-hover:scale-150 transition-transform duration-1000"></div>
                  <Target size={80} className="text-slate-200 relative z-10 group-hover:text-primary transition-colors" />
               </div>
               <div className="space-y-6">
                 <h3 className="text-6xl font-headline font-black text-slate-200 uppercase italic tracking-tighter">Null Sequence</h3>
                 <p className="text-slate-400 italic font-black uppercase tracking-[0.5em] text-xs">No kinetic activity detected in this sector cycle.</p>
                 <button 
                  onClick={() => { setFilterDept('All'); setSearchQuery(''); }}
                  className="px-10 py-4 bg-slate-950 text-white rounded-2xl font-headline font-black text-xs uppercase tracking-widest hover:bg-primary transition-all shadow-xl"
                 >
                   Reset Protocol
                 </button>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Protocols & Orientation */}
      <section className="max-w-7xl mx-auto px-8 pb-60 grid grid-cols-1 lg:grid-cols-2 gap-32">
        {/* Protocols */}
        <div className="space-y-16">
          <div className="space-y-6">
             <FadeInWhenVisible x={-20}>
              <span className="font-label text-primary font-black tracking-[0.5em] uppercase text-[10px] block">Security & Performance</span>
             </FadeInWhenVisible>
             <RevealText text="OPERATIONAL PROTOCOLS" className="font-headline text-6xl font-black uppercase text-slate-950 tracking-tighter leading-none" />
             <div className="h-2 w-32 bg-primary rounded-full"></div>
          </div>
          
          <div className="space-y-10">
            {[
              { id: '01', title: 'Authentication Key', desc: 'Secure your QR entry pass at the main gate terminal at least 30 minutes prior to transmission start.' },
              { id: '02', title: 'Hardware Readiness', desc: 'Technical participants are advised to carry their primary computational artifacts (Laptops) and necessary peripherals.' },
              { id: '03', title: 'Clinical Precision', desc: 'Strict adherence to event timing is required. Delayed synchronization may result in protocol termination.' },
              { id: '04', title: 'Collective Safety', desc: 'Maintain neutral social behavior and follow the visual orientation provided by the student command center staff.' }
            ].map((node, i) => (
              <FadeInWhenVisible key={node.id} delay={i * 0.1}>
                <div className="group flex gap-10 p-10 bg-white border border-slate-100 rounded-[3rem] hover:shadow-2xl transition-all duration-700 relative overflow-hidden">
                  <div className="font-headline text-4xl font-black text-slate-100 group-hover:text-primary/10 transition-colors select-none italic">{node.id}</div>
                  <div className="space-y-4 relative z-10">
                     <h4 className="font-headline font-black text-2xl text-slate-900 uppercase tracking-tighter group-hover:text-primary transition-colors">{node.title}</h4>
                     <p className="text-slate-500 text-base leading-relaxed italic font-medium uppercase tracking-tighter opacity-80">{node.desc}</p>
                  </div>
                  <div className="absolute top-0 right-0 w-2 h-0 bg-primary group-hover:h-full transition-all duration-700"></div>
                </div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>

        {/* Orientation Map */}
        <div className="space-y-16">
          <div className="space-y-6 lg:text-right">
             <FadeInWhenVisible x={20}>
              <span className="font-label text-primary font-black tracking-[0.5em] uppercase text-[10px] block">Spatial Intelligence</span>
             </FadeInWhenVisible>
             <RevealText text="SECTOR ORIENTATION" className="font-headline text-6xl font-black uppercase text-slate-950 tracking-tighter leading-none justify-end" />
             <div className="h-2 w-32 bg-primary rounded-full lg:ml-auto"></div>
          </div>

          <FadeInWhenVisible delay={0.4}>
            <div className="relative aspect-square bg-slate-50 rounded-[5rem] border border-slate-100 p-16 overflow-hidden flex items-center justify-center shadow-inner group">
               <ParallaxLayer speed={0.1} className="absolute inset-x-0 top-0 pointer-events-none opacity-20">
                  <div className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(112,42,225,0.1),transparent_70%)]"></div>
               </ParallaxLayer>
               
               <div className="relative w-full h-full flex flex-col justify-center gap-8">
                  {[
                    { name: 'Core Labs (B-Block)', type: 'CSE / AIML / CSD' },
                    { name: 'Power Cell (E-Block)', type: 'EEE / EC' },
                    { name: 'Kinetic Yard (M-Block)', type: 'MECH / CIVIL' },
                    { name: 'Open Arena (Main)', type: 'CULTURAL / FINALES' }
                  ].map((venue, idx) => (
                    <motion.div 
                      key={idx} 
                      whileHover={{ x: -10, scale: 1.02 }}
                      className="flex items-center justify-between p-8 bg-white border border-slate-100 rounded-[2.5rem] group hover:bg-slate-950 hover:text-white transition-all duration-700 cursor-default shadow-lg"
                    >
                      <div className="space-y-2">
                         <h5 className="font-headline font-black text-lg uppercase tracking-widest">{venue.name}</h5>
                         <p className="text-xs font-black opacity-40 uppercase tracking-[0.2em]">{venue.type}</p>
                      </div>
                      <div className="w-12 h-12 rounded-full border border-slate-100 group-hover:border-white/20 flex items-center justify-center transition-all">
                        <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
                      </div>
                    </motion.div>
                  ))}
                  
                  <button className="mt-8 p-12 border-4 border-dotted border-slate-200 rounded-[3.5rem] text-center space-y-6 hover:border-primary hover:bg-primary/5 transition-all group/btn">
                     <MapPin className="mx-auto text-primary animate-bounce" size={48} />
                     <p className="font-headline font-black text-primary text-sm uppercase tracking-[0.3em] leading-relaxed">
                        GET HIGH-VELOCITY <br /> SPATIAL MAP (3.4 MB)
                     </p>
                  </button>
               </div>
            </div>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 pb-60 max-w-[1440px] mx-auto overflow-hidden">
        <FadeInWhenVisible y={50}>
          <div className="relative bg-slate-950 rounded-[6rem] p-40 md:p-60 text-center text-white overflow-hidden group shadow-2xl">
            <ParallaxLayer speed={0.2} className="absolute inset-0 pointer-events-none opacity-20">
               <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-primary rounded-full blur-[200px]"></div>
            </ParallaxLayer>
            
            <div className="relative z-10 space-y-20">
              <div className="space-y-8">
                 <span className="font-label text-white/40 font-black uppercase tracking-[0.8em] text-xs block">Final Timeline Adjustment</span>
                 <RevealText 
                  text="CHART YOUR DESTINY" 
                  className="font-headline text-7xl md:text-[12rem] font-black tracking-tighter leading-[0.75] uppercase justify-center italic italic text-white" 
                 />
                 <FadeInWhenVisible delay={0.6}>
                   <p className="text-white/40 text-2xl md:text-4xl max-w-4xl mx-auto italic font-medium leading-[1.2] font-headline uppercase tracking-tighter mt-12 opacity-80">
                      Innovation is not a scheduled event; it's a state of being. Step into the manuscript and define your impact.
                   </p>
                 </FadeInWhenVisible>
              </div>

              <div className="flex justify-center pt-16">
                <MagneticWrapper>
                  <Link to="/dashboard" className="h-28 px-32 bg-primary text-white font-headline font-black text-4xl uppercase tracking-tighter rounded-full flex items-center justify-center gap-8 hover:scale-105 transition-all shadow-[0_40px_100px_rgba(112,42,225,0.4)]">
                    Nexus Login <Terminal size={40} />
                  </Link>
                </MagneticWrapper>
              </div>
            </div>
          </div>
        </FadeInWhenVisible>
      </section>

      <Footer />
    </div>
  );
}
