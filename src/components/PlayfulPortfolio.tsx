import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { 
  ExternalLink, 
  Github, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Terminal, 
  ShieldCheck, 
  BookOpen,
  ArrowUpRight,
  Send,
  Check
} from 'lucide-react';

export interface ProjectItem {
  title: string;
  description: string;
  detailedDescription: string;
  images: string[];
  tags: string[];
  github: string;
  live: string;
}

export interface WritingItem {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  type: string;
  style: string;
  image: string;
}

interface PlayfulPortfolioProps {
  projects: ProjectItem[];
  writings: WritingItem[];
  onOpenProjectModal?: (project: ProjectItem) => void;
}

export function PlayfulPortfolio({ projects, writings, onOpenProjectModal }: PlayfulPortfolioProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleOpenProject = (project: ProjectItem) => {
    if (onOpenProjectModal) {
      onOpenProjectModal(project);
    } else {
      setSelectedProject(project);
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setContactName('');
      setContactEmail('');
      setContactMsg('');
      setTimeout(() => setIsSent(false), 5000);
    }, 1200);
  };

  return (
    <div className="w-full bg-[#faf8f5] dark:bg-[#0c0c0d] text-[#1c1917] dark:text-[#f5f5f4] transition-colors pt-24 pb-20">
      {/* Container with spacious padding */}
      <div className="max-w-5xl mx-auto px-6 sm:px-10 md:px-16">
        
        {/* ===================== HERO SECTION ===================== */}
        <section className="relative pt-12 md:pt-20 pb-20 md:pb-28">
          
          {/* Top Left Hand-drawn Doodle */}
          <div className="flex items-center gap-2 mb-6">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" className="text-[#a8a29e] dark:text-stone-500 rotate-[-12deg]">
              <path d="M6 10 C 14 6, 22 14, 20 24 M 20 24 L 14 20 M 20 24 L 26 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="font-['Caveat',cursive] text-2xl md:text-3xl text-stone-500 dark:text-stone-400 font-semibold tracking-wide">
              Hi, I'm Habeeb
            </span>
          </div>

          {/* Main Playful Headline */}
          <div className="relative">
            <h1 className="font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] leading-[1.12] tracking-tight text-[#1c1917] dark:text-[#f5f5f4] max-w-4xl">
              I blend legal frameworks with code &amp; AI to build systems that just...{' '}
              <span className="relative inline-block my-1.5 align-middle">
                <span className="relative z-10 inline-flex items-center px-4 md:px-6 py-1 md:py-1.5 bg-[#c24b10] text-white font-extrabold rounded-full text-2xl sm:text-3xl md:text-4xl shadow-sm transform -rotate-1 transition-transform hover:rotate-1">
                  make sense
                </span>
                <span className="absolute -inset-1 bg-[#ea580c]/30 rounded-full blur-sm -z-0"></span>
              </span>
              {' '}
              <span className="inline-block text-3xl sm:text-4xl md:text-5xl align-middle ml-1">👀</span>
            </h1>

            {/* Top Right Hand-drawn Annotation Note */}
            <div className="mt-8 md:mt-4 md:absolute md:top-1 md:right-0 md:translate-x-4 max-w-xs text-right">
              <div className="inline-flex items-start gap-1 text-left bg-stone-100/80 dark:bg-stone-900/80 p-3 rounded-2xl border border-stone-200/50 dark:border-stone-800 backdrop-blur-sm shadow-sm">
                <span className="text-sm">✍️</span>
                <p className="font-['Caveat',cursive] text-lg sm:text-xl text-stone-600 dark:text-stone-300 leading-tight">
                  Law student &amp; developer building systems that think before they act.
                </p>
              </div>
            </div>
          </div>

          {/* ===================== CENTER CHARACTER & HERE'S HOW ===================== */}
          <div className="mt-20 md:mt-28 flex flex-col items-center justify-center text-center relative">
            
            {/* Thought annotation above avatar */}
            <div className="relative mb-2">
              <div className="flex flex-col items-center">
                <span className="font-['Caveat',cursive] text-xl md:text-2xl text-stone-500 dark:text-stone-400 font-semibold tracking-wide">
                  Okay so... how do I do that?
                </span>
                {/* Little downward sketch line */}
                <svg width="12" height="18" viewBox="0 0 12 18" fill="none" className="text-stone-400 dark:text-stone-500 mt-0.5">
                  <path d="M6 0 L6 14 M2 10 L6 16 L10 10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

            {/* Avatar Container with Radiating Sketch Rays */}
            <div className="relative w-48 h-48 md:w-56 md:h-56 flex items-center justify-center my-2">
              
              {/* Radiating Hand-drawn Rays (matching screenshot) */}
              <svg className="absolute inset-0 w-full h-full text-stone-300 dark:text-stone-700 pointer-events-none" viewBox="0 0 200 200">
                {/* Ray 1: Top */}
                <line x1="100" y1="28" x2="100" y2="10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                {/* Ray 2: Top Right */}
                <line x1="140" y1="42" x2="162" y2="24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                {/* Ray 3: Far Right */}
                <line x1="158" y1="84" x2="188" y2="76" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                {/* Ray 4: Bottom Right */}
                <line x1="144" y1="130" x2="174" y2="148" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                {/* Ray 5: Bottom Left */}
                <line x1="56" y1="130" x2="26" y2="148" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                {/* Ray 6: Far Left */}
                <line x1="42" y1="84" x2="12" y2="76" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                {/* Ray 7: Top Left */}
                <line x1="60" y1="42" x2="38" y2="24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>

              {/* Character Illustration (Faithful to Arjun-style doodle in screenshot) */}
              <div className="relative z-10 w-28 h-28 md:w-32 md:h-32 rounded-full bg-white dark:bg-stone-900 border-2 border-stone-800 dark:border-stone-200 flex items-center justify-center shadow-lg overflow-hidden">
                <svg viewBox="0 0 100 100" className="w-full h-full text-stone-900 dark:text-white" fill="none">
                  {/* Hair */}
                  <path d="M 22 45 C 20 26, 40 18, 55 18 C 76 18, 82 28, 80 48 C 76 34, 62 26, 45 28 C 34 30, 26 38, 22 45 Z" fill="currentColor"/>
                  <path d="M 20 46 C 18 36, 32 20, 52 20 C 72 20, 80 32, 80 46 C 75 36, 60 28, 48 30 C 35 32, 25 40, 20 46 Z" fill="currentColor"/>
                  
                  {/* Ears */}
                  <circle cx="21" cy="54" r="5" fill="#faf8f5" stroke="currentColor" strokeWidth="2.5"/>
                  <circle cx="79" cy="54" r="5" fill="#faf8f5" stroke="currentColor" strokeWidth="2.5"/>
                  
                  {/* Face outline */}
                  <path d="M 24 50 C 24 74, 34 82, 50 82 C 66 82, 76 74, 76 50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  
                  {/* Eyes */}
                  <circle cx="38" cy="52" r="3.2" fill="currentColor"/>
                  <circle cx="62" cy="52" r="3.2" fill="currentColor"/>
                  
                  {/* Friendly Smile */}
                  <path d="M 43 65 Q 50 71 57 65" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  
                  {/* Cute Eyebrows */}
                  <path d="M 34 44 Q 38 42 43 45" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M 57 45 Q 62 42 66 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
            </div>

            {/* "Here's how" with hand-drawn brush stroke */}
            <div className="relative mt-2">
              <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#1c1917] dark:text-[#f5f5f4] tracking-tight">
                Here's <span className="relative inline-block">
                  how
                  {/* Terracotta / Orange brush underline */}
                  <svg className="absolute -bottom-2.5 left-0 w-full text-[#c24b10]" height="10" viewBox="0 0 100 12" fill="none" preserveAspectRatio="none">
                    <path d="M2 7 C 28 3, 72 3, 98 8 C 76 11, 24 11, 4 9" fill="currentColor"/>
                  </svg>
                </span>
              </h2>
            </div>
          </div>
        </section>


        {/* ===================== ALTERNATING CASE STUDY CARDS ===================== */}
        <section className="space-y-20 md:space-y-32 py-10">

          {/* ITEM 1: LexAI (Left Text, Right Card) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-14 items-center"
          >
            {/* Left Narrative */}
            <div className="md:col-span-6 space-y-4">
              <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-2xl sm:text-3xl md:text-[2.1rem] leading-snug text-[#1c1917] dark:text-[#f5f5f4]">
                I designed AI legal research tools that help people analyze case law they can actually trust.
              </h3>
              <p className="font-mono text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-medium tracking-wide">
                2025 | AI, LawTech, LangChain, RAG
              </p>
              <div className="pt-2">
                <button 
                  onClick={() => projects[0] && handleOpenProject(projects[0])}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#c24b10] hover:text-[#ea580c] transition-colors cursor-pointer group"
                >
                  View LexAI Case Study 
                  <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"/>
                </button>
              </div>
            </div>

            {/* Right Card: Clean Microsoft/Maker Style Card */}
            <div className="md:col-span-6">
              <motion.div 
                whileHover={{ scale: 1.015 }}
                onClick={() => projects[0] && handleOpenProject(projects[0])}
                className="bg-white dark:bg-[#151516] border border-stone-200 dark:border-stone-800 rounded-[2.25rem] p-8 sm:p-12 shadow-[0_15px_40px_rgba(0,0,0,0.05)] dark:shadow-none min-h-[260px] sm:min-h-[300px] flex flex-col justify-center items-center relative overflow-hidden group cursor-pointer"
              >
                <div className="absolute top-4 right-5 font-mono text-[10px] uppercase tracking-widest text-stone-400 dark:text-stone-600">
                  Interactive Preview
                </div>

                <div className="flex flex-col items-center text-center space-y-5">
                  <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                    <span className="text-lg">⚖️</span>
                    <span className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-sm sm:text-base text-stone-800 dark:text-stone-200">
                      LexAI <span className="text-stone-400 font-normal">|</span> Humans &amp; Legal AI Agents
                    </span>
                  </div>

                  <div className="w-full max-w-xs bg-stone-50 dark:bg-stone-900/80 rounded-2xl p-4 border border-stone-200/80 dark:border-stone-800 text-left space-y-2 shadow-inner">
                    <div className="flex items-center justify-between text-[11px] font-mono text-stone-400">
                      <span>Querying Statutes...</span>
                      <span className="text-emerald-500 font-medium flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        99.4% Verified
                      </span>
                    </div>
                    <div className="h-2 bg-stone-200 dark:bg-stone-800 rounded-full w-4/5"></div>
                    <div className="h-2 bg-stone-200 dark:bg-stone-800 rounded-full w-2/3"></div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>


          {/* ITEM 2: VerseDrop (Left Squircle Card, Right Text - like Ping in screenshot) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-14 items-center"
          >
            {/* Left Card: Dark Pill / Squircle Card with Glowing Logo (Ping-style) */}
            <div className="md:col-span-6 order-2 md:order-1">
              <motion.div 
                whileHover={{ scale: 1.015 }}
                onClick={() => projects[1] && handleOpenProject(projects[1])}
                className="bg-[#232035] dark:bg-[#1a1727] text-white rounded-[2.25rem] p-8 sm:p-14 min-h-[260px] sm:min-h-[300px] flex flex-col justify-center items-center shadow-[0_20px_50px_rgba(35,32,53,0.3)] relative overflow-hidden group cursor-pointer"
              >
                {/* Ambient colorful glow behind logo */}
                <div className="absolute w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700"></div>

                <div className="relative z-10 flex flex-col items-center text-center space-y-3">
                  <h4 className="font-['Plus_Jakarta_Sans',sans-serif] font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-white drop-shadow-md">
                    VerseDrop
                  </h4>
                  <p className="font-mono text-xs text-indigo-200/70 tracking-widest uppercase">
                    Poetry minted on-chain ✦ Zero Gas
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Narrative */}
            <div className="md:col-span-6 space-y-4 order-1 md:order-2">
              <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-2xl sm:text-3xl md:text-[2.1rem] leading-snug text-[#1c1917] dark:text-[#f5f5f4]">
                I also helped poets move from endless fleeting tweets to permanent literary works.
              </h3>
              <p className="font-mono text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-medium tracking-wide">
                2024 | Web3, Solidity, Smart Contracts, IPFS
              </p>
              <div className="pt-2">
                <button 
                  onClick={() => projects[1] && handleOpenProject(projects[1])}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#c24b10] hover:text-[#ea580c] transition-colors cursor-pointer group"
                >
                  Explore VerseDrop 
                  <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"/>
                </button>
              </div>
            </div>
          </motion.div>


          {/* ITEM 3: Community DAO Builder (Left Text, Right Mobile Mockup Card) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-14 items-center"
          >
            {/* Left Narrative */}
            <div className="md:col-span-6 space-y-4">
              <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-2xl sm:text-3xl md:text-[2.1rem] leading-snug text-[#1c1917] dark:text-[#f5f5f4]">
                I created a clearer way for student &amp; community leaders to handle governance better.
              </h3>
              <p className="font-mono text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-medium tracking-wide">
                2024 | Governance, Full-Stack, TypeScript
              </p>
              <div className="pt-2">
                <button 
                  onClick={() => projects[2] && handleOpenProject(projects[2])}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#c24b10] hover:text-[#ea580c] transition-colors cursor-pointer group"
                >
                  View DAO Toolkit 
                  <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"/>
                </button>
              </div>
            </div>

            {/* Right Card: Tilted Mobile Device Frame (Matching screenshot money app) */}
            <div className="md:col-span-6">
              <motion.div 
                whileHover={{ scale: 1.015 }}
                onClick={() => projects[2] && handleOpenProject(projects[2])}
                className="bg-[#f0ebe1] dark:bg-[#18181b] border border-stone-300/70 dark:border-stone-800 rounded-[2.25rem] p-6 sm:p-10 min-h-[280px] sm:min-h-[320px] flex items-center justify-center relative overflow-hidden group cursor-pointer shadow-[0_15px_40px_rgba(0,0,0,0.04)]"
              >
                {/* Hand-drawn annotation */}
                <div className="absolute top-4 left-6 hidden sm:block">
                  <span className="font-['Caveat',cursive] text-lg text-amber-800 dark:text-amber-400 font-semibold">
                    The future of unified governance ⤹
                  </span>
                </div>

                {/* Smartphone Mockup */}
                <div className="w-56 bg-white dark:bg-[#0f0f10] rounded-3xl p-4 shadow-xl border-4 border-stone-800/10 dark:border-stone-700 transform -rotate-3 group-hover:rotate-0 transition-transform duration-500">
                  <div className="w-12 h-1 bg-stone-300 dark:bg-stone-700 rounded-full mx-auto mb-3"></div>
                  <div className="text-center space-y-1">
                    <span className="text-[10px] uppercase font-mono text-stone-400">Treasury Vault</span>
                    <h5 className="font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-2xl text-stone-900 dark:text-white">$16,670</h5>
                  </div>
                  
                  <div className="mt-4 space-y-2">
                    <div className="bg-stone-50 dark:bg-stone-900 p-2.5 rounded-xl flex justify-between items-center text-xs">
                      <span className="font-medium text-stone-700 dark:text-stone-300">Proposal #42</span>
                      <span className="text-emerald-600 font-bold text-[10px] bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full">510 Passed</span>
                    </div>
                    <div className="bg-stone-50 dark:bg-stone-900 p-2.5 rounded-xl flex justify-between items-center text-xs">
                      <span className="font-medium text-stone-700 dark:text-stone-300">Active Delegates</span>
                      <span className="text-stone-500 font-mono text-[10px]">1,510</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>


          {/* ITEM 4: Writings & Ideology (Left Dual-Screen Card, Right Text - Kroger style in screenshot) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-14 items-center"
          >
            {/* Left Card: Dual Window Mockup with Annotations */}
            <div className="md:col-span-6 order-2 md:order-1">
              <motion.div 
                whileHover={{ scale: 1.015 }}
                className="bg-white dark:bg-[#151516] border border-stone-200 dark:border-stone-800 rounded-[2.25rem] p-6 sm:p-8 min-h-[280px] sm:min-h-[320px] flex items-center justify-center relative overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.05)] group"
              >
                <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
                  {/* Left mini pane */}
                  <div className="bg-[#faf8f5] dark:bg-[#0c0c0d] p-3 rounded-2xl border border-stone-200/80 dark:border-stone-800 space-y-2 relative">
                    <span className="text-xs">📜</span>
                    <p className="font-serif text-[11px] leading-tight text-stone-700 dark:text-stone-300">
                      "Judicial discretion vs algorithmic determinism."
                    </p>
                    <span className="inline-block font-['Caveat',cursive] text-xs text-amber-700 dark:text-amber-400">
                      Statutory ambiguity ⤹
                    </span>
                  </div>

                  {/* Right mini pane */}
                  <div className="bg-[#1e1e24] text-white p-3 rounded-2xl border border-stone-700/50 space-y-2 relative">
                    <span className="text-xs">⚡</span>
                    <p className="font-mono text-[10px] leading-tight text-emerald-400">
                      if (evidence &gt; threshold) &#123; executeRule(); &#125;
                    </p>
                    <span className="inline-block font-['Caveat',cursive] text-xs text-stone-400">
                      Deterministic logic ⤹
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Narrative */}
            <div className="md:col-span-6 space-y-4 order-1 md:order-2">
              <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-2xl sm:text-3xl md:text-[2.1rem] leading-snug text-[#1c1917] dark:text-[#f5f5f4]">
                I simplified complex collisions of legal doctrine, silicon supply chains, &amp; AI ethics into essays.
              </h3>
              <p className="font-mono text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-medium tracking-wide">
                2024 | Research, Geopolitics, Policy, Long-form
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {writings.slice(0, 2).map((w, idx) => (
                  <Link
                    key={idx}
                    to={`/writing/${w.slug}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-[#c24b10] hover:text-white dark:hover:bg-[#c24b10] transition-colors text-xs font-semibold text-stone-800 dark:text-stone-200"
                  >
                    {w.title} <ArrowUpRight size={13}/>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>


          {/* ITEM 5: Community & Debate (Left Text, Right Cloud Emblem Card - Salesforce style in screenshot) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-14 items-center"
          >
            {/* Left Narrative */}
            <div className="md:col-span-6 space-y-4">
              <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-2xl sm:text-3xl md:text-[2.1rem] leading-snug text-[#1c1917] dark:text-[#f5f5f4]">
                I organized debate circles &amp; campus forums that make intellectual obsessions feel contagious.
              </h3>
              <p className="font-mono text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-medium tracking-wide">
                2025 | Leadership, Community, Public Speaking
              </p>
            </div>

            {/* Right Card: Sky Blue Cloud Emblem in Squircle (Salesforce style) */}
            <div className="md:col-span-6">
              <motion.div 
                whileHover={{ scale: 1.015 }}
                className="bg-[#24232c] dark:bg-[#18181b] rounded-[2.25rem] p-8 sm:p-14 min-h-[260px] sm:min-h-[300px] flex items-center justify-center relative overflow-hidden shadow-xl group"
              >
                {/* Cloud Shape Graphic with Custom Typography */}
                <div className="relative flex items-center justify-center">
                  <svg className="w-56 h-36 text-[#0ea5e9] drop-shadow-lg" viewBox="0 0 100 65" fill="currentColor">
                    <path d="M20 50 A 15 15 0 0 1 20 20 A 20 20 0 0 1 60 15 A 25 25 0 0 1 85 40 A 15 15 0 0 1 80 55 A 10 10 0 0 1 70 60 L 20 60 A 10 10 0 0 1 10 50 Z" />
                  </svg>
                  <span className="absolute font-['Plus_Jakarta_Sans',sans-serif] font-black text-2xl sm:text-3xl tracking-tight text-white">
                    Habibi Commons
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </section>


        {/* ===================== BOTTOM PENCIL DOODLE (From Screenshot) ===================== */}
        <div className="my-20 flex flex-col items-center justify-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="text-stone-800 dark:text-stone-200"
          >
            {/* Fountain Pen / Pencil Line-Art Doodle matching the bottom of image */}
            <svg width="48" height="48" viewBox="0 0 64 64" fill="none" className="transform -rotate-12 hover:rotate-12 transition-transform duration-300">
              <path d="M48 6 L58 16 L24 50 L12 52 L14 40 L48 6 Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M42 12 L52 22" stroke="currentColor" strokeWidth="3"/>
              <path d="M12 52 L18 46" stroke="currentColor" strokeWidth="3"/>
              <circle cx="15" cy="49" r="1.5" fill="currentColor"/>
            </svg>
          </motion.div>
          <span className="font-['Caveat',cursive] text-lg text-stone-400 mt-2">
            Let's build something thoughtful.
          </span>
        </div>


        {/* ===================== PLAYFUL CONTACT & TRANSMISSION ===================== */}
        <section id="contact-playful" className="bg-white dark:bg-[#141416] border border-stone-200 dark:border-stone-800 rounded-[2.5rem] p-8 sm:p-14 shadow-sm my-16">
          <div className="max-w-2xl mx-auto text-center space-y-4 mb-10">
            <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-3xl sm:text-4xl text-[#1c1917] dark:text-white">
              Have a project, idea, or debate?
            </h3>
            <p className="text-stone-500 dark:text-stone-400 font-light text-base sm:text-lg">
              Leave a note below. I read every message.
            </p>
          </div>

          <form onSubmit={handleContactSubmit} className="max-w-xl mx-auto space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                required
                type="text"
                placeholder="Your Name"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="w-full bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-[#c24b10] dark:focus:border-[#ea580c] transition-colors"
              />
              <input
                required
                type="email"
                placeholder="your@email.com"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-[#c24b10] dark:focus:border-[#ea580c] transition-colors"
              />
            </div>
            <textarea
              required
              rows={4}
              placeholder="State your idea, proposal, or legal conundrum..."
              value={contactMsg}
              onChange={(e) => setContactMsg(e.target.value)}
              className="w-full bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-5 text-sm focus:outline-none focus:border-[#c24b10] dark:focus:border-[#ea580c] transition-colors"
            ></textarea>
            
            <button
              type="submit"
              disabled={isSending}
              className="w-full bg-[#1c1917] dark:bg-white text-white dark:text-[#1c1917] font-['Plus_Jakarta_Sans',sans-serif] font-bold py-4 rounded-2xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSending ? (
                <span>Transmitting...</span>
              ) : isSent ? (
                <span className="flex items-center gap-2 text-emerald-500 dark:text-emerald-600">
                  <Check size={18} /> Message Received!
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Send Transmission <Send size={16} />
                </span>
              )}
            </button>
          </form>
        </section>

      </div>

      {/* ===================== MODAL FOR PROJECT DETAIL ===================== */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#121214] border border-stone-200 dark:border-stone-800 rounded-3xl shadow-2xl"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 rounded-full transition-colors z-20 text-stone-600 dark:text-stone-300 cursor-pointer"
              >
                <X size={20} />
              </button>
              
              <div className="relative h-64 sm:h-96 w-full overflow-hidden border-b border-stone-200 dark:border-stone-800">
                <img 
                  src={selectedProject.images[currentImageIndex]} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute top-6 left-6 pr-12">
                  <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-black text-3xl sm:text-4xl text-white drop-shadow-md">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>
              
              <div className="p-6 md:p-10 space-y-6">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-stone-400 mb-2">Overview</h4>
                  <p className="text-stone-700 dark:text-stone-300 leading-relaxed text-base sm:text-lg">
                    {selectedProject.detailedDescription}
                  </p>
                </div>
                
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-stone-400 mb-2">Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, j) => (
                      <span key={j} className="font-mono text-[11px] uppercase tracking-wider px-3 py-1 bg-stone-100 dark:bg-stone-800 rounded-full text-stone-600 dark:text-stone-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-4 pt-4 border-t border-stone-100 dark:border-stone-800">
                  <a 
                    href={selectedProject.github} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-stone-900 dark:bg-white text-white dark:text-stone-900 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Github size={16}/> Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
