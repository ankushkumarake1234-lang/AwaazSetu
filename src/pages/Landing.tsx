import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mic,
  BookOpen,
  Layers,
  Zap,
  HardDriveDownload,
  Languages,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  BrainCircuit,
  GraduationCap,
  Menu,
  X,
  Volume2,
  Globe2,
  Wifi,
  Send,
  Calendar,
  Tag,
  LogIn,
  ArrowUp
} from 'lucide-react';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Languages', href: '#languages' },
];

const releases = [
  {
    title: 'Santhali Numeracy Pack 2.1',
    desc: 'Bilingual counting worksheets and number-recognition flashcards built for Grade 1–2 classrooms.',
    date: '18 Aug 2026',
    category: 'Worksheets',
    icon: <Layers size={18} />,
    tint: 'bg-primary-100 text-primary-600'
  },
  {
    title: 'Ho Pronunciation Audio 1.4',
    desc: 'Native-speaker audio added to the live translator for clearer classroom playback.',
    date: '09 Jul 2026',
    category: 'Audio',
    icon: <Volume2 size={18} />,
    tint: 'bg-forest-100 text-forest-600'
  },
  {
    title: 'Mundari Reading Bundle 1.9',
    desc: 'FLN-aligned bilingual reading lessons with teacher scripts and homework activities.',
    date: '22 Jun 2026',
    category: 'Lessons',
    icon: <BookOpen size={18} />,
    tint: 'bg-amber-100 text-amber-600'
  }
];

const quickLinks = [
  { label: 'Live Classroom', href: '/live-classroom', icon: <Mic size={14} /> },
  { label: 'Translate', href: '/translate', icon: <Languages size={14} /> },
  { label: 'Lessons', href: '/lessons/create', icon: <BookOpen size={14} /> },
  { label: 'Worksheets', href: '/worksheets/create', icon: <Layers size={14} /> },
  { label: 'Flashcards', href: '/flashcards', icon: <Zap size={14} /> },
  { label: 'Offline Library', href: '/offline', icon: <HardDriveDownload size={14} /> },
];

