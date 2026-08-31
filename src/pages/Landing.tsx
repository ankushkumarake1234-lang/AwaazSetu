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
  Users,
  BrainCircuit,
  GraduationCap,
  HeartHandshake
} from 'lucide-react';

export const Landing = () => {
  return (
    <div className="min-h-screen bg-[#f7faf8] flex flex-col items-center selection:bg-primary-200 relative overflow-hidden">
      {/* Ambient background mesh */}
      <div className="absolute inset-x-0 top-0 h-[640px] bg-mesh pointer-events-none -z-0" />
      <div className="absolute top-40 -left-24 w-72 h-72 bg-primary-300/20 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute top-10 -right-16 w-80 h-80 bg-forest-300/25 rounded-full blur-3xl pointer-events-none -z-0" />

      {/* Top Navigation */}
      <header className="w-full max-w-6xl mx-auto p-4 sm:p-6 flex justify-between items-center z-10 relative">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-primary-600 via-primary-500 to-forest-600 flex items-center justify-center text-white shadow-lg shadow-primary-500/25">
            <GraduationCap size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-display font-black text-gradient-brand leading-none">
              VernacularEdu AI
            </h1>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-0.5">
              Multilingual Tribal Education
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/demo"
            className="text-slate-700 hover:text-slate-900 font-bold px-3.5 py-2 text-sm rounded-xl hover:bg-emerald-50 transition-colors"
          >
            Guided Demo
          </Link>
          <Link
            to="/dashboard"
            className="button-primary text-sm py-2.5 px-5 min-h-[44px] flex items-center gap-2"
          >
            <span>Open App</span> <ArrowRight size={16} />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 w-full max-w-6xl mx-auto flex flex-col items-center text-center mt-8 sm:mt-14 px-4 pb-20 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-full text-xs sm:text-sm font-bold mb-6 shadow-xs animate-in fade-in duration-500">
          <Sparkles size={16} className="text-emerald-600" />
          <span>"One teacher. Every language. Every child."</span>
        </div>

        <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-black text-slate-900 leading-tight mb-6 max-w-4xl tracking-tight">
          An offline-first <span className="text-emerald-600 underline decoration-emerald-300 decoration-4 underline-offset-4">AI teaching assistant</span> for tribal classrooms.
        </h2>

        <p className="text-base sm:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
          VernacularEdu AI bridges the language barrier between Hindi-medium teachers and tribal-language-speaking children (Santhali, Ho, Mundari) with real-time speech translation, bilingual FLN lesson plans, and interactive offline worksheets.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-8 w-full max-w-md justify-center">
          <Link to="/dashboard" className="button-primary text-base py-3.5 px-8 flex items-center justify-center gap-2 shadow-lg min-h-[48px]">
            <span>Start Teaching</span> <ArrowRight size={18} />
          </Link>
          <Link to="/demo" className="button-secondary text-base py-3.5 px-8 flex items-center justify-center gap-2 min-h-[48px]">
            <span>Explore Demo Mode</span>
          </Link>
        </div>

        {/* Quick trust stats */}
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 mb-16 text-left">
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

        {/* Visual Classroom Concept Diagram: Teacher -> VernacularEdu AI -> Student */}
        <div className="w-full glass-card rounded-3xl p-6 sm:p-10 mb-20 border border-slate-200/80 shadow-xl bg-white/80">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">
            Classroom Communication Loop
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Teacher Node */}
            <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-5 flex flex-col items-center text-center gap-2">
              <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-2xl shadow-md">
                👩‍🏫
              </div>
              <h4 className="font-bold text-emerald-950 text-base">Teacher Speaks (Hindi)</h4>
              <p className="text-xs text-emerald-800 font-medium">
                "बच्चों, अपनी किताब खोलो और पेज नंबर ५ निकालो।"
              </p>
            </div>

            {/* AI Bridge Node */}
            <div className="bg-white border-2 border-dashed border-emerald-300 rounded-2xl p-5 flex flex-col items-center text-center gap-2 relative shadow-xs">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-forest-600 text-white flex items-center justify-center shadow-lg">
                <BrainCircuit size={28} />
              </div>
              <h4 className="font-bold text-slate-900 text-base">VernacularEdu AI Engine</h4>
              <span className="text-[11px] bg-forest-100 text-forest-800 font-bold px-3 py-0.5 rounded-full">
                Real-time Translation & Audio Synthesis
              </span>
              <p className="text-[11px] text-slate-500">Offline-ready FLN model</p>
            </div>

            {/* Student Node */}
            <div className="bg-forest-50/80 border border-forest-200 rounded-2xl p-5 flex flex-col items-center text-center gap-2">
              <div className="w-14 h-14 rounded-2xl bg-forest-600 text-white flex items-center justify-center text-2xl shadow-md">
                🧒👧
              </div>
              <h4 className="font-bold text-forest-950 text-base">Students Hear (Santhali)</h4>
              <p className="text-xs text-forest-800 font-medium">
                "Gidrako, apeyaak puthi jhij pe ar pata 5 nel pe."
              </p>
            </div>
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

        {/* Feature Cards Grid */}
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-8">
          Core Classroom Features
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full text-left">
          <FeatureCard
            icon={<Mic size={26} className="text-primary-600" />}
            bg="bg-primary-100"
            title="Live Voice Translation"
            desc="Speak Hindi in class; the app translates and speaks Santhali with low latency for the students."
            link="/live-classroom"
          />
          <FeatureCard
            icon={<Languages size={26} className="text-forest-600" />}
            bg="bg-forest-100"
            title="Two-Way Text Translator"
            desc="Translate phrases, notices, and textbook passages with instant pronunciation guides."
            link="/translate"
          />
          <FeatureCard
            icon={<BookOpen size={26} className="text-amber-600" />}
            bg="bg-amber-100"
            title="AI Lesson Generator"
            desc="Generate complete bilingual lesson plans with activities, teacher scripts, and homework."
            link="/lessons/create"
          />
          <FeatureCard
            icon={<Layers size={26} className="text-teal-600" />}
            bg="bg-teal-100"
            title="Bilingual Worksheets"
            desc="Create printable counting and matching exercises in Santhali and Hindi."
            link="/worksheets/create"
          />
          <FeatureCard
            icon={<Zap size={26} className="text-emerald-600" />}
            bg="bg-emerald-100"
            title="Visual Flashcards"
            desc="Interactive picture cards for numbers, animals, fruits, and colors with audio pronunciation."
            link="/flashcards"
          />
          <FeatureCard
            icon={<HardDriveDownload size={26} className="text-forest-600" />}
            bg="bg-forest-100"
            title="Offline Library"
            desc="All generated content is saved locally on device storage for teaching without internet."
            link="/offline"
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 bg-white/70 py-8 px-6 text-center text-xs text-slate-500">
        <p className="font-semibold text-slate-700">VernacularEdu AI — Multilingual Education Platform for Tribal Classrooms</p>
        <p className="mt-1">Supported Languages: Hindi (hi), Santhali (sat), Ho (hoc), Mundari (unr)</p>
      </footer>
    </div>
  );
};

const FeatureCard = ({
  icon,
  bg,
  title,
  desc,
  link
}: {
  icon: React.ReactNode;
  bg: string;
  title: string;
  desc: string;
  link: string;
}) => (
  <Link
    to={link}
    className="glass-card rounded-3xl p-6 flex flex-col items-start gap-4 h-full group hover:border-primary-300 transition-all cursor-pointer"
  >
    <div className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <div>
      <h4 className="text-lg font-bold text-slate-900 group-hover:text-primary-700 transition-colors">
        {title}
      </h4>
      <p className="text-slate-600 text-xs mt-1.5 leading-relaxed">{desc}</p>
    </div>
    <span className="mt-auto text-xs font-bold text-primary-600 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
      Open Tool →
    </span>
  </Link>
);