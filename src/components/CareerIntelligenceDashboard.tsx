import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
 Bot, BookOpen, GraduationCap, FileText, Compass, 
 Award, Briefcase, Globe, Users, BrainCircuit,
 User, Map, Code, CheckCircle2, Search, PenTool,
 MessageSquare, Target, Rocket, Sparkles
} from 'lucide-react';

export default function CareerIntelligenceDashboard() {
 const [activeStep, setActiveStep] = useState(0);

 // 15 Steps of the Career Journey
 const journeySteps = [
 { icon: User, label: "Student", color: "text-blue-500", bg: "bg-blue-100" },
 { icon: BrainCircuit, label: "AI Assessment", color: "text-[#A855F7]", bg: "bg-purple-100" },
 { icon: Map, label: "Roadmap", color: "text-[#FF7A00]", bg: "bg-orange-100" },
 { icon: BookOpen, label: "Free Courses", color: "text-indigo-500", bg: "bg-indigo-100" },
 { icon: Code, label: "Skills", color: "text-cyan-500", bg: "bg-cyan-100" },
 { icon: FileText, label: "Resume Builder", color: "text-emerald-500", bg: "bg-emerald-100" },
 { icon: CheckCircle2, label: "ATS Check", color: "text-green-500", bg: "bg-green-100" },
 { icon: Search, label: "Scholarships", color: "text-[#FF7A00]", bg: "bg-orange-100" },
 { icon: PenTool, label: "Form Assist", color: "text-purple-500", bg: "bg-purple-100" },
 { icon: MessageSquare, label: "Mock Interview", color: "text-blue-500", bg: "bg-blue-100" },
 { icon: Users, label: "Community", color: "text-pink-500", bg: "bg-pink-100" },
 { icon: Award, label: "Certificates", color: "text-yellow-500", bg: "bg-yellow-100" },
 { icon: Briefcase, label: "Internship", color: "text-indigo-500", bg: "bg-indigo-100" },
 { icon: Target, label: "Placement Ready", color: "text-emerald-500", bg: "bg-emerald-100" },
 { icon: Rocket, label: "Dream Job", color: "text-[#FF7A00]", bg: "bg-orange-100" }
 ];

 // Sequentially animate the steps
 useEffect(() => {
 const interval = setInterval(() => {
 setActiveStep((prev) => (prev + 1) % journeySteps.length);
 }, 1500); // 1.5s per step
 return () => clearInterval(interval);
 }, [journeySteps.length]);

 return (
 <div className="relative w-full max-w-6xl mx-auto min-h-[500px] lg:min-h-[700px] flex flex-col items-center justify-center p-4 lg:p-0 overflow-hidden lg:overflow-visible" role="region" aria-label="Interactive Career Intelligence Dashboard">
 
 {/* 
 ====================================================
 BACKGROUND STYLING (Blueprint & Glows)
 ====================================================
 */}
 {/* Blueprint Grid */}
 <div 
 className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
 style={{
 backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)',
 backgroundSize: '40px 40px'
 }}
 />
 
 {/* Massive Soft Glows */}
 <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF7A00] rounded-full blur-[150px] opacity-[0.12] pointer-events-none animate-pulse-slow" />
 <div className="absolute top-1/2 right-1/3 translate-x-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#A855F7] rounded-full blur-[180px] opacity-[0.1] pointer-events-none mix-blend-screen" />
 
 {/* Floating Particles */}
 <div className="absolute inset-0 z-0 pointer-events-none">
 {[...Array(15)].map((_, i) => (
 <motion.div
 key={`particle-${i}`}
 className="absolute w-1.5 h-1.5 bg-[#FF7A00] rounded-full blur-[1px]"
 initial={{ 
 x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
 y: Math.random() * 800, 
 opacity: 0.1 
 }}
 animate={{ 
 y: [null, Math.random() * -200],
 opacity: [0.1, 0.4, 0.1]
 }}
 transition={{ 
 duration: 10 + Math.random() * 10, 
 repeat: Infinity, 
 ease: "linear" 
 }}
 />
 ))}
 </div>

 {/* 
 ====================================================
 CENTER ILLUSTRATION: 15-Step Journey Map
 ====================================================
 */}
 <div className="relative z-10 w-full lg:w-[500px] h-[500px] flex items-center justify-center mb-12 lg:mb-0 lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
 <motion.div 
 animate={{ rotate: 360 }}
 transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
 className="relative w-full h-full"
 >
 {/* Animated Connecting Lines (SVG Circle) */}
 <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 500">
 <circle cx="250" cy="250" r="200" stroke="rgba(168, 85, 247, 0.1)" strokeWidth="2" fill="none" strokeDasharray="4 8" />
 <motion.circle 
 cx="250" cy="250" r="200" 
 stroke="url(#gradient)" strokeWidth="3" fill="none" 
 strokeDasharray="1256" 
 strokeDashoffset={1256 - ((activeStep + 1) / 15) * 1256}
 className="transition-all duration-1000 ease-in-out"
 />
 <defs>
 <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
 <stop offset="0%" stopColor="#FF7A00" />
 <stop offset="100%" stopColor="#A855F7" />
 </linearGradient>
 </defs>
 </svg>

 {/* Render the 15 Nodes in a Circle */}
 {journeySteps.map((step, index) => {
 const angle = (index / journeySteps.length) * Math.PI * 2 - Math.PI / 2;
 const radius = 200;
 const x = 250 + Math.cos(angle) * radius;
 const y = 250 + Math.sin(angle) * radius;
 const isActive = index === activeStep;
 const isPassed = index < activeStep;

 return (
 <div 
 key={index}
 className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center transition-all duration-500"
 style={{ left: `${x}px`, top: `${y}px` }}
 >
 {/* Prevent icons from rotating with the parent container */}
 <motion.div animate={{ rotate: -360 }} transition={{ duration: 120, repeat: Infinity, ease: "linear" }} className="flex flex-col items-center">
 <div className={`
 w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-700 relative
 ${isActive ? 'bg-white scale-125 shadow-[#FF7A00]/40 z-20 border-2 border-[#FF7A00]' : 
 isPassed ? 'bg-white border border-gray-100 scale-100' : 'bg-gray-50/50 scale-90 border border-transparent'}
 `}>
 {isActive && (
 <div className="absolute inset-0 bg-[#FF7A00] blur-md opacity-20 rounded-2xl animate-pulse" />
 )}
 <step.icon className={`w-5 h-5 ${isActive ? 'text-[#FF7A00]' : isPassed ? step.color : 'text-slate-600'}`} />
 </div>
 {/* Tooltip-style label for active step */}
 <div className={`
 absolute top-14 whitespace-nowrap px-3 py-1 bg-white text-slate-900 text-[10px] font-bold rounded-lg shadow-xl
 transition-all duration-300 z-30 pointer-events-none
 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
 `}>
 {step.label}
 </div>
 </motion.div>
 </div>
 );
 })}
 </motion.div>

 {/* Central Core (Laptop + AI Hologram) */}
 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center z-20">
 <motion.div 
 animate={{ y: [0, -8, 0] }} 
 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
 className="w-32 h-32 bg-white/90 rounded-[32px] shadow-sm border border-white flex flex-col items-center justify-center relative overflow-hidden"
 >
 <div className="absolute top-0 w-full h-1/2 bg-gradient-to-b from-[#A855F7]/10 to-transparent" />
 <BrainCircuit className="w-8 h-8 text-[#A855F7] mb-2 animate-pulse" />
 <div className="w-12 h-1 bg-gray-200 rounded-full mb-1" />
 <div className="w-16 h-1 bg-gray-200 rounded-full" />
 </motion.div>
 </div>
 </div>

 {/* 
 ====================================================
 THE 10 FLOATING GLASS CARDS
 ====================================================
 */}
 <div className="w-full relative mt-12 lg:mt-0 z-30 grid grid-cols-2 md:grid-cols-3 gap-3 lg:absolute lg:inset-0 lg:pointer-events-none">
 
 {/* Card 1: AI Mentor */}
 <motion.div 
 animate={{ y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
 className="lg:absolute lg:top-[5%] lg:left-[5%] w-full bg-white/85 border border-gray-100 rounded-[20px] p-3 shadow-xl lg:w-48 pointer-events-auto hover:scale-105 transition-transform"
 >
 <div className="flex items-center gap-2.5">
 <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center relative">
 <Bot className="w-4 h-4 text-[#A855F7]" />
 <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full animate-pulse" />
 </div>
 <div>
 <p className="text-xs font-bold text-gray-800">AI Mentor</p>
 <p className="text-[9px] font-semibold text-green-600 tracking-wider uppercase">Online</p>
 </div>
 </div>
 </motion.div>

 {/* Card 2: Free Courses */}
 <motion.div 
 animate={{ y: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
 className="lg:absolute lg:top-[5%] lg:right-[5%] w-full bg-white/85 border border-gray-100 rounded-[20px] p-3 shadow-xl lg:w-48 pointer-events-auto hover:scale-105 transition-transform"
 >
 <div className="flex items-center gap-2.5">
 <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
 <BookOpen className="w-4 h-4 text-blue-500" />
 </div>
 <div>
 <p className="text-[10px] text-gray-500 font-medium">Free Courses</p>
 <p className="text-sm font-bold text-gray-800">500+</p>
 </div>
 </div>
 </motion.div>

 {/* Card 3: Scholarships */}
 <motion.div 
 animate={{ y: [0, -5, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
 className="lg:absolute lg:top-[30%] lg:-left-[2%] w-full bg-white/85 border border-[#FF7A00]/20 rounded-[20px] p-3 shadow-xl lg:w-48 pointer-events-auto hover:scale-105 transition-transform"
 >
 <div className="flex items-center gap-2.5">
 <div className="w-8 h-8 rounded-xl bg-orange-50 flex items-center justify-center">
 <GraduationCap className="w-4 h-4 text-[#FF7A00]" />
 </div>
 <div>
 <p className="text-[10px] text-gray-500 font-medium">Scholarships</p>
 <p className="text-sm font-bold text-gray-800">150+</p>
 </div>
 </div>
 </motion.div>

 {/* Card 4: Resume ATS */}
 <motion.div 
 animate={{ y: [0, 7, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
 className="lg:absolute lg:top-[30%] lg:-right-[2%] w-full bg-white/85 border border-[#A855F7]/20 rounded-[20px] p-3 shadow-xl lg:w-48 pointer-events-auto hover:scale-105 transition-transform"
 >
 <div className="flex items-center gap-2.5">
 <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center">
 <FileText className="w-4 h-4 text-[#A855F7]" />
 </div>
 <div>
 <p className="text-[10px] text-gray-500 font-medium">Resume ATS</p>
 <p className="text-sm font-bold text-gray-800">94% Match</p>
 </div>
 </div>
 </motion.div>

 {/* Card 5: Career Match */}
 <motion.div 
 animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
 className="lg:absolute lg:top-[55%] lg:-left-[5%] w-full bg-white/85 border border-gray-100 rounded-[20px] p-3 shadow-xl lg:w-48 pointer-events-auto hover:scale-105 transition-transform"
 >
 <div className="flex items-center gap-2.5">
 <div className="w-8 h-8 rounded-xl bg-cyan-50 flex items-center justify-center">
 <Compass className="w-4 h-4 text-cyan-500" />
 </div>
 <div>
 <p className="text-[10px] text-gray-500 font-medium">Career Match</p>
 <p className="text-sm font-bold text-gray-800">96%</p>
 </div>
 </div>
 </motion.div>

 {/* Card 6: Certificates */}
 <motion.div 
 animate={{ y: [0, 5, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
 className="lg:absolute lg:top-[55%] lg:-right-[5%] w-full bg-white/85 border border-gray-100 rounded-[20px] p-3 shadow-xl lg:w-48 pointer-events-auto hover:scale-105 transition-transform"
 >
 <div className="flex items-center gap-2.5">
 <div className="w-8 h-8 rounded-xl bg-yellow-50 flex items-center justify-center">
 <Award className="w-4 h-4 text-yellow-600" />
 </div>
 <div>
 <p className="text-[10px] text-gray-500 font-medium">Certificates</p>
 <p className="text-sm font-bold text-gray-800">12 Earned</p>
 </div>
 </div>
 </motion.div>

 {/* Card 7: Placement Ready */}
 <motion.div 
 animate={{ y: [0, -8, 0] }} transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
 className="lg:absolute lg:bottom-[15%] lg:left-[8%] w-full bg-white/85 border border-emerald-500/20 rounded-[20px] p-3 shadow-xl lg:w-48 pointer-events-auto hover:scale-105 transition-transform"
 >
 <div className="flex items-center gap-2.5">
 <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center">
 <Briefcase className="w-4 h-4 text-emerald-500" />
 </div>
 <div>
 <p className="text-xs font-bold text-gray-800">Placement Ready</p>
 <p className="text-[10px] font-semibold text-emerald-600">92% Prepared</p>
 </div>
 </div>
 </motion.div>

 {/* Card 8: Global Opportunities */}
 <motion.div 
 animate={{ y: [0, 6, 0] }} transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
 className="lg:absolute lg:bottom-[15%] lg:right-[8%] w-full bg-white/85 border border-blue-500/20 rounded-[20px] p-3 shadow-xl lg:w-52 pointer-events-auto hover:scale-105 transition-transform"
 >
 <div className="flex items-center gap-2.5">
 <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
 <Globe className="w-4 h-4 text-blue-500" />
 </div>
 <div>
 <p className="text-[10px] text-gray-500 font-medium">Global Opportunities</p>
 <p className="text-xs font-bold text-gray-800">Available Now</p>
 </div>
 </div>
 </motion.div>

 {/* Card 9: Community */}
 <motion.div 
 animate={{ y: [0, -4, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
 className="lg:absolute lg:bottom-[-2%] lg:left-[30%] w-full bg-white/85 border border-pink-500/20 rounded-[20px] p-3 shadow-xl lg:w-40 pointer-events-auto hover:scale-105 transition-transform"
 >
 <div className="flex items-center gap-2.5">
 <div className="w-8 h-8 rounded-xl bg-pink-50 flex items-center justify-center">
 <Users className="w-4 h-4 text-pink-500" />
 </div>
 <div>
 <p className="text-xs font-bold text-gray-800">Community</p>
 <p className="text-[9px] font-semibold text-green-600 uppercase tracking-wide">Active</p>
 </div>
 </div>
 </motion.div>

 {/* Card 10: Career Intelligence */}
 <motion.div 
 animate={{ y: [0, 5, 0] }} transition={{ duration: 5.1, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
 className="lg:absolute lg:-top-[5%] lg:left-[35%] w-full bg-gradient-to-r from-white/90 to-orange-50/90 border border-[#FF7A00]/30 rounded-[20px] p-3 shadow-xl lg:w-56 pointer-events-auto hover:scale-105 transition-transform"
 >
 <div className="flex items-center gap-2.5">
 <div className="w-8 h-8 rounded-xl bg-[#FF7A00] flex items-center justify-center shadow-md shadow-[#FF7A00]/30">
 <Sparkles className="w-4 h-4 text-slate-900" />
 </div>
 <div>
 <p className="text-xs font-bold text-gray-800">Career Intelligence</p>
 <p className="text-[10px] font-medium text-[#FF7A00]">Powered by AI</p>
 </div>
 </div>
 </motion.div>

 </div>
 </div>
 );
}
