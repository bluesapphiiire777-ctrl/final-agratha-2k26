import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Layout, Bell, Settings, LogOut, 
  Calendar, Zap, Home, LayoutGrid, ListChecks,
  Search, Settings as SettingsIcon,
  ChevronRight, ExternalLink, MoreVertical,
  Target, Rocket, CheckCircle2, ShieldCheck, Terminal, Clock, Brain,
  Briefcase, Activity, Shield, ArrowRight, Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SCHEDULE_DATA, Event } from '../constants';
import { MagneticWrapper, RevealText, ParallaxLayer, FadeInWhenVisible } from '../components/animations';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const user = {
    name: 'Alex Vardhan',
    email: 'alex.v@example.com',
    id: 'AG26-0042',
    dept: 'Computer Science',
    year: '3rd Year',
    avatar: 'https://picsum.photos/seed/aditya/400/400'
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'events', label: 'My Hubs', icon: LayoutGrid },
    { id: 'schedule', label: 'Timeline', icon: Calendar },
    { id: 'status', label: 'Integrity', icon: ListChecks },
    { id: 'profile', label: 'Protocol', icon: User },
  ];

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen font-sans antialiased selection:bg-violet-600/20 selection:text-violet-700 overflow-x-hidden">
      {/* Sidebar - Desktop Only */}
      <aside className="hidden md:flex fixed left-0 top-0 h-screen w-80 bg-white flex-col p-8 gap-10 z-50 border-r border-slate-100 shadow-2xl shadow-slate-200/20">
        <div className="flex flex-col gap-1 mt-6">
          <h1 className="text-4xl font-black text-slate-950 uppercase tracking-tighter leading-none">AGRATHA</h1>
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-violet-600">Edition 2K26</span>
        </div>
        
        <nav className="flex flex-col gap-2 flex-grow mt-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-4 px-6 py-4 rounded-full transition-all duration-300 text-xs font-bold uppercase tracking-[0.1em] relative group ${
                activeTab === item.id 
                  ? 'bg-violet-600 text-white shadow-xl shadow-violet-600/20' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-violet-600'
              }`}
            >
              <item.icon size={18} className={activeTab === item.id ? 'animate-pulse' : 'text-slate-400 group-hover:text-violet-600 transition-colors'} />
              <span>{item.label}</span>
              {activeTab === item.id && (
                <motion.div 
                  layoutId="activeTabGlow"
                  className="absolute inset-0 bg-violet-600 rounded-full -z-10"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-4">
           <Link to="/events" className="w-full h-14 bg-slate-950 text-white rounded-full font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-violet-600 transition-all shadow-xl hover:shadow-violet-600/30">
             Explore Hubs <ArrowRight size={16} />
           </Link>
           <button className="w-full flex items-center justify-center gap-3 py-3 text-slate-400 hover:text-red-500 transition-colors text-[10px] font-bold uppercase tracking-widest">
             <LogOut size={16} /> Termination sequence
           </button>
        </div>
      </aside>

      {/* Header Area */}
      <header className="fixed top-0 right-0 left-0 md:left-80 z-40 h-24 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-10">
         <div className="flex items-center gap-4 group cursor-default">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 group-hover:text-slate-600 transition-colors">Sector Status: Operational</span>
         </div>
         
         <div className="flex items-center gap-8">
            <div className="hidden lg:flex relative items-center group">
               <Search className="absolute left-5 text-slate-300 group-focus-within:text-violet-600 transition-colors" size={18} />
               <input 
                 type="text" 
                 placeholder="Search transmissions..." 
                 className="w-72 pl-12 pr-6 py-3.5 bg-slate-50 border border-slate-100 rounded-full text-xs font-bold uppercase tracking-widest focus:ring-2 focus:ring-violet-600 focus:bg-white transition-all outline-none shadow-sm" 
               />
            </div>
            
            <div className="flex items-center gap-6">
               <button className="p-3.5 rounded-full bg-slate-50 text-slate-400 border border-slate-100 hover:text-violet-600 hover:bg-white hover:border-violet-200 transition-all relative group">
                  <Bell size={20} />
                  <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white shadow-sm"></span>
               </button>
               
               <div className="flex items-center gap-5 pl-6 border-l border-slate-200">
                  <div className="text-right hidden sm:block">
                     <p className="font-bold text-sm text-slate-900 leading-none">{user.name}</p>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">{user.id}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md ring-2 ring-slate-100">
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  </div>
               </div>
            </div>
         </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-24 md:pl-80 min-h-screen bg-slate-100/30">
        <div className="max-w-7xl mx-auto p-12 space-y-20">
          
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' ? (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                className="space-y-20"
              >
                {/* Welcome Header */}
                <header className="relative space-y-4">
                   <div className="flex items-center gap-3 text-violet-600 bg-violet-50 px-4 py-1.5 rounded-full border border-violet-100 w-fit">
                      <Sparkles size={14} />
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Personal Node Status</span>
                   </div>
                   <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-950 leading-none uppercase">
                     WELCOME BACK, <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-blue-600 drop-shadow-sm">ALEX VARDHAN</span>
                   </h2>
                   <p className="text-xl text-slate-500 max-w-2xl font-medium leading-tight tracking-tight">Your trajectory for <strong className="text-slate-950">AGRATHA 2K26</strong> is looking sharp. Ready for today's sprints?</p>
                </header>

                {/* Summary Row */}
                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: 'Total Syncs', val: '06', icon: Target, color: '#7c3aed' },
                    { label: 'Live Sequence', val: '01', icon: Activity, color: '#3b82f6' },
                    { label: 'Future Nodes', val: '03', icon: Rocket, color: '#f97316' },
                    { label: 'Validated', val: '02', icon: CheckCircle2, color: '#10b981' },
                  ].map((stat, i) => (
                    <FadeInWhenVisible key={i} delay={i * 0.1}>
                      <motion.div 
                        whileHover={{ y: -8 }}
                        className="bg-white p-8 rounded-3xl shadow-xl relative overflow-hidden group border border-slate-100"
                      >
                         <div className="relative z-10 space-y-6">
                            <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center transition-all group-hover:scale-110" style={{ color: stat.color }}>
                               <stat.icon size={26} />
                            </div>
                            <div>
                               <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-1 group-hover:text-slate-900 transition-colors">{stat.label}</p>
                               <p className="text-5xl font-black text-slate-950">{stat.val}</p>
                            </div>
                         </div>
                         <div className="absolute -bottom-4 -right-4 text-[8rem] font-black pointer-events-none transition-colors opacity-5" style={{ color: stat.color }}>{stat.val}</div>
                      </motion.div>
                    </FadeInWhenVisible>
                  ))}
                </section>

                {/* Events & Timeline */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  <div className="lg:col-span-2 space-y-8">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                       <div className="flex items-center gap-4">
                          <LayoutGrid className="text-violet-600" size={28} />
                          <h3 className="text-3xl font-black tracking-tight uppercase text-slate-950">ACTIVE HUBS</h3>
                       </div>
                       <Link to="/events" className="h-12 px-6 bg-slate-50 text-slate-500 rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-violet-600 hover:text-white transition-all shadow-sm flex items-center gap-3">
                          View Hubs <ArrowRight size={16} />
                       </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {(SCHEDULE_DATA as Event[]).slice(0, 2).map((event, i) => (
                        <FadeInWhenVisible key={event.id} delay={i * 0.2}>
                          <div className="bg-white rounded-3xl overflow-hidden shadow-xl group border border-slate-100">
                            <div className="h-48 relative overflow-hidden">
                              <img className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" src={event.image} alt={event.title} referrerPolicy="no-referrer" />
                              <div className={`absolute top-4 left-4 ${i === 0 ? 'bg-violet-600' : 'bg-slate-950'} text-white font-bold text-[10px] px-4 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-2 shadow-md`}>
                                {i === 0 && <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse shadow-[0_0_5px_white]"></span>}
                                {i === 0 ? 'Live Sync' : 'Upcoming'}
                              </div>
                            </div>
                            <div className="p-8 space-y-6">
                              <h4 className="text-2xl font-black leading-tight uppercase tracking-tight text-slate-950 group-hover:text-violet-600 transition-colors line-clamp-1">{event.title}</h4>
                              <div className="flex items-center gap-6 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                                <span className="flex items-center gap-2"><Calendar size={14} className="text-violet-600" /> Day {event.day}</span>
                                <span className="flex items-center gap-2"><Clock size={14} className="text-violet-600" /> {event.time}</span>
                              </div>
                              <button className="w-full py-3.5 bg-slate-50 text-slate-500 font-bold rounded-2xl hover:bg-violet-600 hover:text-white transition-all uppercase text-[10px] tracking-widest shadow-sm">
                                Open Transmission Hub
                              </button>
                            </div>
                          </div>
                        </FadeInWhenVisible>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-1 space-y-8">
                    <div className="border-b border-slate-100 pb-6">
                       <div className="flex items-center gap-4">
                          <Activity className="text-violet-600" size={28} />
                          <h3 className="text-3xl font-black tracking-tight uppercase text-slate-950">PULSE</h3>
                       </div>
                    </div>
                    <FadeInWhenVisible delay={0.4}>
                      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 space-y-10 relative overflow-hidden">
                        <div className="absolute left-10 top-16 bottom-16 w-0.5 bg-slate-100 rounded-full"></div>
                        <div className="space-y-10 relative z-10">
                          {[
                            { time: '09:00 AM', title: 'Initialization', venue: 'Main Atrium, Gate 4', active: true },
                            { time: '10:30 AM', title: 'Data Sprint Start', venue: 'Arena B, 2nd Floor', active: false },
                            { time: '01:00 PM', title: 'Protocol Void', venue: 'Sky Lounge', active: false },
                          ].map((pulse, i) => (
                            <div key={i} className={`flex gap-6 group ${!pulse.active ? 'opacity-40 hover:opacity-100 transition-opacity' : ''}`}>
                              <div className="relative pt-1.5">
                                <div className={`w-5 h-5 rounded-full ${pulse.active ? 'bg-violet-600 shadow-[0_0_10px_rgba(124,58,237,0.4)] ring-4 ring-white' : 'bg-slate-200 ring-2 ring-white'} z-20 relative transition-transform duration-300 group-hover:scale-125`}></div>
                              </div>
                              <div className="space-y-1.5">
                                <span className={`font-bold text-[10px] uppercase tracking-widest ${pulse.active ? 'text-violet-600' : 'text-slate-400'}`}>{pulse.time}</span>
                                <h5 className="font-bold text-lg text-slate-950 uppercase tracking-tight leading-none">{pulse.title}</h5>
                                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">{pulse.venue}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </FadeInWhenVisible>
                  </div>
                </div>

                {/* Status Tracker */}
                <section className="space-y-8">
                  <div className="border-b border-slate-100 pb-6 flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <ShieldCheck className="text-violet-600" size={28} />
                        <h3 className="text-3xl font-black tracking-tight uppercase text-slate-950">INTEGRITY PROGRESS</h3>
                     </div>
                  </div>
                  
                  <FadeInWhenVisible y={30}>
                    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left">
                          <thead>
                            <tr className="bg-slate-50/50">
                              <th className="px-10 py-6 font-bold uppercase tracking-widest text-[10px] text-slate-400">Component Node</th>
                              <th className="px-10 py-6 font-bold uppercase tracking-widest text-[10px] text-slate-400">Sync Tier</th>
                              <th className="px-10 py-6 font-bold uppercase tracking-widest text-[10px] text-slate-400">Validation</th>
                              <th className="px-10 py-6"></th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {[
                              { name: 'Cyber-Sentinel Hack', status: 'Live Sync', progress: 65, icon: Terminal, color: '#7c3aed' },
                              { name: 'Neural Nexus 2.0', status: 'Validated', progress: 100, icon: Brain, color: '#3b82f6' },
                              { name: 'Spark-Grid Design', status: 'Linked', progress: 20, icon: Target, color: '#f97316' },
                            ].map((row, i) => (
                              <tr key={i} className="group hover:bg-slate-50 transition-colors duration-300">
                                <td className="px-10 py-8">
                                  <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:scale-110 group-hover:text-violet-600 transition-all shadow-sm border border-slate-100">
                                      <row.icon size={20} />
                                    </div>
                                    <span className="font-black text-xl uppercase tracking-tight text-slate-950">{row.name}</span>
                                  </div>
                                </td>
                                <td className="px-10 py-8">
                                  <span className="px-4 py-1.5 bg-slate-100 text-slate-500 rounded-full text-[10px] font-bold uppercase tracking-widest group-hover:bg-violet-600 group-hover:text-white transition-colors duration-300">
                                    {row.status}
                                  </span>
                                </td>
                                <td className="px-10 py-8 w-1/4">
                                  <div className="space-y-3">
                                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                      <span>{row.progress === 100 ? 'COMPLETE' : 'IN PROGRESS'}</span>
                                      <span className="text-violet-600">{row.progress}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                                      <motion.div 
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${row.progress}%` }}
                                        viewport={{ once: true }}
                                        className="h-full rounded-full relative"
                                        style={{ backgroundColor: row.color }}
                                      >
                                         <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"></div>
                                      </motion.div>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-10 py-8 text-right">
                                   <button className="w-10 h-10 rounded-full hover:bg-white hover:shadow-md transition-all text-slate-300 hover:text-violet-600 flex items-center justify-center border border-transparent hover:border-slate-200">
                                      <ChevronRight size={20} />
                                   </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </FadeInWhenVisible>
                </section>
              </motion.div>
            ) : (
              <motion.div 
                key={activeTab}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="py-40 text-center space-y-12"
              >
                 <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center mx-auto text-violet-600 border border-slate-100 shadow-xl animate-pulse">
                    {navItems.find(i => i.id === activeTab)?.icon({ size: 36 })}
                 </div>
                 <div className="space-y-4">
                    <h3 className="text-5xl font-black uppercase tracking-tight text-slate-950">{activeTab} node coming online</h3>
                    <p className="text-lg text-slate-500 font-medium tracking-tight max-w-xl mx-auto">Establishing secure connection to the kinetic manuscript. Please stand by for synchronization.</p>
                 </div>
                 <div className="pt-8">
                    <button 
                      onClick={() => setActiveTab('dashboard')}
                      className="px-8 py-3.5 bg-slate-950 text-white font-bold text-xs uppercase tracking-[0.2em] rounded-full hover:bg-violet-600 transition-all shadow-xl"
                    >
                      Return to Command Center
                    </button>
                 </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <footer className="md:hidden fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-md flex items-center justify-around py-6 z-50 border-t border-slate-100 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        {navItems.map((item) => (
          <button 
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-2 transition-all duration-300 ${activeTab === item.id ? 'text-violet-600 scale-110' : 'text-slate-400'}`}
          >
            <item.icon size={20} />
            <span className="text-[10px] font-bold uppercase tracking-widest">{item.id === 'dashboard' ? 'CTRL' : item.id.slice(0, 4).toUpperCase()}</span>
          </button>
        ))}
      </footer>
    </div>
  );
}
