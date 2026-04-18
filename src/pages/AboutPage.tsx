import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Target, Lightbulb, Users, Rocket, Award, 
  CheckCircle2, TrendingUp, ArrowRight, Sparkles, 
  ShieldCheck, Globe, Zap, Cpu, Terminal
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { MagneticWrapper, RevealText, ParallaxLayer, FadeInWhenVisible } from '../components/animations';

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const timeline = [
    { year: '2022', title: 'The Initiation', desc: 'A small spark at AGMR. The first gathering of restless minds aiming to redefine engineering standards.', color: '#702ae1' },
    { year: '2023', title: 'Mass Expansion', desc: 'Boundaries expanded. Participants from across the region brought diverse perspectives to the manuscript.', color: '#0050d4' },
    { year: '2024', title: 'Neural Synergy', desc: 'The brand matured. Industry leaders and academic stalwarts joined the movement as mentors.', color: '#994100' },
    { year: '2025', title: 'Kinetic Peak', desc: 'Technological integration reached a peak. High-fidelity workshops and hackathons became the core.', color: '#eab308' },
    { year: '2026', title: 'AGRATHA 2K26', desc: 'Today it stands as a symbol of opportunity. A premium digital artifact of engineering excellence.', color: '#702ae1', highlighted: true },
  ];

  return (
    <div ref={containerRef} className="bg-white font-body text-slate-900 antialiased min-h-screen selection:bg-primary selection:text-white overflow-x-hidden">
      <Navbar />

      <main>
        {/* SECTION 1: KINETIC HERO (About) */}
        <section className="relative h-[80vh] flex flex-col items-center justify-center overflow-hidden px-8 pt-20 bg-slate-50">
          <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: `radial-gradient(circle, #7c3aed 2px, transparent 2px)`, backgroundSize: '40px 40px' }}></div>
          
          <ParallaxLayer speed={-0.1} className="absolute inset-0 pointer-events-none opacity-50 z-0">
             <motion.div animate={{ scale: [1, 1.2, 1], transform: ['translate(0px, 0px)', 'translate(20px, -20px)', 'translate(0px, 0px)'] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} className="absolute top-20 left-10 w-[30rem] h-[30rem] bg-violet-400/30 rounded-full blur-[100px]"></motion.div>
             <motion.div animate={{ scale: [1, 1.3, 1], transform: ['translate(0px, 0px)', 'translate(-20px, 20px)', 'translate(0px, 0px)'] }} transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }} className="absolute bottom-20 right-10 w-[30rem] h-[30rem] bg-blue-400/30 rounded-full blur-[100px]"></motion.div>
          </ParallaxLayer>

          <div className="max-w-7xl mx-auto text-center relative z-10 space-y-12">
            <div className="space-y-8">
              <FadeInWhenVisible y={-20}>
                <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-blue-100 text-blue-800 font-bold mb-4 shadow-sm tracking-wider uppercase text-sm border border-blue-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-ping"></span>
                  THE HUMAN MISSION
                </div>
              </FadeInWhenVisible>
              
              <div className="overflow-hidden">
                <motion.h1 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                  className="text-6xl md:text-8xl lg:text-[12vw] leading-[0.8] font-black tracking-tighter text-slate-950 mb-10 uppercase justify-center"
                >
                  THE ARCHIVE
                </motion.h1>
              </div>
              
              <FadeInWhenVisible delay={0.6}>
                <p className="max-w-4xl mx-auto text-2xl md:text-3xl text-slate-600 font-medium leading-tight uppercase tracking-tighter text-balance">
                   Documenting the <span className="text-violet-700 font-black">Evolutionary Leap</span> of agrarian engineering at <span className="text-blue-600 font-black">AGMR</span>.
                </p>
              </FadeInWhenVisible>
            </div>
          </div>
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-50">
             <motion.div animate={{ height: ["0px", "60px", "0px"], y: [0, 20, 40] }} transition={{ duration: 2, repeat: Infinity }} className="w-px bg-violet-700"></motion.div>
             <span className="text-[10px] font-black uppercase tracking-[0.4em] text-violet-700">Explore</span>
          </div>
        </section>

        {/* SECTION 2: THE LEGACY TICKER */}
        <div className="w-full bg-slate-950 py-16 relative z-20 overflow-hidden shadow-2xl">
           <motion.div 
             animate={{ x: [0, -2000] }}
             transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
             className="flex whitespace-nowrap gap-32 text-white/10"
           >
              {[...Array(10)].map((_, i) => (
                <div key={i} className="flex gap-32 items-center">
                   <span className="font-headline text-6xl font-black uppercase tracking-tighter hover:text-white transition-colors">ESTABLISHED 2022</span>
                   <ShieldCheck className="text-primary" size={40} />
                   <span className="font-headline text-6xl font-black uppercase tracking-tighter italic hover:text-white transition-colors">AGMR COLLEGIATE</span>
                   <div className="w-4 h-4 rounded-full bg-secondary"></div>
                </div>
              ))}
           </motion.div>
        </div>

        {/* SECTION 3: THE MISSION */}
        <section className="py-40 px-8 bg-slate-50 relative z-20">
           <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: `linear-gradient(to right, #7c3aed 1px, transparent 1px), linear-gradient(to bottom, #7c3aed 1px, transparent 1px)`, backgroundSize: '60px 60px' }}></div>
           
           <div className="container mx-auto max-w-7xl space-y-40 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-40 items-center">
                 <div className="space-y-12">
                    <div className="space-y-6">
                       <FadeInWhenVisible x={-20}>
                        <span className="text-violet-700 font-bold uppercase tracking-[0.6em] text-sm block">Core Definition</span>
                       </FadeInWhenVisible>
                       <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-slate-950 leading-[0.9]">THE<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-blue-600">MISSION</span></h2>
                    </div>
                    <FadeInWhenVisible delay={0.4}>
                      <p className="text-2xl md:text-3xl text-slate-600 font-medium leading-tight tracking-tight max-w-xl">
                         To construct a <span className="text-violet-700 font-bold">High-Fidelity Platform</span> where rural aspiration meets industrial demand.
                      </p>
                    </FadeInWhenVisible>
                    
                    <div className="flex gap-24 pt-10">
                       <div className="space-y-4">
                          <h4 className="font-headline text-7xl font-black text-slate-950 leading-none">50+</h4>
                          <span className="text-[10px] font-black uppercase tracking-widest text-primary italic">Strategic Mentors</span>
                       </div>
                       <div className="space-y-4">
                          <h4 className="font-headline text-7xl font-black text-slate-950 leading-none">200+</h4>
                          <span className="text-[10px] font-black uppercase tracking-widest text-primary italic">Project Artifacts</span>
                       </div>
                    </div>
                 </div>

                 <FadeInWhenVisible delay={0.6}>
                  <div className="relative group">
                    <div className="absolute -inset-10 bg-primary/5 rounded-[6rem] blur-[120px] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative z-10 rounded-[5rem] overflow-hidden border-8 border-slate-50 shadow-3xl transform rotate-3 pt-20">
                      <img 
                        src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800&auto=format&fit=crop" 
                        alt="Mission" 
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-[2s] scale-105 group-hover:scale-110" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-violet-900/40 via-transparent to-transparent"></div>
                    </div>
                  </div>
                 </FadeInWhenVisible>
              </div>

              {/* Pillars Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { title: 'Excellence', icon: Award, desc: 'Highest standards of technical evaluation and clinical performance.' },
                  { title: 'Impact', icon: Zap, desc: 'Ensuring every participant creates a tangible technological footprint.' },
                  { title: 'Unity', icon: Users, desc: 'Fostering a hive-mind of diverse departmental sectors working in sync.' },
                  { title: 'Future', icon: Rocket, desc: 'Propelling rural innovation toward global industrial landscapes.' }
                ].map((item, i) => (
                  <FadeInWhenVisible key={i} delay={i * 0.1}>
                    <motion.div
                      whileHover={{ y: -10, scale: 1.02 }}
                      className="p-10 bg-white border border-slate-100 rounded-3xl shadow-xl shadow-slate-200/50 transition-all duration-300 text-left group hover:shadow-2xl hover:border-violet-200"
                    >
                      <div className="w-16 h-16 rounded-2xl bg-violet-100 flex items-center justify-center mb-8 group-hover:bg-violet-600 transition-colors duration-300">
                        <item.icon className="text-violet-600 group-hover:text-white transition-colors" size={32} />
                      </div>
                      <h3 className="text-2xl font-black uppercase mb-4 text-slate-950 tracking-tight">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed font-medium">{item.desc}</p>
                    </motion.div>
                  </FadeInWhenVisible>
                ))}
              </div>
           </div>
        </section>

        {/* SECTION 4: THE EVOLUTION (TIMELINE) */}
        <section className="py-40 bg-slate-200/50 relative overflow-hidden">
           <div className="absolute w-[800px] h-[800px] rounded-full bg-blue-400/10 blur-[120px] -top-60 -right-40 pointer-events-none"></div>
           <div className="absolute w-[800px] h-[800px] rounded-full bg-violet-400/10 blur-[120px] -bottom-60 -left-40 pointer-events-none"></div>
           
           <div className="container mx-auto px-8 relative z-10 max-w-6xl">
              <div className="text-center mb-32 space-y-6">
                 <FadeInWhenVisible y={-20}>
                  <span className="font-bold uppercase tracking-[0.6em] text-violet-700 text-sm block">Kinetic History</span>
                 </FadeInWhenVisible>
                 <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-slate-950 leading-none">THE EVOLUTION</h2>
              </div>
              
              <div className="relative space-y-20 md:space-y-40">
                 {/* Central Line */}
                 <div className="absolute left-8 md:left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-violet-200 rounded-full"></div>
                 
                 {timeline.map((event, idx) => (
                   <FadeInWhenVisible key={event.year} x={idx % 2 === 0 ? -30 : 30}>
                    <div className={`relative flex items-center group ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row pl-24 md:pl-0`}>
                      {/* Year Node */}
                      <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-16 h-16 bg-violet-600 border-4 border-slate-50 rounded-full z-20 flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-300">
                         <span className="font-bold text-white">{event.year.slice(-2)}</span>
                      </div>

                      <div className="w-full md:w-[45%]">
                         <motion.div 
                          whileHover={{ y: -5, scale: 1.02 }}
                          className={`p-10 bg-white border border-slate-100 rounded-3xl shadow-xl shadow-slate-200/50 transition-all duration-300 ${idx % 2 === 0 ? 'md:text-right text-left' : 'text-left'}`}
                         >
                            <span className="text-7xl font-black text-slate-100 block mb-4 select-none leading-none group-hover:text-violet-50 transition-colors">{event.year}</span>
                            <h4 className="text-3xl font-black uppercase text-slate-950 tracking-tighter mb-4">{event.title}</h4>
                            <p className="text-lg text-slate-600 font-medium leading-relaxed">"{event.desc}"</p>
                         </motion.div>
                      </div>
                      
                      <div className="hidden md:block w-[45%]"></div>
                    </div>
                   </FadeInWhenVisible>
                 ))}
              </div>
           </div>
        </section>

        {/* SECTION 5: INSTITUTION (AGMR) */}
        <section className="py-20 px-8 bg-slate-50 mb-20">
           <div className="container mx-auto max-w-[1400px]">
              <FadeInWhenVisible y={50}>
                <div className="bg-slate-950 rounded-[3rem] p-12 md:p-20 flex flex-col lg:flex-row items-center gap-16 relative overflow-hidden group shadow-2xl">
                  <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: `radial-gradient(circle, #7c3aed 2px, transparent 2px)`, backgroundSize: '20px 20px' }}></div>
                  
                  <ParallaxLayer speed={0.1} className="absolute inset-0 pointer-events-none opacity-40">
                     <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-violet-600 rounded-full blur-[150px]"></div>
                  </ParallaxLayer>

                  <div className="lg:w-1/2 relative z-10 w-full">
                     <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-3xl overflow-hidden border-4 border-white/10 group-hover:border-violet-500/30 transition-all duration-700">
                        <img 
                          src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800&auto=format&fit=crop" 
                          alt="AGMR Campus" 
                          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-[2s]" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                     </div>
                  </div>

                  <div className="lg:w-1/2 relative z-10 space-y-10">
                     <span className="text-violet-400 font-bold uppercase tracking-[0.6em] text-sm block">Institutional Core</span>
                     <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.9]">
                        POWERED BY <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">AGMR</span>
                     </h2>
                     <p className="text-slate-400 text-xl font-medium leading-[1.6]">
                        A.G.M Rural College Engineering stands at the vanguard of technical evolution, fostering high-kinetic talent across the rural engineering landscape.
                     </p>
                     <div className="pt-8">
                        <Link to="/" className="inline-flex h-16 px-10 bg-white text-slate-950 font-black uppercase tracking-tight text-lg rounded-full hover:bg-violet-600 hover:text-white hover:scale-105 transition-all shadow-xl items-center gap-4">
                           Campus Archive <ArrowRight size={24} />
                        </Link>
                     </div>
                  </div>
                </div>
              </FadeInWhenVisible>
           </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
