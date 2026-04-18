import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'motion/react';
import { 
  Rocket, ArrowRight, Code, 
  Zap, Building2, FlaskConical,
  Terminal, ShieldCheck,
  Cpu, LayoutGrid, Award, Users, Palette, Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }
  
  return (
    <div ref={containerRef} className="relative w-full bg-slate-50 text-slate-900 overflow-x-hidden selection:bg-violet-600 selection:text-white font-sans bg-[linear-gradient(to_right,#8b5cf60a_1px,transparent_1px),linear-gradient(to_bottom,#8b5cf60a_1px,transparent_1px)] bg-[size:40px_40px]">
      <Navbar />

      {/* HERO SECTION */}
      <header 
        onMouseMove={handleMouseMove}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 group"
      >
        <motion.div
           className="pointer-events-none absolute -inset-px transition duration-300 z-0"
           style={{
              background: useMotionTemplate`
                radial-gradient(
                  800px circle at ${mouseX}px ${mouseY}px,
                  rgba(124, 58, 237, 0.15),
                  transparent 80%
                )
              `,
           }}
        />
        
        {/* Floating Gradient Blobs */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], transform: ['translate(0px, 0px)', 'translate(20px, -20px)', 'translate(0px, 0px)'] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-[30rem] h-[30rem] bg-violet-400/30 rounded-full blur-[100px]" 
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], transform: ['translate(0px, 0px)', 'translate(-20px, 20px)', 'translate(0px, 0px)'] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 -right-20 w-[30rem] h-[30rem] bg-blue-400/30 rounded-full blur-[100px]" 
        />

        {/* Floating Decorative Elements */}
        <motion.div
           animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }}
           transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
           className="absolute top-40 right-[15%] opacity-20 text-violet-600 hidden lg:block"
        >
           <Activity size={120} strokeWidth={1} />
        </motion.div>

        <motion.div
           animate={{ y: [0, 40, 0], rotate: [0, -20, 0] }}
           transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
           className="absolute bottom-40 left-[10%] opacity-20 text-blue-600 hidden lg:block"
        >
           <LayoutGrid size={150} strokeWidth={1} />
        </motion.div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-8 text-center pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-blue-100 text-blue-800 font-bold mb-8 shadow-sm tracking-wider uppercase text-sm border border-blue-200 backdrop-blur-md bg-opacity-50"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-ping"></span>
            A.G.M Rural College of Engineering Technology
          </motion.div>
          
          <div className="overflow-hidden mb-2">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="text-6xl md:text-8xl lg:text-9xl font-black uppercase leading-[1.1] tracking-tighter text-slate-950"
            >
              AGRATHA 2K26
            </motion.h1>
          </div>

          <div className="overflow-hidden pt-2 pb-4">
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            >
              <span className="text-6xl md:text-8xl lg:text-9xl font-black uppercase leading-[1.1] tracking-tighter block text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-blue-600 filter drop-shadow-sm opacity-90 py-2" style={{ WebkitTextStroke: "1px #7c3aed" }}>
                INNOVATION
              </span>
            </motion.div>
          </div>

          <div className="overflow-hidden">
            <motion.h1 
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
              className="text-6xl md:text-8xl lg:text-9xl font-black uppercase leading-[1.1] tracking-tighter text-violet-700 mt-2"
            >
              COLLABORATION
            </motion.h1>
          </div>
          
          <motion.p 
            initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-10 max-w-2xl mx-auto text-lg md:text-xl text-slate-600 font-medium"
          >
            A Platform for Innovation, Competition, and Collaboration. Experience the intersection of technology and creativity in our biggest technical fest yet.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8, type: "spring" }}
            className="mt-12 flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <Link to="/events" className="w-full md:w-auto px-10 py-5 bg-violet-700 text-white rounded-full font-black text-xl tracking-tight shadow-2xl shadow-violet-700/40 hover:-translate-y-1 hover:shadow-violet-700/60 hover:scale-105 transition-all duration-300">
              EXPLORE THE FUTURE
            </Link>
            <Link to="/about" className="w-full md:w-auto px-10 py-5 bg-white text-violet-700 border-2 border-violet-200 rounded-full font-black text-xl tracking-tight hover:bg-violet-50 hover:-translate-y-1 hover:scale-105 transition-all duration-300">
              VIEW RULEBOOK
            </Link>
          </motion.div>
        </div>
      </header>

      {/* LIVE STATS */}
      <section className="relative z-20 py-20 bg-slate-200/50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: '08+', label: 'Departments', color: 'text-violet-700' },
              { num: '50+', label: 'Grand Events', color: 'text-blue-600' },
              { num: '3.5k', label: 'Registrations', color: 'text-orange-600' },
              { num: '12+', label: 'Industry Partners', color: 'text-slate-900' }
            ].map((stat, i) => (
              <div key={i} className="p-8 bg-white rounded-3xl shadow-xl shadow-slate-200/50 flex flex-col items-center text-center transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border border-slate-100">
                <span className={`text-5xl md:text-6xl font-black mb-2 tracking-tighter ${stat.color}`}>{stat.num}</span>
                <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-slate-500">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTION */}
      <section className="py-32 bg-slate-50" id="overview">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative group perspective-1000">
            <div className="absolute -top-6 -left-6 w-full h-full border-4 border-violet-200 rounded-[2.5rem] -z-10 rotate-3 transition-transform duration-500 group-hover:rotate-6"></div>
            <img alt="Overview" className="w-full h-[600px] object-cover rounded-[2.5rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 z-10 relative" src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop" />
            <div className="absolute -bottom-6 -right-6 p-8 bg-violet-700 rounded-3xl text-white shadow-2xl max-w-xs transform group-hover:-translate-y-4 group-hover:translate-x-4 transition-transform duration-500 z-20">
              <h4 className="text-2xl font-black mb-2 tracking-tight">2026 EDITION</h4>
              <p className="text-sm opacity-90 font-medium leading-relaxed">Rewriting the manuscript of technical excellence through peer collaboration.</p>
            </div>
          </div>
          
          <div className="space-y-8">
            <div>
              <span className="text-orange-600 font-bold uppercase tracking-[0.2em] mb-4 block">Our Philosophy</span>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tighter">
                WHERE CODE MEETS <span className="text-violet-700 italic block">CREATIVITY.</span>
              </h2>
              <p className="text-lg text-slate-600 mb-12 leading-relaxed font-medium">
                Agratha 2K26 is more than a fest; it's a convergence of the sharpest minds across disciplines. We bridge the gap between theoretical knowledge and industrial application through high-stakes competition and immersive workshops.
              </p>
            </div>
            
            <div className="space-y-8">
              <div className="flex gap-6 items-start group">
                <div className="w-16 h-16 rounded-2xl bg-violet-100 flex items-center justify-center flex-shrink-0 text-violet-700 group-hover:bg-violet-700 group-hover:text-white transition-colors duration-300 shadow-sm">
                  <Rocket size={32} strokeWidth={2.5} />
                </div>
                <div>
                  <h4 className="font-bold text-2xl mb-2 text-slate-900">Accelerated Growth</h4>
                  <p className="text-slate-500 font-medium tracking-wide">Intensive hackathons and design sprints to push your limits.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start group">
                <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center flex-shrink-0 text-blue-700 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                  <Users size={32} strokeWidth={2.5} />
                </div>
                <div>
                  <h4 className="font-bold text-2xl mb-2 text-slate-900">Global Network</h4>
                  <p className="text-slate-500 font-medium tracking-wide">Connect with 5000+ students and industry mentors worldwide.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE HIGHLIGHTS */}
      <section className="py-32 bg-slate-200/50 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="flex justify-between items-end mb-20">
            <div className="max-w-3xl">
              <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.1] tracking-tighter">
                CHOOSE YOUR <span className="text-blue-600 underline decoration-orange-400/50 decoration-8 underline-offset-8">TRAJECTORY.</span>
              </h2>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative bg-white p-12 rounded-[3.5rem] transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:shadow-violet-500/20 border border-slate-100">
              <div className="w-20 h-20 bg-violet-100 rounded-[1.5rem] flex items-center justify-center mb-10 group-hover:bg-violet-700 group-hover:text-white transition-colors duration-500 text-violet-700">
                <Code size={40} strokeWidth={2.5} />
              </div>
              <h3 className="text-3xl font-black mb-6 tracking-tight text-slate-900">Tech-Core</h3>
              <p className="text-slate-500 mb-12 leading-relaxed font-medium text-lg">Hackathons, coding duels, and robotics arenas for the hardware and software enthusiasts.</p>
              <div className="h-2 w-16 bg-violet-600 group-hover:w-full transition-all duration-700 rounded-full"></div>
            </div>
            
            <div className="group relative bg-white p-12 rounded-[3.5rem] transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:shadow-blue-500/20 border border-slate-100">
              <div className="w-20 h-20 bg-blue-100 rounded-[1.5rem] flex items-center justify-center mb-10 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500 text-blue-600">
                <Palette size={40} strokeWidth={2.5} />
              </div>
              <h3 className="text-3xl font-black mb-6 tracking-tight text-slate-900">Cultural Blast</h3>
              <p className="text-slate-500 mb-12 leading-relaxed font-medium text-lg">Music, dance, and theater that showcase the vibrant spirit of our creative community.</p>
              <div className="h-2 w-16 bg-blue-600 group-hover:w-full transition-all duration-700 rounded-full"></div>
            </div>
            
            <div className="group relative bg-white p-12 rounded-[3.5rem] transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:shadow-orange-500/20 border border-slate-100">
              <div className="w-20 h-20 bg-orange-100 rounded-[1.5rem] flex items-center justify-center mb-10 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-500 text-orange-600">
                <Award size={40} strokeWidth={2.5} />
              </div>
              <h3 className="text-3xl font-black mb-6 tracking-tight text-slate-900">Elite Arenas</h3>
              <p className="text-slate-500 mb-12 leading-relaxed font-medium text-lg">High-stakes gaming tournaments and professional esports leagues with massive prize pools.</p>
              <div className="h-2 w-16 bg-orange-600 group-hover:w-full transition-all duration-700 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* EVENTS PREVIEW */}
      <section className="py-32 bg-slate-50" id="events">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-24 flex flex-col items-center">
            <h2 className="text-5xl md:text-7xl font-black mb-8 uppercase tracking-tighter text-slate-900">Featured Events</h2>
            <div className="w-32 h-3 bg-violet-600 rounded-full"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="relative group cursor-pointer overflow-hidden rounded-[3rem] h-[550px] flex items-end p-8 md:p-12 rotate-1 hover:rotate-0 transition-all duration-700 shadow-2xl">
              <img alt="Hackathon" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
              
              <div className="relative z-10 bg-white/10 backdrop-blur-xl p-10 rounded-[2rem] border border-white/20 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                  <span className="px-5 py-2 bg-violet-600 rounded-full text-xs font-black tracking-widest text-white uppercase shadow-lg shadow-violet-600/30">24H SPRINT</span>
                  <span className="text-emerald-400 font-black tracking-wider text-lg">$5,000 PRIZE</span>
                </div>
                <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter">AGRATHA-HACK</h3>
                <p className="text-slate-300 font-medium text-lg">Build the next generation of AI-driven tools in 24 hours.</p>
              </div>
            </div>
            
            <div className="relative group cursor-pointer overflow-hidden rounded-[3rem] h-[550px] flex items-end p-8 md:p-12 -rotate-1 hover:rotate-0 transition-all duration-700 shadow-2xl lg:mt-24">
              <img alt="Robotics" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src="https://images.unsplash.com/photo-1546776310-eef45dd6d63c?q=80&w=800&auto=format&fit=crop" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
              
              <div className="relative z-10 bg-white/10 backdrop-blur-xl p-10 rounded-[2rem] border border-white/20 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                  <span className="px-5 py-2 bg-blue-600 rounded-full text-xs font-black tracking-widest text-white uppercase shadow-lg shadow-blue-600/30">HARDWARE</span>
                  <span className="text-emerald-400 font-black tracking-wider text-lg">TROPHY</span>
                </div>
                <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter">ROBO-STRYKE</h3>
                <p className="text-slate-300 font-medium text-lg">Unleash your metal warriors in the most aggressive bot arena yet.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEPARTMENTS SECTION */}
      <section className="py-32 bg-slate-200/50 relative" id="departments">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-4 gap-6">
            <div className="lg:col-span-2 p-12 lg:p-16 bg-slate-950 rounded-[3rem] text-white flex flex-col justify-between shadow-2xl hover:shadow-violet-900/20 transition-shadow">
              <div className="mb-12">
                <h2 className="text-5xl md:text-6xl font-black mb-8 leading-[1.1] tracking-tighter uppercase">DEPARTMENTS OF <span className="text-violet-400 block mt-2">EXCELLENCE.</span></h2>
                <p className="text-slate-400 text-xl font-medium max-w-md leading-relaxed">Every discipline brings a unique perspective to the kinetic ecosystem.</p>
              </div>
              <div className="flex flex-wrap gap-4">
                <span className="px-6 py-3 rounded-full border-2 border-slate-700 text-sm font-bold tracking-wider text-slate-300 hover:bg-slate-800 transition-colors cursor-default">Innovation Labs</span>
                <span className="px-6 py-3 rounded-full border-2 border-slate-700 text-sm font-bold tracking-wider text-slate-300 hover:bg-slate-800 transition-colors cursor-default">R&D Hubs</span>
                <span className="px-6 py-3 rounded-full border-2 border-slate-700 text-sm font-bold tracking-wider text-slate-300 hover:bg-slate-800 transition-colors cursor-default">Startup Cells</span>
              </div>
            </div>
            
            {[
              { id: 'CSE', name: 'Computer Science', color: 'bg-violet-700', hoverColor: 'hover:bg-violet-700', textColor: 'text-violet-700' },
              { id: 'AIML', name: 'Artificial Intelligence', color: 'bg-blue-600', hoverColor: 'hover:bg-blue-600', textColor: 'text-blue-600' },
              { id: 'EEE', name: 'Electrical & Electronics', color: 'bg-orange-500', hoverColor: 'hover:bg-orange-500', textColor: 'text-orange-500' },
              { id: 'EC', name: 'Electronics & Comm', color: 'bg-indigo-600', hoverColor: 'hover:bg-indigo-600', textColor: 'text-indigo-600' },
              { id: 'CIVIL', name: 'Civil Engineering', color: 'bg-emerald-600', hoverColor: 'hover:bg-emerald-600', textColor: 'text-emerald-600' },
              { id: 'MECH', name: 'Mechanical Engineering', color: 'bg-rose-600', hoverColor: 'hover:bg-rose-600', textColor: 'text-rose-600' },
              { id: 'CSD', name: 'Computer Science & Design', color: 'bg-pink-600', hoverColor: 'hover:bg-pink-600', textColor: 'text-pink-600' },
              { id: 'SCIENCE', name: 'Basic Science', color: 'bg-cyan-600', hoverColor: 'hover:bg-cyan-600', textColor: 'text-cyan-600' },
            ].map((dept, i) => (
              <div key={i} className={`p-10 bg-white rounded-[3rem] ${dept.hoverColor} transition-all duration-500 group shadow-xl hover:shadow-2xl hover:-translate-y-4 flex flex-col justify-center cursor-pointer border border-slate-100`}>
                <div className={`${dept.textColor} text-5xl font-black mb-6 group-hover:text-white transition-colors duration-500 tracking-tighter`}>{dept.id}</div>
                <p className="text-slate-500 font-medium group-hover:text-white/90 transition-colors duration-500 leading-relaxed">{dept.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-32 bg-slate-50" id="gallery">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter uppercase text-slate-900">THE MANUSCRIPT IN MOTION</h2>
            <p className="text-2xl text-slate-500 font-medium">Visual log of chronological achievements.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-h-[800px]">
            <div className="rounded-[3rem] overflow-hidden md:row-span-2 shadow-2xl relative group border-[6px] border-white cursor-pointer h-full">
              <img alt="Gallery 1" className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110" src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop" />
              <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/0 transition-colors duration-500"></div>
            </div>
            <div className="rounded-[3rem] overflow-hidden md:col-span-2 shadow-2xl relative group border-[6px] border-white cursor-pointer h-full">
              <img alt="Gallery 2" className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110" src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop" />
              <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/0 transition-colors duration-500"></div>
            </div>
            <div className="rounded-[3rem] overflow-hidden shadow-2xl relative group border-[6px] border-white cursor-pointer h-[250px] md:h-auto">
              <img alt="Gallery 3" className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110" src="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop" />
              <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/0 transition-colors duration-500"></div>
            </div>
            <div className="rounded-[3rem] overflow-hidden md:col-span-2 shadow-2xl relative group border-[6px] border-white cursor-pointer h-[250px] md:h-auto">
              <img alt="Gallery 4" className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110" src="https://images.unsplash.com/photo-1546776310-eef45dd6d63c?q=80&w=800&auto=format&fit=crop" />
              <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/0 transition-colors duration-500"></div>
            </div>
            <div className="rounded-[3rem] overflow-hidden shadow-2xl relative group border-[6px] border-white cursor-pointer h-[250px] md:h-auto">
              <img alt="Gallery 5" className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110" src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop" />
              <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/0 transition-colors duration-500"></div>
            </div>
          </div>
          
          <div className="mt-20 text-center">
            <Link to="/gallery" className="inline-flex items-center gap-4 text-violet-700 font-black tracking-widest uppercase hover:text-violet-800 transition-colors text-xl border-b-4 border-violet-200 hover:border-violet-700 pb-2">
              VIEW FULL GALLERY <ArrowRight size={28} className="translate-y-[2px]" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY PARTICIPATE */}
      <section className="py-40 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`, backgroundSize: '80px 80px' }}></div>
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <h2 className="text-6xl md:text-8xl font-black mb-32 tracking-tighter text-center">WHY <span className="text-violet-400">PARTICIPATE?</span></h2>
          
          <div className="grid md:grid-cols-4 gap-12 text-left">
            {[
              { num: '01', title: 'SKILL UP', desc: 'Real-world challenges that go beyond textbooks and traditional curricula.' },
              { num: '02', title: 'RECOGNITION', desc: 'Certificates from leading tech bodies and national recognition for winners.' },
              { num: '03', title: 'REWARDS', desc: 'Prize pools exceeding $25,000 across multiple technical categories.' },
              { num: '04', title: 'PLACEMENT', desc: 'Direct interview opportunities with our premium sponsorship partners.' }
            ].map((item, i) => (
              <div key={i} className="group cursor-default relative">
                <div className="text-violet-900/40 font-black text-[8rem] mb-6 italic group-hover:opacity-100 group-hover:text-violet-600 transition-all duration-500 leading-none absolute -top-16 -left-6 -z-10 group-hover:-translate-y-4">{item.num}</div>
                <h4 className="text-3xl font-black mb-6 tracking-tight">{item.title}</h4>
                <p className="text-slate-400 font-medium leading-relaxed text-lg max-w-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-40 bg-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-violet-600/5 -z-10"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-400/20 rounded-full blur-[150px] -z-10"></div>
        
        <div className="max-w-5xl mx-auto px-8 text-center relative z-10">
          <div className="w-28 h-28 bg-violet-700 text-white rounded-[2rem] flex items-center justify-center mx-auto mb-16 shadow-2xl shadow-violet-700/40 animate-[bounce_4s_infinite]">
            <Rocket size={56} strokeWidth={2.5} />
          </div>
          
          <h2 className="text-7xl md:text-9xl font-black tracking-tighter mb-12 text-slate-900 leading-[1.1] uppercase">
            SECURE YOUR <span className="text-violet-700 block">LEGACY.</span>
          </h2>
          
          <p className="text-2xl md:text-3xl text-slate-500 mb-16 font-medium max-w-3xl mx-auto leading-relaxed">
            The manuscript is being written. Will your name be in it? Registration closes in 14 days.
          </p>
          
          <button className="bg-violet-700 hover:bg-violet-800 text-white px-16 py-8 rounded-full font-black text-2xl shadow-2xl shadow-violet-700/30 transition-all duration-300 hover:scale-105 active:scale-95 group inline-flex items-center gap-6 tracking-tight">
            REGISTER FOR 2K26 
            <ArrowRight size={32} strokeWidth={3} className="group-hover:translate-x-3 transition-transform" />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
