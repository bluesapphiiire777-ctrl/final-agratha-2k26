import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Maximize2, Camera, Trophy, Target, 
  Rocket, Users, Award, ShieldCheck, Zap, 
  ChevronRight, ArrowRight, Sparkles 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { GALLERY_IMAGES, DEP_WINNERS_DATA, DEPARTMENTS_LIST } from '../constants';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { MagneticWrapper, RevealText, ParallaxLayer, FadeInWhenVisible } from '../components/animations';

export default function GalleryPage() {
  const [selectedImg, setSelectedImg] = useState<{ url: string; title: string; category: string } | null>(null);

  const motivationalPoints = [
    { text: 'Apply knowledge in practical scenarios', icon: Target },
    { text: 'Compete in a structured and fair environment', icon: ShieldCheck },
    { text: 'Collaborate with peers across departments', icon: Users },
    { text: 'Gain recognition for effort and performance', icon: Award },
  ];

  return (
    <div className="bg-white font-body text-slate-900 antialiased min-h-screen selection:bg-primary selection:text-white overflow-x-hidden">
      <Navbar />

      {/* SECTION 1 — OPENING */}
      <section className="relative h-[70vh] flex flex-col items-center justify-center px-8 pt-40 pb-20 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <ParallaxLayer speed={-0.1} className="absolute inset-0 pointer-events-none opacity-5">
           <div className="absolute top-20 left-10 w-96 h-96 bg-primary rounded-full blur-[150px]"></div>
           <div className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-secondary rounded-full blur-[200px]"></div>
        </ParallaxLayer>
        
        <div className="max-w-6xl mx-auto text-center space-y-12 relative z-10">
          <div className="space-y-8">
            <FadeInWhenVisible y={-20}>
              <span className="font-label text-primary font-black tracking-[0.8em] uppercase text-xs block mb-8 px-6 py-2 bg-primary/5 rounded-full w-fit mx-auto border border-primary/10 select-none">Visual Intelligence Archive</span>
            </FadeInWhenVisible>
            
            <RevealText 
              text="THE ARCHIVE" 
              className="font-headline text-8xl md:text-[15vw] leading-[0.7] font-black tracking-tighter text-slate-950 mb-10 uppercase justify-center italic" 
            />
            
            <FadeInWhenVisible delay={0.6}>
              <p className="max-w-4xl mx-auto text-2xl md:text-3xl text-slate-400 font-medium leading-tight italic uppercase tracking-tighter opacity-80 text-balance">
                 Transforming ideas into outcomes and <span className="text-primary not-italic">effort into recognition</span>. Highlighting the achievements of students across multiple disciplines.
              </p>
            </FadeInWhenVisible>
          </div>
        </div>
      </section>

      {/* ⚡ SECTION 2 — WHY PARTICIPATE */}
      <section className="py-60 px-8 bg-white relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <div className="space-y-16">
            <div className="space-y-6">
               <FadeInWhenVisible x={-20}>
                <span className="text-primary font-headline text-[10px] font-black uppercase tracking-[0.6em] block">Why Step Into Agratha?</span>
               </FadeInWhenVisible>
               <RevealText text="BEYOND COMPETITION" className="font-headline text-7xl md:text-9xl font-black uppercase tracking-tighter text-slate-950 leading-[0.8]" />
            </div>
            <FadeInWhenVisible delay={0.4}>
              <p className="text-3xl text-slate-500 font-medium leading-tight italic uppercase tracking-tighter max-w-xl">
                 Participation is an opportunity to engage in structured challenges that demand <span className="text-primary not-italic text-stroke">clarity of thought</span> and execution.
              </p>
            </FadeInWhenVisible>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {motivationalPoints.map((point, idx) => (
              <FadeInWhenVisible key={idx} delay={idx * 0.1}>
                <motion.div 
                  whileHover={{ y: -15, scale: 1.02 }}
                  className="p-12 bg-slate-50 border border-slate-100 rounded-[3.5rem] shadow-2xl transition-all duration-700 group hover:bg-primary"
                >
                  <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:bg-white group-hover:text-primary transition-all shadow-xl">
                    <point.icon size={32} />
                  </div>
                  <p className="font-headline font-black text-xl text-slate-950 uppercase tracking-tighter leading-none group-hover:text-white transition-colors">
                    {point.text}
                  </p>
                </motion.div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* 🏆 SECTION 3 — HALL OF FAME */}
      <section className="py-60 px-8 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-8 mb-40">
           <FadeInWhenVisible y={-20}>
            <span className="font-label text-primary font-black tracking-[1em] uppercase text-[10px] block">The Secretariat Archive</span>
           </FadeInWhenVisible>
           <RevealText text="HALL OF FAME" className="font-headline text-8xl md:text-[13rem] font-black uppercase tracking-tighter text-slate-950 leading-none justify-center italic" />
           <p className="mt-12 text-slate-400 text-2xl font-medium italic max-w-4xl mx-auto leading-tight uppercase tracking-tighter">
              Recognizing the active participation and strong performance across technical, cultural, and interdisciplinary events in the previous edition.
           </p>
        </div>

        {/* 🏫 SECTION 4 — DEPARTMENT-WISE WINNERS */}
        <div className="max-w-7xl mx-auto space-y-80">
          {DEP_WINNERS_DATA.map((dept, idx) => (
            <div key={dept.deptId} className="relative group">
              {/* Header */}
              <div className={`flex flex-col md:flex-row gap-32 items-start ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                 <div className="flex-1 space-y-16">
                    <div className="space-y-6">
                       <div className="flex items-center gap-8">
                          <span className="text-8xl font-headline font-black text-primary/10 italic leading-none">{String(idx + 1).padStart(2, '0')}</span>
                          <h3 className="font-headline text-5xl font-black uppercase tracking-tighter text-slate-950 leading-none group-hover:text-primary transition-colors duration-700">{dept.name}</h3>
                       </div>
                       <FadeInWhenVisible x={idx % 2 === 0 ? -20 : 20}>
                        <p className={`text-2xl text-slate-500 leading-tight font-medium italic border-primary pl-8 uppercase tracking-tighter ${idx % 2 === 0 ? 'border-l-8' : 'border-r-8 pr-8 text-right'}`}>
                           {dept.description}
                        </p>
                       </FadeInWhenVisible>
                    </div>

                    {/* Winners Grid */}
                    <div className="grid grid-cols-1 gap-6">
                       {dept.winners.map((winner, wIdx) => (
                         <FadeInWhenVisible key={wIdx} delay={wIdx * 0.1}>
                           <motion.div 
                            whileHover={{ scale: 1.02 }}
                            className="flex flex-col md:flex-row md:items-center justify-between p-10 bg-white border border-slate-100 rounded-[3rem] shadow-xl hover:shadow-2xl transition-all duration-700 group/item"
                           >
                              <div className="flex items-center gap-6">
                                 <div className="w-4 h-4 rounded-full bg-primary/10 group-hover/item:scale-150 transition-transform"></div>
                                 <span className="font-headline text-3xl font-black text-slate-950 uppercase tracking-tighter">{winner.name}</span>
                              </div>
                              <div className="flex items-center gap-6 mt-6 md:mt-0">
                                 <span className="font-headline text-xs font-black uppercase tracking-[0.2em] text-slate-300 italic">{winner.event}</span>
                                 <span className="px-8 py-3 bg-slate-50 text-slate-400 border border-slate-100 rounded-full text-[10px] font-black uppercase tracking-[0.3em] group-hover/item:bg-primary group-hover/item:text-white transition-all shadow-sm">
                                   {winner.position}
                                 </span>
                              </div>
                           </motion.div>
                         </FadeInWhenVisible>
                       ))}
                    </div>
                 </div>

                 {/* Images Grid */}
                 <div className="w-full md:w-[42%] grid grid-cols-2 gap-6 pt-12">
                    {dept.images.map((img, iIdx) => (
                      <FadeInWhenVisible key={iIdx} delay={iIdx * 0.1}>
                        <motion.div 
                          whileHover={{ scale: 1.05 }}
                          className={`overflow-hidden rounded-[4rem] bg-white border-8 border-white shadow-2xl ${iIdx === 0 ? 'col-span-2 aspect-video' : 'aspect-square'}`}
                        >
                           <img src={img} alt="Winner moment" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" referrerPolicy="no-referrer" />
                        </motion.div>
                      </FadeInWhenVisible>
                    ))}
                 </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 🖼️ SECTION 5 — EVENT MOMENTS */}
      <section className="py-80 px-8 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-8 mb-40">
             <FadeInWhenVisible y={-20}>
              <span className="font-label text-primary font-black tracking-[1em] uppercase text-[10px] block">Visual Spectrum Archive</span>
             </FadeInWhenVisible>
             <RevealText text="EVENT MOMENTS" className="font-headline text-8xl md:text-[13rem] font-black uppercase tracking-tighter text-slate-950 leading-none justify-center italic" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
             {GALLERY_IMAGES.map((img, idx) => (
                <FadeInWhenVisible key={idx} delay={idx * 0.05}>
                  <motion.div 
                     whileHover={{ y: -20, scale: 1.02 }}
                     onClick={() => setSelectedImg(img)}
                     className="group relative aspect-square rounded-[5rem] overflow-hidden cursor-pointer shadow-3xl hover:shadow-primary/20 transition-all duration-1000 border-8 border-slate-50"
                  >
                     <img src={img.url} alt={img.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[2s]" referrerPolicy="no-referrer" />
                     <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent p-12 flex flex-col justify-end transform translate-y-full group-hover:translate-y-0 transition-transform duration-700">
                        <span className="text-primary font-headline text-[10px] font-black uppercase tracking-[0.5em] mb-4">{img.category}</span>
                        <h4 className="text-4xl font-headline font-black text-white uppercase tracking-tighter leading-none">{img.title}</h4>
                     </div>
                     <div className="absolute top-12 right-12 w-20 h-20 bg-white/20 backdrop-blur-3xl rounded-[2rem] flex items-center justify-center text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-all shadow-3xl hover:bg-white hover:text-slate-950 scale-0 group-hover:scale-100">
                        <Maximize2 size={32} />
                     </div>
                  </motion.div>
                </FadeInWhenVisible>
             ))}
          </div>
        </div>
      </section>

      {/* ⚡ SECTION 6 — IMPACT STATEMENT */}
      <section className="py-40 px-8 bg-slate-50">
         <FadeInWhenVisible y={50}>
           <div className="max-w-[1400px] mx-auto bg-white rounded-[7rem] p-32 md:p-60 shadow-3xl relative overflow-hidden text-center space-y-16 group">
              <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] group-hover:bg-primary/20 transition-all duration-[2s]"></div>
              
              <div className="flex items-center justify-center gap-12 mb-8">
                 <div className="w-24 h-2 bg-primary/10 rounded-full"></div>
                 <Sparkles className="text-primary animate-bounce" size={60} />
                 <div className="w-24 h-2 bg-primary/10 rounded-full"></div>
              </div>

              <RevealText text="BEYOND PARTICIPATION" className="font-headline text-7xl md:text-9xl font-black uppercase text-slate-950 tracking-tighter leading-none justify-center" />
              <p className="text-3xl md:text-5xl text-slate-400 font-medium italic leading-tight uppercase tracking-tighter max-w-6xl mx-auto opacity-70">
                 Agratha Extending to skill development, <span className="text-primary not-italic">exposure to diverse challenges</span>, and the ability to work within competitive environments.
              </p>
           </div>
         </FadeInWhenVisible>
      </section>

      {/* 🎯 FINAL CTA SECTION */}
      <section className="px-8 pb-40 max-w-[1440px] mx-auto overflow-hidden">
        <FadeInWhenVisible y={50}>
          <div className="relative bg-primary rounded-[6rem] p-32 md:p-60 text-center text-white overflow-hidden shadow-[0_50px_100px_-20px_rgba(112,42,225,0.4)] group">
            <ParallaxLayer speed={0.1} className="absolute inset-0 pointer-events-none opacity-20">
               <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white rounded-full blur-[200px]"></div>
            </ParallaxLayer>
            
            <div className="relative z-10 space-y-16">
               <div className="inline-block p-12 bg-white rounded-[4rem] shadow-2xl mb-8 transform group-hover:-rotate-12 transition-transform duration-700">
                  <Rocket style={{ color: '#702ae1' }} size={100} fill="currentColor" />
               </div>
               
               <div className="space-y-10">
                 <RevealText text="TAKE THE NEXT STEP" className="text-8xl md:text-[13rem] font-headline font-black tracking-tighter leading-[0.7] uppercase justify-center italic" />
                 <FadeInWhenVisible delay={0.4}>
                   <p className="text-white/70 text-2xl md:text-4xl max-w-5xl mx-auto italic font-medium leading-relaxed font-headline uppercase tracking-tighter mt-12 opacity-80">
                      Explore events aligned with your interests and take part in a structured and engaging academic experience.
                   </p>
                 </FadeInWhenVisible>
               </div>

               <div className="flex flex-col md:flex-row justify-center items-center gap-10 pt-16">
                 <MagneticWrapper>
                   <Link to="/events" className="h-28 px-28 bg-white text-primary font-headline font-black text-4xl uppercase tracking-tighter rounded-full flex items-center justify-center gap-8 hover:scale-105 transition-all shadow-3xl">
                      Explore Events <ArrowRight size={40} />
                   </Link>
                 </MagneticWrapper>
                 <MagneticWrapper>
                   <Link to="/dashboard" className="h-28 px-28 border-4 border-white/20 text-white font-headline font-black text-4xl uppercase tracking-tighter rounded-full flex items-center justify-center gap-8 hover:scale-105 hover:bg-white/10 hover:border-white transition-all backdrop-blur-3xl">
                      Nexus Register <Zap size={40} />
                   </Link>
                 </MagneticWrapper>
               </div>
            </div>
          </div>
        </FadeInWhenVisible>
      </section>

      <Footer />

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white flex items-center justify-center p-8 md:p-32"
          >
             <button 
              onClick={() => setSelectedImg(null)}
              className="absolute top-12 right-12 w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center text-slate-950 hover:bg-primary hover:text-white transition-all z-[110] shadow-3xl group"
             >
                <X size={48} className="group-hover:rotate-90 transition-transform" />
             </button>
             
             <motion.div
               layoutId={selectedImg.url}
               className="relative max-w-[1600px] w-full h-full flex flex-col md:flex-row gap-20 items-center justify-center"
             >
                <div className="w-full md:w-[75%] h-full rounded-[5rem] overflow-hidden bg-slate-50 border-8 border-slate-100 shadow-[0_60px_120px_-30px_rgba(0,0,0,0.2)]">
                   <img 
                    src={selectedImg.url} 
                    alt={selectedImg.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                   />
                </div>
                <div className="w-full md:w-[25%] space-y-16 text-center md:text-left">
                   <div className="space-y-6">
                      <span className="text-primary font-headline text-xs font-black uppercase tracking-[0.5em] block">{selectedImg.category}</span>
                      <h2 className="text-7xl font-headline font-black text-slate-950 tracking-tighter uppercase leading-[0.8] italic">{selectedImg.title}</h2>
                      <div className="h-2 w-32 bg-primary rounded-full md:ml-0 mx-auto"></div>
                   </div>
                   <p className="text-slate-400 font-medium italic text-2xl leading-tight uppercase tracking-tighter opacity-70">
                     A high-fidelity digital artifact captured during the previous cycle of innovation execution.
                   </p>
                   <div className="flex items-center space-x-8 justify-center md:justify-start pt-12 group">
                      <div className="w-20 h-20 rounded-[2rem] bg-slate-50 flex items-center justify-center text-slate-200 group-hover:text-primary group-hover:bg-primary/5 transition-all">
                         <Camera size={32} />
                      </div>
                      <div className="space-y-1">
                         <span className="text-[10px] font-headline font-black uppercase tracking-widest text-slate-300 block">Metadate Status</span>
                         <span className="text-sm font-headline font-black uppercase tracking-widest text-slate-400">Captured: 2024 Spectrum</span>
                      </div>
                   </div>
                </div>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
