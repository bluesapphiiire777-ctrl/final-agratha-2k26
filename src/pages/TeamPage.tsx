import React, { useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useSpring } from 'motion/react';
import { 
  Linkedin, Twitter, Instagram, Terminal, Database, Brush, 
  User, ExternalLink, ShieldCheck, Globe, Code2, Cpu, Sparkles,
  Zap, ArrowRight, Github, Briefcase, Command
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { TEAM_MEMBERS, DEPARTMENTS_LIST, DEV_TEAM } from '../constants';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { MagneticWrapper, RevealText, ParallaxLayer, FadeInWhenVisible } from '../components/animations';

export default function TeamPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const principal = TEAM_MEMBERS.find(m => m.type === 'Principal');
  const faculty = TEAM_MEMBERS.filter(m => m.type === 'HOD');
  const departments = DEPARTMENTS_LIST;

  return (
    <div ref={containerRef} className="bg-white font-body text-slate-900 antialiased min-h-screen selection:bg-primary selection:text-white overflow-x-hidden">
      <Navbar />

      {/* Progress Bar */}
      <motion.div 
        className="fixed top-20 left-0 right-0 h-1.5 bg-primary z-[60] origin-left shadow-[0_0_10px_rgba(112,42,225,0.5)]"
        style={{ scaleX }}
      />
      
      {/* Visual Infrastructure: Background elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:60px_60px]" />
        
        <ParallaxLayer speed={-0.1} className="absolute inset-0 opacity-10">
           <div className="absolute top-0 left-0 w-full h-[150vh] bg-gradient-to-b from-primary/10 via-transparent to-transparent pointer-events-none"></div>
        </ParallaxLayer>
      </div>

      <main className="relative z-10 pt-48 pb-20">
        {/* SECTION 1: HERO */}
        <section className="px-8 max-w-7xl mx-auto mb-80 text-center relative">
          <div className="relative z-10 space-y-12">
            <FadeInWhenVisible y={-20}>
              <span className="font-label text-primary font-black tracking-[0.8em] uppercase mb-8 block text-xs md:text-sm px-6 py-2 bg-primary/5 rounded-full w-fit mx-auto border border-primary/10 select-none">The Human Protocol</span>
            </FadeInWhenVisible>
            
            <RevealText 
              text="THE ARCHITECTS" 
              className="font-headline text-8xl md:text-[15rem] font-black tracking-tighter text-slate-950 leading-[0.7] uppercase justify-center italic" 
            />
            
            <FadeInWhenVisible delay={0.6}>
              <p className="max-w-4xl mx-auto text-2xl md:text-4xl text-slate-400 font-medium leading-tight italic uppercase tracking-tighter opacity-80 text-balance">
                The Collective Intelligence Navigating the <span className="text-primary not-italic">AGRATHA 2K26</span> Manuscript.
              </p>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.8}>
               <div className="flex justify-center pt-20">
                  <div className="w-1 h-32 bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full animate-pulse"></div>
               </div>
            </FadeInWhenVisible>
          </div>
        </section>

        {/* SECTION 2: PRINCIPAL */}
        <section className="px-8 max-w-7xl mx-auto mb-80">
          {principal && (
            <FadeInWhenVisible y={50}>
              <div className="relative group lg:flex items-center gap-24 p-6 bg-slate-50 border border-slate-100 rounded-[5rem] overflow-hidden shadow-2xl">
                <div className="lg:w-2/5 relative">
                  <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.1)] border-4 border-white">
                    <motion.img 
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 1.5 }}
                      src={principal.image} 
                      alt={principal.name} 
                      className="w-full h-full object-cover transition-all duration-[1.5s]" 
                      referrerPolicy="no-referrer" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
                  </div>
                  {/* Decorative tag */}
                  <div className="absolute -bottom-6 -right-6 bg-primary text-white p-8 rounded-[2rem] shadow-2xl rotate-6 group-hover:rotate-0 transition-transform">
                     <Command size={32} />
                  </div>
                </div>

                <div className="lg:w-3/5 p-12 lg:p-20 space-y-12">
                  <div className="space-y-6">
                    <span className="font-headline text-[10px] font-black text-primary uppercase tracking-[0.5em] px-6 py-2 bg-white rounded-full border border-slate-100 shadow-sm">Chief Command Center</span>
                    <h2 className="font-headline text-7xl md:text-9xl font-black text-slate-950 uppercase tracking-tighter leading-none">{principal.name}</h2>
                    <p className="font-label text-2xl text-slate-400 font-black uppercase tracking-[0.3em] italic">{principal.role}</p>
                  </div>

                  <div className="relative">
                    <div className="absolute -top-10 -left-10 text-primary/10 font-serif text-[15rem] leading-none pointer-events-none select-none">“</div>
                    <p className="text-3xl md:text-4xl text-slate-600 font-medium leading-relaxed italic relative z-10 max-w-2xl uppercase tracking-tighter">
                      Innovation is not just a destination; it's the frequency at which we architect the future. Our students are the nodes of a new technological consciousness.
                    </p>
                  </div>

                  <div className="flex gap-10 pt-10">
                     <div className="w-16 h-16 rounded-full bg-white border border-slate-100 flex items-center justify-center text-slate-300 hover:text-primary transition-all shadow-xl">
                        <Linkedin size={24} />
                     </div>
                     <div className="w-16 h-16 rounded-full bg-white border border-slate-100 flex items-center justify-center text-slate-300 hover:text-primary transition-all shadow-xl">
                        <Twitter size={24} />
                     </div>
                  </div>
                </div>
              </div>
            </FadeInWhenVisible>
          )}
        </section>

        {/* SECTION 3: HODs */}
        <section className="px-8 max-w-7xl mx-auto mb-80">
          <div className="relative mb-40 overflow-hidden">
             <div className="flex flex-col md:flex-row items-end justify-between gap-12 text-center md:text-left relative z-10">
               <div className="space-y-6">
                  <FadeInWhenVisible x={-20}>
                    <span className="text-primary font-headline text-[10px] font-black uppercase tracking-[0.8em] block">Domain Sovereignty</span>
                  </FadeInWhenVisible>
                  <RevealText text="SECTOR LEADS" className="font-headline text-7xl md:text-[11rem] font-black tracking-tighter uppercase leading-[0.8] text-slate-950 italic" />
               </div>
               <FadeInWhenVisible delay={0.4}>
                  <p className="max-w-md text-slate-400 font-black italic text-xl leading-snug md:text-right uppercase tracking-tighter pb-4 opacity-60">
                    Strategic oversight across the primary execution layers of the symposium.
                  </p>
               </FadeInWhenVisible>
             </div>
             {/* Huge background text */}
             <div className="absolute top-0 right-0 text-[30rem] font-black text-slate-100 pointer-events-none -z-10 select-none transform translate-x-20 -translate-y-20">HOD</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
            {faculty.map((member, i) => (
              <FadeInWhenVisible key={member.id} delay={i * 0.1}>
                <motion.div 
                  whileHover={{ y: -20 }}
                  className="group relative bg-white border border-slate-100 rounded-[4rem] p-8 shadow-2xl hover:shadow-primary/10 transition-all duration-1000"
                >
                  <div className="relative aspect-square rounded-[3.5rem] overflow-hidden mb-12 shadow-xl border-4 border-white group-hover:border-primary/20 transition-all duration-1000">
                     <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" 
                      referrerPolicy="no-referrer" 
                     />
                     <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <MagneticWrapper>
                          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-primary shadow-2xl">
                             <ExternalLink size={24} />
                          </div>
                        </MagneticWrapper>
                     </div>
                  </div>
                  
                  <div className="space-y-6 text-center">
                    <h4 className="font-headline text-3xl font-black uppercase text-slate-950 tracking-tighter leading-none">{member.name}</h4>
                    <div className="space-y-3">
                      <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest block leading-none">{member.department} Command</span>
                      <div className="inline-block px-8 py-3 bg-slate-50 text-slate-400 border border-slate-100 rounded-full text-[10px] font-black uppercase tracking-widest group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-700">
                        HOD / Lead
                      </div>
                    </div>
                  </div>
                </motion.div>
              </FadeInWhenVisible>
            ))}
          </div>
        </section>

        {/* SECTION 4: DIGITAL ARCHITECTS */}
        <section className="relative py-80 mb-80 bg-slate-950 overflow-hidden rounded-[8rem] mx-8 shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30"></div>
          
          <ParallaxLayer speed={0.1} className="absolute inset-0 pointer-events-none opacity-20">
             <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary rounded-full blur-[200px]"></div>
             <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary rounded-full blur-[150px]"></div>
          </ParallaxLayer>
          
          <div className="px-8 max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-60 space-y-8">
              <FadeInWhenVisible y={-20}>
                <span className="text-primary font-headline text-[10px] font-black uppercase tracking-[1.5em] block text-center italic">The Neural Infrastructure</span>
              </FadeInWhenVisible>
              <RevealText text="DIGITAL ARCHITECTS" className="font-headline text-8xl md:text-[14rem] font-black text-white uppercase tracking-tighter leading-[0.7] justify-center" />
              <FadeInWhenVisible delay={0.4}>
                <p className="text-white/40 text-2xl font-medium italic uppercase tracking-tighter max-w-2xl mx-auto opacity-60">The core intelligence responsible for weaving the digital manifestation of <span className="text-white">Agratha 2k26</span>.</p>
              </FadeInWhenVisible>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
              {DEV_TEAM.map((dev, i) => (
                <FadeInWhenVisible key={dev.id} delay={i * 0.2}>
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="group relative bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[5rem] p-10 h-full flex flex-col items-center hover:bg-white/10 transition-all duration-1000 shadow-2xl"
                  >
                    {/* Dev Photo */}
                    <div className="relative w-full aspect-[4/5] rounded-[4rem] overflow-hidden mb-12 shadow-2xl border-2 border-white/10">
                       <img 
                        src={dev.image} 
                        alt={dev.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[2.5s] group-hover:scale-110" 
                        referrerPolicy="no-referrer" 
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent group-hover:opacity-0 transition-opacity"></div>
                    </div>
                    
                    <div className="px-6 pb-10 space-y-10 flex-1 flex flex-col items-center text-center">
                      <div className="space-y-4">
                         <div 
                          className="w-20 h-20 rounded-3xl flex items-center justify-center text-white mb-8 mx-auto shadow-2xl transform -rotate-12 group-hover:rotate-0 transition-transform duration-700"
                          style={{ backgroundColor: dev.color }}
                         >
                            {i === 0 ? <Terminal size={40} /> : i === 1 ? <Database size={40} /> : <Brush size={40} />}
                         </div>
                         <h4 className="font-headline text-5xl font-black text-white uppercase tracking-tighter">{dev.role}</h4>
                         <span className="text-[10px] font-black text-primary uppercase tracking-[0.6em] block">{dev.tag}</span>
                      </div>
                      <p className="text-white/50 text-xl italic leading-relaxed font-medium uppercase tracking-tighter">"{dev.desc}"</p>
                      
                      <div className="mt-auto flex flex-col items-center gap-8 pt-12 w-full">
                        <div className="h-px w-full bg-white/5"></div>
                        <div className="flex gap-10">
                          <MagneticWrapper>
                            <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/20 hover:text-white hover:border-white transition-all">
                              <Github size={24} />
                            </div>
                          </MagneticWrapper>
                          <MagneticWrapper>
                            <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/20 hover:text-white hover:border-white transition-all">
                              <Linkedin size={24} />
                            </div>
                          </MagneticWrapper>
                        </div>
                        <span className="font-headline font-black text-white text-2xl uppercase tracking-tighter group-hover:text-primary transition-colors">{dev.name}</span>
                      </div>
                    </div>
                  </motion.div>
                </FadeInWhenVisible>
              ))}
            </div>
            
            {/* Full Team Photo Placeholder (Dynamic Architecture) */}
            <FadeInWhenVisible delay={0.8} y={50}>
               <div className="mt-40 relative group">
                  <div className="aspect-[21/9] rounded-[6rem] overflow-hidden border-4 border-white/10 shadow-3xl">
                     <img 
                      src="https://picsum.photos/seed/tech-team-2k26/1920/800" 
                      alt="Digital Architecture Team" 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[3s]" 
                      referrerPolicy="no-referrer"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                  </div>
                  <div className="absolute bottom-20 left-20 right-20 flex flex-col md:flex-row items-end justify-between gap-12 text-white">
                     <div className="space-y-4">
                        <span className="font-headline text-[10px] font-black uppercase tracking-[0.5em] text-primary">Operational Core</span>
                        <h4 className="font-headline text-6xl font-black uppercase tracking-tighter leading-none">THE ARCHITECTURE COLLECTIVE</h4>
                     </div>
                     <p className="max-w-md text-white/40 italic font-medium uppercase tracking-tighter text-sm">Synchronizing creative vision with technological precision to build the Agratha ecosystem.</p>
                  </div>
               </div>
            </FadeInWhenVisible>
          </div>
        </section>

        {/* SECTION 5: STUDENT COORDINATORS */}
        <section className="px-8 max-w-7xl mx-auto space-y-60">
          <div className="text-center space-y-12">
             <FadeInWhenVisible y={-20}>
              <span className="font-label text-primary font-black tracking-[1em] uppercase text-[10px] block">Kinetic Execution Nodes</span>
             </FadeInWhenVisible>
             <RevealText text="THE SECRETARIAT" className="font-headline text-8xl md:text-[13rem] font-black tracking-tighter uppercase leading-[0.7] text-slate-950 justify-center italic" />
          </div>
          
          {departments.map((dept, dIdx) => (
            <div key={dept.id} className="relative group">
               <div className={`flex flex-col md:flex-row items-baseline gap-12 mb-24 border-b-4 border-slate-100 pb-16 transition-colors duration-1000 group-hover:border-primary/20 ${dIdx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="flex items-center gap-8">
                    <span className="text-8xl font-headline font-black text-primary/10 italic">{String(dIdx + 1).padStart(2, '0')}</span>
                    <h4 className="font-headline text-6xl font-black uppercase tracking-tighter leading-none text-slate-950 group-hover:text-primary transition-colors duration-700">{dept.short || dept.id}</h4>
                  </div>
                  <div className="h-0.5 flex-1 bg-gradient-to-r from-slate-100 via-slate-100 to-transparent hidden md:block group-hover:from-primary group-hover:opacity-10 transition-all duration-1000"></div>
                  <span className="text-slate-300 font-headline tracking-[0.5em] font-black text-xs uppercase">{dept.name}</span>
               </div>
               
               <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <FadeInWhenVisible key={num} delay={num * 0.1}>
                      <motion.div 
                        whileHover={{ y: -15 }}
                        className="group/card relative bg-white rounded-[4rem] p-6 hover:shadow-primary/5 transition-all duration-1000 border border-slate-50 hover:border-primary/20"
                      >
                         <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden mb-10 shadow-2xl border-4 border-white group-hover/card:border-primary/10 transition-all duration-1000">
                            <img 
                              src={`https://picsum.photos/seed/${dept.id}-coord-${num}/500/600`} 
                              alt={`Coordinator ${num}`} 
                              className="w-full h-full object-cover grayscale group-hover/card:grayscale-0 group-hover/card:scale-110 transition-all duration-1000" 
                              referrerPolicy="no-referrer" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent group-hover/card:opacity-100 transition-opacity"></div>
                         </div>
                         <div className="space-y-4 px-4 text-center">
                            <p className="font-headline font-black text-2xl uppercase text-slate-950 tracking-tighter leading-none">NODE {num}</p>
                            <div className="flex items-center justify-center gap-2">
                               <div className="w-2 h-2 rounded-full bg-primary/40 animate-pulse"></div>
                               <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest italic leading-none">Operation Lead</p>
                            </div>
                         </div>
                      </motion.div>
                    </FadeInWhenVisible>
                  ))}
               </div>
            </div>
          ))}

          {/* Infrastructure Stats */}
          <FadeInWhenVisible y={50}>
            <div className="py-80 flex flex-col items-center text-center">
              <div className="relative w-48 h-48 mb-20 group">
                 <motion.div
                   animate={{ rotate: 360 }}
                   transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                   className="absolute inset-0 border-[6px] border-dashed border-primary/10 rounded-full group-hover:border-primary/30 transition-colors"
                 />
                 <motion.div
                   animate={{ rotate: -360 }}
                   transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                   className="absolute inset-8 border-[2px] border-primary/20 rounded-full"
                 />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="text-primary w-16 h-16 animate-pulse" />
                 </div>
              </div>
              <span className="text-primary font-headline font-black text-sm uppercase tracking-[1em] mb-10 block">Transmission Complete</span>
              <h5 className="text-4xl md:text-6xl font-headline font-black uppercase text-slate-950 tracking-tighter max-w-4xl mx-auto italic leading-tight opacity-30 group-hover:opacity-100 transition-opacity duration-1000">
                 Powered by 200+ dedicated individuals working in high-kinetic synchronization to redefine the creative threshold.
              </h5>
            </div>
          </FadeInWhenVisible>
        </section>
      </main>

      {/* FINAL HIGH-IMPACT CTA */}
      <section className="px-8 pb-40 max-w-[1440px] mx-auto overflow-hidden">
        <FadeInWhenVisible y={50}>
          <div className="relative bg-primary rounded-[6rem] p-32 md:p-60 text-center text-white overflow-hidden shadow-[0_50px_100px_-20px_rgba(112,42,225,0.4)] group">
            <ParallaxLayer speed={0.1} className="absolute inset-0 pointer-events-none opacity-20">
               <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white rounded-full blur-[200px]"></div>
            </ParallaxLayer>
            
            <div className="relative z-10 space-y-16">
               <div className="inline-block p-12 bg-white rounded-[4rem] shadow-2xl mb-8 transform group-hover:rotate-12 transition-transform duration-700">
                  <Zap className="text-primary w-24 h-24" fill="currentColor" />
               </div>
               
               <div className="space-y-10">
                 <RevealText text="JOIN THE PROTOCOL" className="text-8xl md:text-[13rem] font-headline font-black tracking-tighter leading-[0.7] uppercase justify-center" />
                 <FadeInWhenVisible delay={0.4}>
                   <p className="text-white/70 text-2xl md:text-4xl max-w-5xl mx-auto italic font-medium leading-relaxed font-headline uppercase tracking-tighter mt-12 opacity-80">
                     Every innovation requires a node. Step into the manuscript and define your kinetic legacy at <span className="text-white">AGRATHA 2K26</span>.
                   </p>
                 </FadeInWhenVisible>
               </div>

               <div className="flex flex-col md:flex-row justify-center items-center gap-10 pt-16">
                 <MagneticWrapper>
                   <Link to="/events" className="h-28 px-28 bg-white text-primary font-headline font-black text-4xl uppercase tracking-tighter rounded-full flex items-center justify-center gap-8 hover:scale-105 transition-all shadow-3xl">
                      Launch Events <ArrowRight size={40} />
                   </Link>
                 </MagneticWrapper>
                 <MagneticWrapper>
                   <Link to="/dashboard" className="h-28 px-28 border-4 border-white/20 text-white font-headline font-black text-4xl uppercase tracking-tighter rounded-full flex items-center justify-center gap-8 hover:scale-105 hover:bg-white/10 hover:border-white transition-all backdrop-blur-3xl">
                      Nexus Login <Briefcase size={40} />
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
