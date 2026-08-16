import { motion, AnimatePresence } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Lock, 
  ExternalLink, 
  Github, 
  X, 
  Check, 
  Send, 
  ArrowUpRight, 
  Globe, 
  Download,
  Scale,
  Sparkles,
  Layers,
  Code2,
  BookOpen
} from 'lucide-react';
import type { ProjectItem, WritingItem } from './PlayfulPortfolio';

interface CuratorPortfolioProps {
  projects: ProjectItem[];
  writings: WritingItem[];
  onOpenProjectModal?: (project: ProjectItem) => void;
}

export function CuratorPortfolio({ projects, writings, onOpenProjectModal }: CuratorPortfolioProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'legal-ai' | 'web3' | 'writing'>('all');
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<any | null>(null);

  // Form states
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setContactName('');
      setContactEmail('');
      setContactMessage('');
      setTimeout(() => {
        setIsSubmitted(false);
        setIsContactOpen(false);
      }, 2000);
    }, 1000);
  };

  // Curated work items matching the Atharva Coinbase/Base style layout
  const curatedItems = [
    {
      id: 'lexai',
      category: 'legal-ai',
      tag: 'Legal AI & Research',
      badgeIcon: '💻',
      badgeLabel: 'Web Application',
      title: 'Boosting adoption of verified statutory research & AI case law reasoning',
      organization: 'LexAI',
      readTime: '6 min read',
      accentColor: 'from-[#0052ff] to-[#1e40af]',
      bgPanelColor: 'bg-[#0052ff]',
      leftBg: 'bg-[#071329]',
      description: 'An AI-powered legal copilot using Retrieval-Augmented Generation to assist jurists and students in querying statutes without hallucinations.',
      tags: ['LangChain', 'OpenAI', 'Python', 'LegalTech', 'RAG'],
      github: 'https://github.com/swisssunny1',
      live: '#',
      browserUrl: 'https://lexai.law/research',
      mockupHeading: 'Unlock verified legal precedents by querying natural language',
      mockupSub: 'Access cross-referenced statutory databases, jurisprudence, and citation networks.',
      mockupStats: [
        { label: 'ACCURACY', val: '99.4%' },
        { label: 'LATENCY', val: '240ms' },
        { label: 'STATUTES INDEXED', val: '14,000+' }
      ]
    },
    {
      id: 'versedrop',
      category: 'web3',
      tag: 'Web3 & Creative Tech',
      badgeIcon: '⚡',
      badgeLabel: 'Onchain Protocol',
      title: 'Enabling zero-gas permanent literary minting & micro-patronage on Base',
      organization: 'VerseDrop',
      readTime: '5 min read',
      accentColor: 'from-[#6366f1] to-[#4338ca]',
      bgPanelColor: 'bg-[#5b21b6]',
      leftBg: 'bg-[#130d2a]',
      description: 'Decentralized publishing and micro-patronage protocol tailored for poets, essayists, and independent researchers to mint immutable works.',
      tags: ['Solidity', 'Base Layer-2', 'IPFS', 'Next.js', 'Ethers.js'],
      github: 'https://github.com/swisssunny1',
      live: '#',
      browserUrl: 'https://versedrop.onchain/mint',
      mockupHeading: 'Permanent literary works minted straight to onchain storage',
      mockupSub: 'Gasless meta-transactions powered by ERC-2771 relayer infrastructure.',
      mockupStats: [
        { label: 'GAS COST', val: '$0.00' },
        { label: 'AUTHORS', val: '1,200+' },
        { label: 'COMMUNITY RUNS', val: '4,800' }
      ]
    },
    {
      id: 'governance',
      category: 'web3',
      tag: 'Governance Suite',
      badgeIcon: '🏛️',
      badgeLabel: 'DAO Engine',
      title: 'Streamlining multi-signature treasury votes & transparent campus governance',
      organization: 'Habibi DAO',
      readTime: '7 min read',
      accentColor: 'from-[#0d9488] to-[#047857]',
      bgPanelColor: 'bg-[#0f766e]',
      leftBg: 'bg-[#061d1c]',
      description: 'Collegiate and grassroots governance portal eliminating backroom ambiguity with verifiable quorum checks and quadratic voting.',
      tags: ['TypeScript', 'TailwindCSS', 'Web3Auth', 'EVM'],
      github: 'https://github.com/swisssunny1',
      live: '#',
      browserUrl: 'https://dao.habibi.org/proposals',
      mockupHeading: 'Transparent delegate voting & treasury allocation',
      mockupSub: 'Quadratic voting modules ensuring equitable representation.',
      mockupStats: [
        { label: 'QUORUM RATE', val: '94.2%' },
        { label: 'PROPOSALS', val: '48 PASSED' },
        { label: 'TREASURY', val: '$32.4K' }
      ]
    },
    {
      id: 'essays',
      category: 'writing',
      tag: 'Critical Theory & Geopolitics',
      badgeIcon: '📄',
      badgeLabel: 'Research Publication',
      title: 'Deconstructing judicial discretion vs algorithmic determinism in modern policy',
      organization: 'Essays & Papers',
      readTime: '10 min read',
      accentColor: 'from-[#ea580c] to-[#c2410c]',
      bgPanelColor: 'bg-[#c2410c]',
      leftBg: 'bg-[#220d06]',
      description: 'In-depth long-form research exploring the collision between statutory ambiguity, silicon supply chains, and autonomous decision systems.',
      tags: ['Geopolitics', 'Jurisprudence', 'AI Ethics', 'Policy'],
      github: 'https://github.com/swisssunny1',
      live: '/writing/silicon-curtain',
      browserUrl: 'https://habibi.org/essays/silicon-curtain',
      mockupHeading: 'The Silicon Curtain: Sovereign Chip Fabs & Technological Cold Wars',
      mockupSub: 'An inquiry into how semiconductor choke points reshape global trade jurisprudence.',
      mockupStats: [
        { label: 'READ TIME', val: '12 MIN' },
        { label: 'CITATIONS', val: '28 SOURCES' },
        { label: 'IMPACT', val: 'FEATURED' }
      ]
    }
  ];

  const filteredItems = activeTab === 'all' 
    ? curatedItems 
    : curatedItems.filter(item => item.category === activeTab);

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#0c0c0d] text-[#111] dark:text-[#f3f4f6] pt-24 pb-20 font-sans transition-colors">
      
      {/* Top Main Container */}
      <div className="max-w-4xl mx-auto px-6 sm:px-10">

        {/* Minimal Subheader / Profile bar */}
        <div className="flex items-center justify-between pt-6 pb-12 border-b border-stone-100 dark:border-stone-800/80">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-2xl tracking-tight text-stone-900 dark:text-white">
              Habeeb.
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsResumeOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-900 text-xs font-semibold transition-colors cursor-pointer shadow-xs"
            >
              <FileText size={13} className="text-stone-500" />
              <span>Resume</span>
            </button>
          </div>
        </div>

        {/* ===================== HERO SECTION ===================== */}
        <section className="py-12 sm:py-16 space-y-8">
          <div className="space-y-6">
            <h1 className="font-['Plus_Jakarta_Sans',sans-serif] text-2xl sm:text-3xl md:text-[2.2rem] leading-[1.38] text-stone-800 dark:text-stone-200 font-normal">
              Hello! I'm Habeeb — a <span className="font-bold text-stone-950 dark:text-white">developer &amp; law student</span> based in{' '}
              <span className="font-bold text-stone-950 dark:text-white">Lagos &amp; the UK</span>{' '}
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-stone-100 dark:bg-stone-800 text-sm align-middle mx-1 border border-stone-200 dark:border-stone-700">
                🇳🇬
              </span>{' '}
              interested in <span className="font-bold text-stone-950 dark:text-white">legal AI</span>, design systems, web3, and critical theory.
            </h1>

            <p className="font-['Plus_Jakarta_Sans',sans-serif] text-2xl sm:text-3xl md:text-[2.2rem] leading-[1.38] text-stone-800 dark:text-stone-200 font-normal">
              Currently, I am researching at{' '}
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#0052ff]/10 dark:bg-[#0052ff]/20 text-[#0052ff] dark:text-[#3880ff] font-bold align-middle border border-[#0052ff]/20">
                <span className="w-4 h-4 rounded-full bg-[#0052ff] flex items-center justify-center text-[10px] text-white font-black">L</span>
                LexAI
              </span>{' '}
              building reasoning engines to help users create, analyze, and govern with confidence.
            </p>
          </div>

          {/* Action Link: "👋 Get in touch" */}
          <div className="pt-2">
            <button
              onClick={() => setIsContactOpen(true)}
              className="inline-flex items-center gap-2 text-stone-900 dark:text-white font-['Plus_Jakarta_Sans',sans-serif] font-bold text-lg hover:opacity-75 transition-opacity cursor-pointer group"
            >
              <span className="text-xl group-hover:rotate-12 transition-transform inline-block">👋</span>
              <span className="underline underline-offset-8 decoration-stone-300 dark:decoration-stone-700 group-hover:decoration-stone-900 dark:group-hover:decoration-white transition-colors">
                Get in touch
              </span>
            </button>
          </div>
        </section>

      </div>


      {/* ===================== SKEUOMORPHIC MANILA FOLDER TABS & DARK APP CONTAINER ===================== */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-8">
        
        {/* Protruding Manila Folder Header with colored index tabs */}
        <div className="relative z-10 flex items-end justify-start pl-6 sm:pl-10 space-x-1.5 overflow-x-auto pb-0 -mb-[1px] no-scrollbar">
          
          {/* Manila Base Background Behind Tabs */}
          <div className="absolute bottom-0 left-0 right-0 h-4 bg-[#c8a876] dark:bg-[#3d3324] rounded-t-xl opacity-90"></div>

          {/* Tab 1: All Work (Blue) */}
          <button
            onClick={() => setActiveTab('all')}
            className={`relative z-10 px-4 sm:px-6 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 shadow-sm ${
              activeTab === 'all'
                ? 'bg-[#0052ff] text-white -translate-y-1.5'
                : 'bg-[#2563eb]/90 hover:bg-[#0052ff] text-white/90 translate-y-0'
            }`}
          >
            <Layers size={13} />
            <span>All Works ({curatedItems.length})</span>
          </button>

          {/* Tab 2: Legal AI (Purple) */}
          <button
            onClick={() => setActiveTab('legal-ai')}
            className={`relative z-10 px-4 sm:px-6 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 shadow-sm ${
              activeTab === 'legal-ai'
                ? 'bg-[#8b5cf6] text-white -translate-y-1.5'
                : 'bg-[#7c3aed]/85 hover:bg-[#8b5cf6] text-white/90 translate-y-0'
            }`}
          >
            <Sparkles size={13} />
            <span>Legal AI</span>
          </button>

          {/* Tab 3: Web3 & DAOs (Teal) */}
          <button
            onClick={() => setActiveTab('web3')}
            className={`relative z-10 px-4 sm:px-6 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 shadow-sm ${
              activeTab === 'web3'
                ? 'bg-[#0d9488] text-white -translate-y-1.5'
                : 'bg-[#0f766e]/85 hover:bg-[#0d9488] text-white/90 translate-y-0'
            }`}
          >
            <Code2 size={13} />
            <span>Web3 &amp; DAO</span>
          </button>

          {/* Tab 4: Essays & Theory (Crimson) */}
          <button
            onClick={() => setActiveTab('writing')}
            className={`relative z-10 px-4 sm:px-6 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 shadow-sm ${
              activeTab === 'writing'
                ? 'bg-[#ea580c] text-white -translate-y-1.5'
                : 'bg-[#c2410c]/85 hover:bg-[#ea580c] text-white/90 translate-y-0'
            }`}
          >
            <BookOpen size={13} />
            <span>Essays</span>
          </button>

        </div>

        {/* Manila Folder Spine Flap (Realistic Folder Tab Cutout) */}
        <div className="w-48 sm:w-64 h-7 bg-[#bfa170] dark:bg-[#342b1f] rounded-t-2xl ml-4 sm:ml-8 relative border-t border-x border-[#aa8e60] dark:border-[#4d402e] flex items-center px-4 shadow-sm">
          <div className="w-2.5 h-2.5 rounded-full bg-[#8c6f42] dark:bg-[#221c14] mr-2"></div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#524124] dark:text-[#a89679] font-bold">
            ARCHIVE // 2024-2025
          </span>
        </div>

        {/* Main Dark Selected Work Envelope Box (Exactly matching the screenshot's black curved container) */}
        <div className="bg-[#000000] text-white rounded-[2.25rem] sm:rounded-[2.75rem] p-6 sm:p-10 md:p-14 shadow-2xl border border-stone-800 relative z-20">
          
          <div className="flex items-center justify-between mb-8 sm:mb-12">
            <h2 className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-2xl sm:text-3xl text-white tracking-tight">
              Selected Work
            </h2>
            <div className="font-mono text-xs text-stone-400">
              Showing {filteredItems.length} {filteredItems.length === 1 ? 'project' : 'projects'}
            </div>
          </div>

          {/* Cards List */}
          <div className="space-y-10 sm:space-y-14">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-[1.75rem] sm:rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 min-h-[360px]"
                >
                  
                  {/* Left Half: Dark Informational Side */}
                  <div className={`${item.leftBg} lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10`}>
                    <div className="space-y-4 sm:space-y-6">
                      {/* Top Type Badge */}
                      <div className="flex items-center gap-2 text-stone-300">
                        <span className="text-sm">{item.badgeIcon}</span>
                        <span className="font-['Plus_Jakarta_Sans',sans-serif] text-xs font-semibold uppercase tracking-wider text-stone-300">
                          {item.badgeLabel}
                        </span>
                      </div>

                      {/* Main Title */}
                      <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-2xl sm:text-3xl leading-[1.25] text-white">
                        {item.title}
                      </h3>

                      {/* Meta: Organization & Read Time */}
                      <div className="font-mono text-xs sm:text-sm text-stone-400 font-medium">
                        {item.organization} <span className="mx-1.5 opacity-50">·</span> {item.readTime}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.tags.map((t, idx) => (
                          <span key={idx} className="font-mono text-[10px] uppercase px-2.5 py-0.5 rounded-full bg-white/10 text-stone-300">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action Button (Request view access / View Project) */}
                    <div className="pt-8">
                      {item.id === 'essays' ? (
                        <Link
                          to="/writing/silicon-curtain"
                          className="inline-flex items-center justify-between w-full sm:w-auto sm:min-w-[220px] px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-semibold text-white transition-all group cursor-pointer shadow-sm"
                        >
                          <span>Read Full Essay</span>
                          <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </Link>
                      ) : (
                        <button
                          onClick={() => setSelectedCaseStudy(item)}
                          className="inline-flex items-center justify-between w-full sm:w-auto sm:min-w-[220px] px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-semibold text-white transition-all group cursor-pointer shadow-sm"
                        >
                          <span>Explore Case Study</span>
                          <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Right Half: Vivid Solid/Gradient Color with Browser App Mockup (Atharva Coinbase Style) */}
                  <div className={`${item.bgPanelColor} lg:col-span-6 p-6 sm:p-8 md:p-10 flex items-center justify-center relative overflow-hidden group`}>
                    
                    {/* Ambient subtle backdrop shine */}
                    <div className="absolute inset-0 bg-radial from-white/10 to-transparent pointer-events-none"></div>

                    {/* Realistic Browser Window Mockup */}
                    <div className="w-full bg-white text-stone-900 rounded-2xl shadow-2xl overflow-hidden border border-black/10 transform transition-transform duration-500 group-hover:scale-[1.02]">
                      
                      {/* Browser Chrome Header */}
                      <div className="bg-stone-100 px-4 py-2.5 border-b border-stone-200 flex items-center justify-between">
                        <div className="flex items-center space-x-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-rose-400"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                        </div>
                        
                        {/* URL Pill */}
                        <div className="bg-white px-3 py-1 rounded-md text-[10px] font-mono text-stone-500 border border-stone-200/80 truncate max-w-[180px] sm:max-w-[240px]">
                          {item.browserUrl}
                        </div>

                        <div className="w-4"></div>
                      </div>

                      {/* Browser Content Canvas */}
                      <div className="p-6 sm:p-8 text-center space-y-4 min-h-[220px] flex flex-col justify-center items-center">
                        
                        {/* Rainbow Target / Verification Radial Symbol */}
                        <div className="w-10 h-10 rounded-full border-2 border-dashed border-[#0052ff] flex items-center justify-center mx-auto bg-blue-50">
                          <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-500 to-emerald-400 animate-pulse"></div>
                        </div>

                        {/* Title */}
                        <h4 className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-base sm:text-lg text-stone-900 max-w-sm leading-snug">
                          {item.mockupHeading}
                        </h4>

                        <p className="text-xs text-stone-500 max-w-xs leading-relaxed">
                          {item.mockupSub}
                        </p>

                        {/* Simulated CTA button */}
                        <div className="pt-1">
                          <span className="inline-block px-4 py-1.5 rounded-lg bg-[#0052ff] text-white text-[11px] font-bold shadow-xs">
                            Access Protocol
                          </span>
                        </div>

                        {/* Partner / Trust Logos / Stats Footer */}
                        <div className="pt-4 border-t border-stone-100 flex items-center justify-around w-full max-w-xs">
                          {item.mockupStats.map((stat, sIdx) => (
                            <div key={sIdx} className="text-center">
                              <div className="text-[9px] font-mono text-stone-400">{stat.label}</div>
                              <div className="text-[11px] font-bold text-stone-800">{stat.val}</div>
                            </div>
                          ))}
                        </div>

                      </div>

                    </div>

                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>

      </div>


      {/* ===================== RESUME MODAL ===================== */}
      <AnimatePresence>
        {isResumeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsResumeOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white dark:bg-[#151518] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-10 shadow-2xl text-stone-900 dark:text-white"
            >
              <button
                onClick={() => setIsResumeOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-600 dark:text-stone-300 transition-colors"
              >
                <X size={18} />
              </button>

              <div className="space-y-6">
                <div>
                  <div className="font-mono text-xs text-[#0052ff] uppercase tracking-widest font-bold">Curriculum Vitae</div>
                  <h3 className="text-3xl font-extrabold font-['Plus_Jakarta_Sans',sans-serif] mt-1">Adegboye Habeeb Temitope</h3>
                  <p className="text-stone-500 text-sm">Law Scholar &amp; Full-Stack AI Engineer</p>
                </div>

                <div className="space-y-4 text-sm text-stone-700 dark:text-stone-300 border-t border-stone-100 dark:border-stone-800 pt-4">
                  <div>
                    <h4 className="font-bold text-stone-900 dark:text-white text-base">Education</h4>
                    <p className="mt-1">LL.B. Bachelor of Laws Candidate</p>
                    <p className="text-xs text-stone-500">Focus on Jurisprudence, Cyber Law, and Constitutional Systems</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-stone-900 dark:text-white text-base">Engineering &amp; Technical Capabilities</h4>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {['TypeScript', 'React / Next.js', 'Python & LangChain', 'Solidity & EVM', 'PostgreSQL', 'Tailwind CSS', 'Docker'].map((tech) => (
                        <span key={tech} className="px-2.5 py-1 rounded-md bg-stone-100 dark:bg-stone-800 text-xs font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-stone-900 dark:text-white text-base">Selected Leadership &amp; Honors</h4>
                    <ul className="list-disc list-inside space-y-1 text-xs text-stone-600 dark:text-stone-400 mt-1">
                      <li>Presidential Debate Circle Convener &amp; Legal Society Representative</li>
                      <li>Lead Developer for VerseDrop decentralized publishing protocol</li>
                      <li>Published essayist on semiconductor geopolitics &amp; algorithmic governance</li>
                    </ul>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <a
                    href="mailto:habeeb@lexai.law"
                    className="flex-1 text-center py-3 bg-[#0052ff] hover:bg-[#0043d0] text-white rounded-xl font-bold text-sm transition-colors"
                  >
                    Contact via Email
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* ===================== GET IN TOUCH MODAL ===================== */}
      <AnimatePresence>
        {isContactOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsContactOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-white dark:bg-[#151518] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-stone-900 dark:text-white"
            >
              <button
                onClick={() => setIsContactOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-600 dark:text-stone-300 transition-colors"
              >
                <X size={18} />
              </button>

              <div className="space-y-2 mb-6">
                <span className="text-2xl">👋</span>
                <h3 className="text-2xl font-extrabold font-['Plus_Jakarta_Sans',sans-serif]">Get in touch</h3>
                <p className="text-stone-500 text-sm">Let's talk about legal AI, onchain systems, or new ventures.</p>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-4">
                <input
                  required
                  type="text"
                  placeholder="Your Name"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#0052ff] transition-colors"
                />

                <input
                  required
                  type="email"
                  placeholder="Your Email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#0052ff] transition-colors"
                />

                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about your proposal or project..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl p-4 text-sm focus:outline-none focus:border-[#0052ff] transition-colors"
                ></textarea>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-stone-900 dark:bg-white text-white dark:text-stone-900 font-bold py-3.5 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer text-sm"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : isSubmitted ? (
                    <span className="flex items-center gap-1.5 text-emerald-500">
                      <Check size={16} /> Transmission Dispatched!
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Send Message <Send size={15} />
                    </span>
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* ===================== CASE STUDY MODAL ===================== */}
      <AnimatePresence>
        {selectedCaseStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCaseStudy(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white dark:bg-[#151518] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-stone-900 dark:text-white"
            >
              <button
                onClick={() => setSelectedCaseStudy(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-600 dark:text-stone-300 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-stone-400 font-mono text-xs">
                    <span>{selectedCaseStudy.badgeIcon}</span>
                    <span>{selectedCaseStudy.badgeLabel}</span>
                    <span>·</span>
                    <span>{selectedCaseStudy.organization}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-['Plus_Jakarta_Sans',sans-serif]">
                    {selectedCaseStudy.title}
                  </h3>
                </div>

                <div className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-100 dark:border-stone-800 space-y-2">
                  <span className="font-mono text-[10px] text-stone-400 uppercase tracking-widest font-bold">System Scope</span>
                  <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed">
                    {selectedCaseStudy.description}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-stone-400 mb-2">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCaseStudy.tags.map((t: string, idx: number) => (
                      <span key={idx} className="font-mono text-xs px-3 py-1 bg-stone-100 dark:bg-stone-800 rounded-lg text-stone-700 dark:text-stone-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-stone-100 dark:border-stone-800">
                  <a
                    href={selectedCaseStudy.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-stone-900 dark:bg-white text-white dark:text-stone-900 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Github size={16} /> GitHub Repository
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