export const Landing = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7faf8] flex flex-col items-center selection:bg-primary-200 relative overflow-x-clip">
      {/* Ambient background mesh */}
      <div className="absolute inset-x-0 top-0 h-[640px] bg-mesh pointer-events-none -z-0" />
      <div className="absolute top-40 -left-24 w-72 h-72 bg-primary-300/20 rounded-full blur-3xl pointer-events-none -z-0 animate-blob" />
      <div className="absolute top-10 -right-16 w-80 h-80 bg-forest-300/25 rounded-full blur-3xl pointer-events-none -z-0 animate-blob" style={{ animationDelay: '3s' }} />
      <div className="absolute top-96 left-1/3 w-64 h-64 bg-amber-200/20 rounded-full blur-3xl pointer-events-none -z-0 animate-blob" style={{ animationDelay: '6s' }} />

      {/* Floating pill navbar — big at the top, shrinks into a compact pill on scroll */}
      <header className={`w-full sticky top-0 z-50 px-0 transition-all duration-500 ease-out ${scrolled ? 'sm:top-4 sm:px-4' : 'sm:top-0 sm:px-0'}`}>
        <div
          className={`w-full flex items-center justify-between bg-white/90 backdrop-blur-xl border-earth-200/70 transition-all duration-500 ease-out ${
            scrolled
              ? 'sm:mx-auto sm:max-w-4xl sm:rounded-full border-b sm:border pl-3 pr-2 sm:pr-2.5 py-2 shadow-lg shadow-slate-900/10'
              : 'rounded-none border-b pl-5 pr-4 sm:pl-10 sm:pr-6 py-3 sm:py-4 shadow-md shadow-slate-900/5'
          }`}
        >
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div
              className={`rounded-xl bg-gradient-to-br from-primary-600 via-primary-500 to-forest-600 flex items-center justify-center text-white shadow-md shadow-primary-500/30 group-hover:shadow-primary-500/50 group-hover:scale-105 group-hover:rotate-3 transition-all duration-500 ease-out ${
                scrolled ? 'w-9 h-9' : 'w-11 h-11 sm:w-12 sm:h-12'
              }`}
            >
              <GraduationCap size={scrolled ? 18 : 22} className="transition-all duration-500" />
            </div>
            <div className="leading-none">
              <span
                className={`block font-display font-black text-gradient-brand transition-all duration-500 ease-out ${
                  scrolled ? 'text-base' : 'text-lg sm:text-xl'
                }`}
              >
                VernacularEdu AI
              </span>
              <span
                className={`hidden sm:block overflow-hidden text-[9px] font-bold text-slate-500 uppercase tracking-wider transition-all duration-500 ease-out ${
                  scrolled ? 'max-h-0 opacity-0 mt-0' : 'max-h-4 opacity-100 mt-0.5'
                }`}
              >
                Multilingual Tribal Education
              </span>
            </div>
          </Link>

          {/* Center nav links */}
          <nav className="hidden md:flex items-center gap-0.5 mx-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-earth-100 rounded-full transition-all duration-500 ease-out ${
                  scrolled ? 'px-3.5 py-2' : 'px-4 py-2.5'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-1 shrink-0">
            <Link
              to="/demo"
              className={`text-slate-700 hover:text-slate-900 font-bold text-sm rounded-full hover:bg-earth-100 transition-all duration-500 ease-out ${
                scrolled ? 'px-3.5 py-2' : 'px-4 py-2.5'
              }`}
            >
              Guided Demo
            </Link>
            <Link
              to="/dashboard"
              className={`flex items-center gap-1.5 text-sm font-bold bg-gradient-to-b from-primary-500 to-primary-600 hover:from-primary-500 hover:to-primary-700 text-white rounded-full shadow-md shadow-primary-600/25 hover:shadow-lg hover:shadow-primary-600/35 active:scale-[0.98] transition-all duration-500 ease-out ${
                scrolled ? 'pl-4 pr-3.5 py-2.5' : 'pl-5 pr-4 py-3'
              }`}
            >
              <span>Open App</span> <ArrowRight size={15} />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileNavOpen((v) => !v)}
            className="sm:hidden p-2 rounded-full text-slate-700 hover:bg-earth-100"
            aria-label="Toggle navigation menu"
          >
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu panel */}
        {mobileNavOpen && (
          <div className="sm:hidden mx-3 mt-2 rounded-3xl bg-white/95 backdrop-blur-xl border border-earth-200/70 shadow-xl px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileNavOpen(false)}
                className="px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-earth-100 rounded-xl"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 mt-2 pt-3 border-t border-earth-200/70">
              <Link to="/demo" className="button-secondary text-sm py-2.5" onClick={() => setMobileNavOpen(false)}>
                Guided Demo
              </Link>
              <Link to="/dashboard" className="button-primary text-sm py-2.5 gap-2" onClick={() => setMobileNavOpen(false)}>
                <span>Open App</span> <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main className="flex-1 w-full max-w-6xl mx-auto flex flex-col items-center text-center mt-10 sm:mt-16 px-4 pb-20 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-full text-xs sm:text-sm font-bold mb-6 shadow-xs">
          <Sparkles size={16} className="text-emerald-600" />
          <span>"One teacher. Every language. Every child."</span>
        </div>

        <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-black text-slate-900 leading-tight mb-6 max-w-4xl tracking-tight">
          An offline-first <span className="text-emerald-600 underline decoration-emerald-300 decoration-4 underline-offset-4">AI teaching assistant</span> for tribal classrooms.
        </h2>

        <p className="text-base sm:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
          VernacularEdu AI bridges the language barrier between Hindi-medium teachers and tribal-language-speaking children (Santhali, Ho, Mundari) with real-time speech translation, bilingual FLN lesson plans, and interactive offline worksheets.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-6 w-full max-w-md justify-center">
          <Link to="/dashboard" className="button-primary text-base py-3.5 px-8 flex items-center justify-center gap-2 shadow-lg min-h-[48px]">
            <span>Start Teaching</span> <ArrowRight size={18} />
          </Link>
          <Link to="/demo" className="button-secondary text-base py-3.5 px-8 flex items-center justify-center gap-2 min-h-[48px]">
            <span>Explore Demo Mode</span>
          </Link>
        </div>

        {/* Hero illustration: floating icon-tile cluster around the translation engine */}
        <div className="relative w-full max-w-2xl h-[300px] sm:h-[380px] my-10">
          {/* radial glow platform */}
          <div className="absolute left-1/2 top-[80%] -translate-x-1/2 -translate-y-1/2 w-[70%] h-24 bg-gradient-to-r from-primary-300/50 via-forest-300/50 to-amber-200/40 rounded-full blur-3xl" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full border border-primary-200/60" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-dashed border-earth-200/70" />

          {/* Center hub: the AI translation engine */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-2.5">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-[26px] bg-gradient-to-br from-primary-500 via-primary-600 to-forest-600 shadow-2xl shadow-primary-600/40 flex items-center justify-center ring-4 ring-white">
              <Languages size={34} className="text-white" />
            </div>
            <span className="text-[10px] font-black tracking-widest uppercase text-white bg-slate-900 px-3 py-1.5 rounded-full shadow-lg">
              AI Engine
            </span>
          </div>

          {/* Satellite icon tiles */}
          <HeroTile className="top-[2%] left-[14%]" size="lg" rotate={-7} delay={0} tint="text-emerald-600">
            <Mic size={22} />
          </HeroTile>
          <HeroTile className="top-[6%] right-[10%]" size="md" rotate={8} delay={1.2}>
            <Volume2 size={18} className="text-primary-600" />
          </HeroTile>
          <HeroTile className="top-[46%] left-[0%]" size="sm" rotate={-10} delay={0.6}>
            <BookOpen size={16} className="text-amber-600" />
          </HeroTile>
          <HeroTile className="top-[42%] right-[-2%]" size="sm" rotate={9} delay={1.8}>
            <Layers size={16} className="text-teal-600" />
          </HeroTile>
          <HeroTile className="bottom-[6%] left-[10%]" size="md" rotate={6} delay={2.2}>
            <Globe2 size={18} className="text-forest-600" />
          </HeroTile>
          <HeroTile className="bottom-[2%] right-[16%]" size="lg" rotate={-8} delay={0.9} tint="text-rose-500">
            <Sparkles size={22} />
          </HeroTile>
        </div>

        {/* Quick trust stats */}
        <div id="languages" className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 mb-20 text-left scroll-mt-24">
          {[
            { value: '3', label: 'Tribal languages supported' },
            { value: '100%', label: 'Works fully offline' },
            { value: '2GB', label: 'Runs on entry-level tablets' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-2xl font-display font-black text-slate-900">{stat.value}</span>
              <span className="text-xs text-slate-500 font-semibold">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* How it works: compact stepper */}
        <div id="how-it-works" className="w-full mb-20 scroll-mt-24">
          <span className="inline-block text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">
            How it works
          </span>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-10">
            From Hindi to Santhali in three steps
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <StepCard
              step={1}
              icon={<Mic size={22} className="text-emerald-600" />}
              iconBg="bg-emerald-100"
              title="Teacher speaks Hindi"
              desc="Just talk naturally — no scripts, no typing. The mic listens as you teach."
              showArrow
            />
            <StepCard
              step={2}
              icon={<BrainCircuit size={22} className="text-primary-600" />}
              iconBg="bg-primary-100"
              title="AI translates instantly"
              desc="An offline-ready model converts speech to Santhali, Ho, or Mundari in real time."
              showArrow
            />
            <StepCard
              step={3}
              icon={<Volume2 size={22} className="text-forest-600" />}
              iconBg="bg-forest-100"
              title="Students hear & learn"
              desc="Audio plays back in their mother tongue — comprehension jumps immediately."
            />
          </div>
        </div>

        {/* Bento feature grid */}
        <div id="features" className="w-full scroll-mt-24 mb-10">
          <span className="inline-block text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">
            What's inside
          </span>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Everything a bilingual classroom needs
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full text-left mb-8">
          {/* Card 1: value prop + mini stat cards */}
          <div className="glass-card rounded-3xl p-8 flex flex-col">
            <h4 className="text-xl font-bold text-slate-900 mb-3">Built for real tribal classrooms</h4>
            <ul className="space-y-2.5 text-sm text-slate-600 font-medium mb-6">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-primary-600 mt-0.5 shrink-0" />
                Works entirely offline once installed — no data plan needed in remote hamlets.
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-primary-600 mt-0.5 shrink-0" />
                Every lesson and worksheet stays aligned to FLN & NIPUN Bharat goals.
              </li>
            </ul>
            <div className="grid grid-cols-2 gap-4 mt-auto pt-2">
              <div className="rounded-2xl bg-earth-50 border border-earth-200/80 p-4">
                <div className="w-9 h-9 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center mb-3">
                  <Wifi size={16} />
                </div>
                <p className="text-sm font-bold text-slate-900">Offline-First</p>
                <p className="text-xs text-slate-500 mt-0.5">Runs on 2GB tablets with zero connectivity.</p>
              </div>
              <div className="rounded-2xl bg-earth-50 border border-earth-200/80 p-4">
                <div className="w-9 h-9 rounded-xl bg-forest-100 text-forest-600 flex items-center justify-center mb-3">
                  <Globe2 size={16} />
                </div>
                <p className="text-sm font-bold text-slate-900">3 Languages</p>
                <p className="text-xs text-slate-500 mt-0.5">Santhali, Ho, and Mundari supported.</p>
              </div>
            </div>
          </div>

          {/* Card 2: radial translation engine diagram */}
          <div className="glass-card rounded-3xl p-8 flex flex-col">
            <h4 className="text-xl font-bold text-slate-900 mb-1">Real-time translation engine</h4>
            <p className="text-sm text-slate-500 mb-4">One hub, four ways in and out of the classroom.</p>
            <div className="relative w-full max-w-[260px] aspect-square mx-auto flex-1">
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
                <line x1="50" y1="50" x2="50" y2="14" stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="3 4" />
                <line x1="50" y1="50" x2="86" y2="50" stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="3 4" />
                <line x1="50" y1="50" x2="50" y2="86" stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="3 4" />
                <line x1="50" y1="50" x2="14" y2="50" stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="3 4" />
              </svg>

              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-gradient-to-br from-primary-600 to-forest-600 text-white text-[10px] font-black uppercase tracking-wide px-3 py-2 rounded-full shadow-lg text-center leading-tight">
                Live<br />Translate
              </div>

              <DiagramNode className="left-1/2 top-[8%]" tint="bg-emerald-100 text-emerald-600">
                <Mic size={17} />
              </DiagramNode>
              <DiagramNode className="left-[92%] top-1/2" tint="bg-primary-100 text-primary-600">
                <Volume2 size={17} />
              </DiagramNode>
              <DiagramNode className="left-1/2 top-[92%]" tint="bg-amber-100 text-amber-600">
                <BookOpen size={17} />
              </DiagramNode>
              <DiagramNode className="left-[8%] top-1/2" tint="bg-teal-100 text-teal-600">
                <Layers size={17} />
              </DiagramNode>
            </div>
          </div>

          {/* Card 3: lesson generator app mockup */}
          <div className="glass-card rounded-3xl p-6 flex flex-col">
            <h4 className="text-lg font-bold text-slate-900 mb-1">AI Lesson Generator</h4>
            <p className="text-xs text-slate-500 mb-4">Complete bilingual lesson plans in under a minute.</p>
            <div className="rounded-2xl border border-earth-200 bg-white overflow-hidden shadow-sm">
              <div className="flex items-center gap-1.5 px-3.5 py-2.5 bg-earth-50 border-b border-earth-200">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-300" />
                <span className="ml-2 text-[10px] text-slate-400 font-mono">counting_1to10_grade2.pdf</span>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-slate-800">Counting 1–10 · Santhali & Hindi</p>
                  <span className="text-[9px] font-bold uppercase bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full">Grade 2</span>
                </div>
                <div className="space-y-1.5">
                  <div className="h-2 rounded-full bg-earth-100 w-full" />
                  <div className="h-2 rounded-full bg-earth-100 w-5/6" />
                  <div className="h-2 rounded-full bg-earth-100 w-2/3" />
                </div>
                <div className="flex gap-1.5 pt-1">
                  <span className="text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-1 rounded-lg">Activity</span>
                  <span className="text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-2 py-1 rounded-lg">Homework</span>
                  <span className="text-[9px] font-bold bg-primary-50 text-primary-700 border border-primary-200 px-2 py-1 rounded-lg">Assessment</span>
                </div>
              </div>
            </div>
            <Link to="/lessons/create" className="mt-4 text-xs font-bold text-primary-600 inline-flex items-center gap-1 hover:gap-2 transition-all">
              Generate a lesson <ArrowRight size={12} />
            </Link>
          </div>

          {/* Card 4: two-way translate chat mockup */}
          <div className="glass-card rounded-3xl p-6 flex flex-col">
            <h4 className="text-lg font-bold text-slate-900 mb-1">Two-Way Live Translator</h4>
            <p className="text-xs text-slate-500 mb-4">Type or speak — get instant pronunciation guides.</p>
            <div className="rounded-2xl border border-earth-200 bg-white overflow-hidden shadow-sm flex flex-col">
              <div className="p-4 space-y-3">
                <div className="flex justify-end">
                  <div className="max-w-[80%] bg-gradient-to-br from-primary-500 to-primary-600 text-white text-xs font-medium px-3.5 py-2 rounded-2xl rounded-tr-sm shadow-sm">
                    पेज नंबर पाँच खोलो
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-[80%] bg-forest-50 border border-forest-200 text-forest-900 text-xs font-medium px-3.5 py-2 rounded-2xl rounded-tl-sm flex items-center gap-1.5">
                    <Volume2 size={12} className="text-forest-600 shrink-0" />
                    Pata 5 nel pe
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-2.5 border-t border-earth-200 bg-earth-50">
                <div className="flex-1 h-8 rounded-full bg-white border border-earth-200 flex items-center px-3 text-[11px] text-slate-400">
                  Speak or type in Hindi…
                </div>
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-forest-600 text-white flex items-center justify-center shadow-sm shrink-0">
                  <Send size={13} />
                </span>
              </div>
            </div>
            <Link to="/translate" className="mt-4 text-xs font-bold text-primary-600 inline-flex items-center gap-1 hover:gap-2 transition-all">
              Open translator <ArrowRight size={12} />
            </Link>
          </div>
        </div>

        {/* Quick tool links */}
        <div className="flex flex-wrap items-center justify-center gap-2 w-full mb-20">
          {quickLinks.map((tool) => (
            <Link
              key={tool.href}
              to={tool.href}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-white border border-earth-200 hover:border-primary-300 hover:text-primary-700 hover:shadow-sm px-3.5 py-2 rounded-full transition-all"
            >
              <span className="text-primary-500">{tool.icon}</span>
              {tool.label}
            </Link>
          ))}
        </div>

        {/* Latest releases: cover panel + card grid */}
        <div className="w-full mb-24">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">
              Fresh Content
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
              Latest classroom releases
            </h3>
          </div>

          {/* Illustrated classroom cover panel */}
          <div className="relative w-full rounded-3xl overflow-hidden border border-earth-200 shadow-xl bg-white">
            <div className="relative w-full h-72 sm:h-[420px]">
              <svg
                viewBox="0 0 1400 480"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 w-full h-full"
                role="img"
                aria-labelledby="classroomSceneTitle"
              >
                <title id="classroomSceneTitle">
                  Illustration of a teacher pointing to a bilingual counting lesson on the chalkboard while three students learn at their desks
                </title>
                <defs>
                  <linearGradient id="sceneSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#eef2ff" />
                    <stop offset="55%" stopColor="#f7faf8" />
                    <stop offset="100%" stopColor="#ecfdf5" />
                  </linearGradient>
                  <linearGradient id="windowSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#bae6fd" />
                    <stop offset="100%" stopColor="#e0f2fe" />
                  </linearGradient>
                  <linearGradient id="sceneBoardGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0f766e" />
                    <stop offset="100%" stopColor="#134e4a" />
                  </linearGradient>
                  <linearGradient id="teacherGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#4338ca" />
                  </linearGradient>
                  <clipPath id="windowClip">
                    <rect x="64" y="64" width="202" height="162" rx="8" />
                  </clipPath>
                </defs>

                {/* Back wall & floor */}
                <rect x="0" y="0" width="1400" height="480" fill="url(#sceneSky)" />
                <rect x="0" y="378" width="1400" height="102" fill="#efe6d8" />
                {[140, 280, 420, 560, 700, 840, 980, 1120, 1260].map((x) => (
                  <line key={x} x1={x} y1="378" x2={x} y2="480" stroke="#e2d5be" strokeWidth="2" />
                ))}
                <rect x="620" y="362" width="620" height="26" rx="13" fill="#c7d2fe" opacity="0.35" />

                {/* Bunting flags */}
                <line x1="300" y1="26" x2="1340" y2="26" stroke="#cbd5e1" strokeWidth="2" />
                {[
                  { x: 330, fill: '#a5b4fc' },
                  { x: 390, fill: '#5eead4' },
                  { x: 450, fill: '#fcd34d' },
                  { x: 510, fill: '#fda4af' },
                  { x: 570, fill: '#a5b4fc' },
                  { x: 1080, fill: '#fda4af' },
                  { x: 1140, fill: '#fcd34d' },
                  { x: 1200, fill: '#5eead4' },
                  { x: 1260, fill: '#a5b4fc' },
                  { x: 1320, fill: '#fda4af' }
                ].map((f, i) => (
                  <path key={i} d={`M${f.x - 14} 26 L${f.x + 14} 26 L${f.x} 56 Z`} fill={f.fill} />
                ))}

                {/* Window */}
                <g>
                  <rect x="50" y="50" width="230" height="190" rx="16" fill="#ffffff" stroke="#e2e8f0" strokeWidth="6" />
                  <g clipPath="url(#windowClip)">
                    <rect x="64" y="64" width="202" height="162" fill="url(#windowSky)" />
                    <circle cx="225" cy="95" r="34" fill="#fbbf24" opacity="0.25" />
                    <circle cx="225" cy="95" r="20" fill="#fbbf24" />
                    <path d="M64 226 Q120 172 176 226 Q222 188 266 226 L266 226 L64 226 Z" fill="#5eead4" opacity="0.85" />
                    <path d="M64 226 Q100 200 140 226 Z" fill="#2dd4bf" opacity="0.7" />
                    <rect x="86" y="188" width="8" height="30" fill="#92400e" />
                    <circle cx="90" cy="180" r="18" fill="#0f766e" />
                  </g>
                  <line x1="165" y1="64" x2="165" y2="226" stroke="#e2e8f0" strokeWidth="4" />
                  <line x1="64" y1="145" x2="266" y2="145" stroke="#e2e8f0" strokeWidth="4" />
                  <path d="M38 44 Q26 140 44 236 L68 236 Q54 140 62 44 Z" fill="#fecdd3" opacity="0.85" />
                  <path d="M292 44 Q304 140 286 236 L262 236 Q276 140 268 44 Z" fill="#fde68a" opacity="0.85" />
                </g>

                {/* Wall clock */}
                <circle cx="1320" cy="80" r="26" fill="#ffffff" stroke="#cbd5e1" strokeWidth="4" />
                <line x1="1320" y1="80" x2="1320" y2="64" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
                <line x1="1320" y1="80" x2="1332" y2="86" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
                <circle cx="1320" cy="80" r="3" fill="#334155" />

                {/* Bookshelf */}
                <rect x="1170" y="220" width="190" height="158" rx="6" fill="#e4d5b7" stroke="#c9b48c" strokeWidth="3" />
                <line x1="1170" y1="272" x2="1360" y2="272" stroke="#c9b48c" strokeWidth="3" />
                <line x1="1170" y1="326" x2="1360" y2="326" stroke="#c9b48c" strokeWidth="3" />
                {[
                  ['#6366f1', 30], ['#14b8a6', 22], ['#f59e0b', 34], ['#f43f5e', 18], ['#0d9488', 26], ['#818cf8', 20]
                ].map(([fill, h], i) => (
                  <rect key={i} x={1182 + i * 26} y={272 - (h as number)} width="20" height={h} fill={fill as string} rx="2" />
                ))}
                {[
                  ['#f59e0b', 28], ['#6366f1', 20], ['#14b8a6', 32], ['#fb7185', 24], ['#0d9488', 18], ['#a5b4fc', 30]
                ].map(([fill, h], i) => (
                  <rect key={i} x={1182 + i * 26} y={326 - (h as number)} width="20" height={h} fill={fill as string} rx="2" />
                ))}

                {/* Potted plant */}
                <path d="M56 372 L92 372 L86 336 L62 336 Z" fill="#c2703d" />
                <path d="M74 336 Q40 300 50 260 Q78 290 78 336 Z" fill="#0f766e" />
                <path d="M74 336 Q108 296 100 254 Q70 288 74 336 Z" fill="#14b8a6" />
                <path d="M74 336 Q74 280 74 246 Q84 288 74 336 Z" fill="#2dd4bf" />

                {/* Chalkboard */}
                <rect x="322" y="82" width="346" height="222" rx="16" fill="#78350f" />
                <rect x="336" y="94" width="318" height="196" rx="10" fill="url(#sceneBoardGrad)" />
                <rect x="330" y="292" width="330" height="10" rx="4" fill="#a16207" />
                <text x="495" y="132" textAnchor="middle" fontSize="27" fontWeight="800" fill="#ffffff" fontFamily="Inter, sans-serif">
                  गिनती सीखें
                </text>
                {[
                  { x: 358, n: 1 },
                  { x: 428, n: 2 },
                  { x: 498, n: 3 },
                  { x: 568, n: 4 },
                  { x: 638, n: 5 }
                ].map((d) => (
                  <g key={d.n}>
                    <circle cx={d.x} cy="180" r="17" fill="#ffffff" stroke="#5eead4" strokeWidth="2" />
                    <text x={d.x} y="186" textAnchor="middle" fontSize="16" fontWeight="700" fill="#0f766e" fontFamily="Inter, sans-serif">
                      {d.n}
                    </text>
                  </g>
                ))}
                <text x="495" y="235" textAnchor="middle" fontSize="14" fontStyle="italic" fill="#99f6e4" fontFamily="Inter, sans-serif">
                  Mit · Bar · Pe · Pon · Morey
                </text>
                <text x="495" y="270" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1.5" fill="#5eead4" fontFamily="Inter, sans-serif">
                  SANTHALI NUMERALS
                </text>

                {/* Teacher */}
                <g>
                  <rect x="270" y="330" width="15" height="58" rx="6" fill="#334155" />
                  <rect x="298" y="330" width="15" height="58" rx="6" fill="#334155" />
                  <path d="M253 222 Q290 200 328 224 L336 340 Q291 358 246 340 Z" fill="url(#teacherGrad)" />
                  <path d="M252 232 Q222 262 236 300" stroke="url(#teacherGrad)" strokeWidth="16" strokeLinecap="round" fill="none" />
                  <path d="M330 226 Q356 190 348 154" stroke="url(#teacherGrad)" strokeWidth="16" strokeLinecap="round" fill="none" />
                  <line x1="348" y1="154" x2="404" y2="140" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="291" cy="196" r="31" fill="#f4c9a0" />
                  <path d="M261 190 Q262 150 291 152 Q322 150 322 190 Q322 168 291 166 Q261 168 261 190 Z" fill="#292524" />
                  <circle cx="281" cy="198" r="3.4" fill="#1e293b" />
                  <circle cx="302" cy="198" r="3.4" fill="#1e293b" />
                  <path d="M280 210 Q291 218 303 210" stroke="#1e293b" strokeWidth="2.4" fill="none" strokeLinecap="round" />
                </g>

                {/* Translation spark between board and students */}
                <path d="M470 300 Q560 340 660 350" stroke="#c7d2fe" strokeWidth="2.5" strokeDasharray="4 6" fill="none" />
                <rect x="552" y="308" width="86" height="34" rx="14" fill="#ffffff" stroke="#a5b4fc" strokeWidth="1.5" />
                <text x="595" y="330" textAnchor="middle" fontSize="13" fontWeight="700" fill="#4338ca" fontFamily="Inter, sans-serif">
                  Morey = ५
                </text>

                {/* Student desks */}
                {[
                  { cx: 770, skin: '#e8b48a', shirt: '#2dd4bf', pose: 'raise' },
                  { cx: 950, skin: '#c68642', shirt: '#fbbf24', pose: 'write' },
                  { cx: 1130, skin: '#f4c9a0', shirt: '#38bdf8', pose: 'show' }
                ].map((s, i) => (
                  <g key={i}>
                    {/* torso + head, drawn before desk so the desk overlaps the lower body */}
                    <path
                      d={`M${s.cx - 42} 296 Q${s.cx} 278 ${s.cx + 42} 296 L${s.cx + 46} 366 Q${s.cx} 380 ${s.cx - 46} 366 Z`}
                      fill={s.shirt}
                    />
                    {s.pose === 'raise' && (
                      <path
                        d={`M${s.cx + 34} 300 Q${s.cx + 58} 260 ${s.cx + 52} 224`}
                        stroke={s.shirt}
                        strokeWidth="15"
                        strokeLinecap="round"
                        fill="none"
                      />
                    )}
                    {s.pose === 'write' && (
                      <path
                        d={`M${s.cx - 30} 310 Q${s.cx - 10} 330 ${s.cx + 6} 340`}
                        stroke={s.shirt}
                        strokeWidth="14"
                        strokeLinecap="round"
                        fill="none"
                      />
                    )}
                    {s.pose === 'show' && (
                      <>
                        <path
                          d={`M${s.cx - 34} 300 Q${s.cx - 30} 268 ${s.cx - 6} 258`}
                          stroke={s.shirt}
                          strokeWidth="14"
                          strokeLinecap="round"
                          fill="none"
                        />
                        <path
                          d={`M${s.cx + 34} 300 Q${s.cx + 30} 268 ${s.cx + 6} 258`}
                          stroke={s.shirt}
                          strokeWidth="14"
                          strokeLinecap="round"
                          fill="none"
                        />
                        <rect x={s.cx - 22} y="244" width="44" height="30" rx="4" fill="#ffffff" stroke="#a5b4fc" strokeWidth="2" />
                        <text x={s.cx} y="264" textAnchor="middle" fontSize="14" fontWeight="800" fill="#4338ca" fontFamily="Inter, sans-serif">
                          ५
                        </text>
                      </>
                    )}
                    <circle cx={s.cx} cy="266" r="26" fill={s.skin} />
                    <path d={`M${s.cx - 26} 258 Q${s.cx - 28} 232 ${s.cx} 230 Q${s.cx + 28} 232 ${s.cx + 26} 258 Q${s.cx + 20} 244 ${s.cx} 242 Q${s.cx - 20} 244 ${s.cx - 26} 258 Z`} fill="#1c1917" />
                    <circle cx={s.cx - 9} cy="268" r="2.8" fill="#1e293b" />
                    <circle cx={s.cx + 9} cy="268" r="2.8" fill="#1e293b" />
                    <path d={`M${s.cx - 9} 278 Q${s.cx} 284 ${s.cx + 9} 278`} stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round" />

                    {/* desk */}
                    <rect x={s.cx - 60} y="336" width="14" height="42" fill="#c9b48c" />
                    <rect x={s.cx + 46} y="336" width="14" height="42" fill="#c9b48c" />
                    <rect x={s.cx - 72} y="322" width="144" height="20" rx="6" fill="#e4d5b7" stroke="#c9b48c" strokeWidth="2" />
                    <rect x={s.cx - 30} y="308" width="60" height="18" rx="3" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
                    <line x1={s.cx - 24} y1="317" x2={s.cx + 24} y2="317" stroke="#c7d2fe" strokeWidth="2" />
                  </g>
                ))}

                {/* Sun rays across the room */}
                <polygon points="280,64 520,220 480,240 280,110" fill="#fde68a" opacity="0.18" />
                <polygon points="280,110 600,280 570,300 280,150" fill="#fde68a" opacity="0.12" />

                {/* Floating sparkles */}
                {[
                  [700, 90], [860, 60], [1020, 110], [780, 150], [960, 190]
                ].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r={i % 2 === 0 ? 3.5 : 2.5} fill="#a5b4fc" opacity="0.6" />
                ))}
              </svg>
            </div>

            <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-t border-earth-200 bg-white">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Latest Release</span>
              <span className="text-sm sm:text-base font-bold text-slate-900">{releases[0].title}</span>
            </div>
          </div>

          {/* Release card grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
            {releases.map((release) => (
              <div key={release.title} className="glass-card rounded-3xl p-6 flex flex-col text-left">
                <div className={`w-10 h-10 rounded-xl ${release.tint} flex items-center justify-center mb-4`}>
                  {release.icon}
                </div>
                <h4 className="font-bold text-slate-900 text-base mb-1.5">{release.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed mb-5">{release.desc}</p>
                <div className="mt-auto pt-4 border-t border-earth-100 flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 text-slate-500 font-semibold">
                    <Calendar size={13} className="text-earth-400" /> {release.date}
                  </span>
                  <span className="flex items-center gap-1.5 text-primary-700 font-bold">
                    <Tag size={13} className="text-primary-500" /> {release.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Problem vs Solution Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mb-20 text-left">
          <div className="glass-card rounded-3xl p-8 border-l-4 border-l-rose-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold">
                ✕
              </div>
              <h3 className="text-xl font-bold text-slate-900">The Problem</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Over <strong>70% of primary school children</strong> in tribal regions of Jharkhand arrive in school speaking exclusively Santhali, Ho, or Mundari, while teachers are primarily trained in Hindi.
            </p>
            <ul className="space-y-2 text-xs font-semibold text-slate-700">
              <li className="flex items-center gap-2 text-rose-700">
                • High dropout and low FLN numeracy comprehension in grades 1–3
              </li>
              <li className="flex items-center gap-2 text-rose-700">
                • Lack of contextual localized teaching resources in mother tongue
              </li>
              <li className="flex items-center gap-2 text-rose-700">
                • Unreliable internet connectivity in remote forest hamlets
              </li>
            </ul>
          </div>

          <div className="glass-card rounded-3xl p-8 border-l-4 border-l-emerald-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                ✓
              </div>
              <h3 className="text-xl font-bold text-slate-900">The VernacularEdu Solution</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              VernacularEdu AI acts as an in-class bridge. It empowers any Hindi-speaking teacher to communicate, teach math & literacy, and generate compliant printouts in the student's mother tongue.
            </p>
            <ul className="space-y-2 text-xs font-semibold text-slate-700">
              <li className="flex items-center gap-2 text-emerald-800">
                <CheckCircle2 size={14} className="text-emerald-600" /> Real-time live classroom voice translation & playback
              </li>
              <li className="flex items-center gap-2 text-emerald-800">
                <CheckCircle2 size={14} className="text-emerald-600" /> FLN & NIPUN Bharat aligned bilingual worksheets and lesson scripts
              </li>
              <li className="flex items-center gap-2 text-emerald-800">
                <CheckCircle2 size={14} className="text-emerald-600" /> 100% offline-ready caching for low-end 2GB Android tablets
              </li>
            </ul>
          </div>
        </div>

        {/* Closing CTA band */}
        <div className="relative w-full rounded-3xl overflow-hidden bg-gradient-to-br from-primary-600 via-primary-600 to-forest-600 p-10 sm:p-14 text-center shadow-xl">
          <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-12 -right-8 w-52 h-52 rounded-full bg-white/10 blur-2xl" />
          <h3 className="relative text-2xl sm:text-3xl font-display font-black text-white mb-3">
            Ready to teach in every child's language?
          </h3>
          <p className="relative text-primary-50/90 text-sm sm:text-base mb-8 max-w-xl mx-auto">
            Set up VernacularEdu AI in minutes — no internet connection required after first install.
          </p>
          <div className="relative flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard" className="bg-white text-primary-700 font-bold rounded-xl px-8 py-3.5 min-h-[48px] flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
              <span>Start Teaching</span> <ArrowRight size={18} />
            </Link>
            <Link to="/demo" className="bg-white/10 border border-white/30 text-white font-bold rounded-xl px-8 py-3.5 min-h-[48px] flex items-center justify-center hover:bg-white/20 transition-all">
              Explore Demo Mode
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-slate-900 pt-16 pb-8 px-4 sm:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-6 gap-y-10 pb-12 text-left">
            {/* Brand column */}
            <div className="col-span-2 sm:col-span-2 pr-4">
              <Link to="/" className="flex items-center gap-2.5 mb-4 group w-fit">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 via-primary-400 to-forest-500 flex items-center justify-center text-white shadow-md shadow-primary-500/30 group-hover:scale-105 transition-transform">
                  <GraduationCap size={18} />
                </div>
                <span className="text-lg font-display font-black bg-gradient-to-r from-primary-300 via-primary-200 to-forest-300 bg-clip-text text-transparent">
                  VernacularEdu AI
                </span>
              </Link>
              <p className="text-sm text-slate-400 leading-relaxed mb-5 max-w-xs">
                An offline-first AI teaching assistant bridging Hindi-medium teachers and tribal-language-speaking children across Jharkhand's primary classrooms.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {['Hindi', 'Santhali', 'Ho', 'Mundari'].map((lang) => (
                  <span key={lang} className="text-[10px] font-bold text-primary-300 bg-primary-400/10 border border-primary-400/25 px-2.5 py-1 rounded-full">
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Product column */}
            <div>
              <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Product</h5>
              <ul className="space-y-2.5">
                <FooterLink to="/live-classroom" icon={<Mic size={13} />}>Live Classroom</FooterLink>
                <FooterLink to="/translate" icon={<Languages size={13} />}>Translate</FooterLink>
                <FooterLink to="/lessons" icon={<BookOpen size={13} />}>Lessons</FooterLink>
                <FooterLink to="/worksheets" icon={<Layers size={13} />}>Worksheets</FooterLink>
                <FooterLink to="/flashcards" icon={<Zap size={13} />}>Flashcards</FooterLink>
              </ul>
            </div>

            {/* Classroom column */}
            <div>
              <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Classroom</h5>
              <ul className="space-y-2.5">
                <FooterLink to="/curriculum" icon={<GraduationCap size={13} />}>Curriculum</FooterLink>
                <FooterLink to="/assessments" icon={<CheckCircle2 size={13} />}>Assessments</FooterLink>
                <FooterLink to="/offline" icon={<HardDriveDownload size={13} />}>Offline Library</FooterLink>
              </ul>
            </div>

            {/* Get started column */}
            <div>
              <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Get Started</h5>
              <ul className="space-y-2.5">
                <FooterLink to="/demo" icon={<Sparkles size={13} />}>Guided Demo</FooterLink>
                <FooterLink to="/login" icon={<LogIn size={13} />}>Teacher Login</FooterLink>
                <FooterLink to="/dashboard" icon={<ArrowRight size={13} />}>Open App</FooterLink>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500 text-center sm:text-left">
              © {new Date().getFullYear()} VernacularEdu AI. Built for Jharkhand's Primary FLN Program.
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-xs font-semibold text-slate-500 hover:text-primary-300 inline-flex items-center gap-1.5 transition-colors"
            >
              Back to top <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FooterLink = ({ to, icon, children }: { to: string; icon: React.ReactNode; children: React.ReactNode }) => (
  <li>
    <Link to={to} className="text-sm text-slate-400 hover:text-primary-300 inline-flex items-center gap-2 transition-colors">
      <span className="text-primary-400">{icon}</span>
      {children}
    </Link>
  </li>
);

const HeroTile = ({
  children,
  className,
  size = 'md',
  rotate = 0,
  delay = 0,
  tint
}: {
  children: React.ReactNode;
  className: string;
  size?: 'sm' | 'md' | 'lg';
  rotate?: number;
  delay?: number;
  tint?: string;
}) => {
  const sizeClass = size === 'lg' ? 'w-16 h-16' : size === 'sm' ? 'w-11 h-11' : 'w-14 h-14';
  return (
    <div
      className={`absolute ${className} ${sizeClass} rounded-2xl bg-white shadow-xl border border-earth-100 flex items-center justify-center animate-float z-20 ${tint ?? ''}`}
      style={{ ['--float-rot' as string]: `${rotate}deg`, animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
};

const DiagramNode = ({ children, className, tint }: { children: React.ReactNode; className: string; tint: string }) => (
  <div className={`absolute -translate-x-1/2 -translate-y-1/2 ${className} w-9 h-9 rounded-xl ${tint} shadow-md ring-4 ring-white flex items-center justify-center z-10`}>
    {children}
  </div>
);

const StepCard = ({
  step,
  icon,
  iconBg,
  title,
  desc,
  showArrow
}: {
  step: number;
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  desc: string;
  showArrow?: boolean;
}) => (
  <div className="glass-card rounded-3xl p-6 text-center relative">
    <span className="absolute top-4 left-4 text-[10px] font-black text-earth-300">0{step}</span>
    <div className={`w-14 h-14 mx-auto rounded-2xl ${iconBg} flex items-center justify-center mb-4`}>
      {icon}
    </div>
    <h4 className="font-bold text-slate-900 text-base mb-1.5">{title}</h4>
    <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
    {showArrow && (
      <ArrowRight size={16} className="hidden sm:block absolute top-1/2 -right-3 -translate-y-1/2 text-earth-300 z-10" />
    )}
  </div>
);
