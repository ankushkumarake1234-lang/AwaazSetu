import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Mic,
  Languages,
  BookOpen,
  Layers,
  Zap,
  HardDriveDownload,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Plus,
  Calendar,
  Clock
} from 'lucide-react';
import { useAppStore } from '../store';
import { lessonService, worksheetService, flashcardService, offlineService } from '../services/mockServices';
import type { Lesson, Worksheet, FlashcardSet } from '../types';

export const Dashboard = () => {
  const { teacher, isOnline, selectedLanguage } = useAppStore();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [worksheets, setWorksheets] = useState<Worksheet[]>([]);
  const [flashcards, setFlashcards] = useState<FlashcardSet[]>([]);
  const [offlineCount, setOfflineCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [ls, ws, fs, offs] = await Promise.all([
          lessonService.getLessons(),
          worksheetService.getWorksheets(),
          flashcardService.getFlashcardSets(),
          offlineService.getOfflineResources()
        ]);
        setLessons(ls);
        setWorksheets(ws);
        setFlashcards(fs);
        setOfflineCount(offs.length);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="flex flex-col gap-8 pb-12">
      {/* Header Banner - High Impact Modern Emerald/Forest Design */}
      <header className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#064e3b] via-[#047857] to-[#065f46] text-white p-7 sm:p-9 shadow-xl border border-emerald-500/20">
        {/* Background Ambient Decorative Circles */}
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full border-[18px] border-emerald-400/10 pointer-events-none" />
        <div className="absolute right-20 -bottom-20 w-80 h-80 rounded-full border-[22px] border-white/5 pointer-events-none" />
        <div className="absolute left-1/3 top-0 w-48 h-48 rounded-full bg-emerald-400/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-3 flex-wrap">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-950 bg-emerald-300/90 px-3 py-1 rounded-full shadow-xs">
                Teaching in Santhali
              </span>
              <span className="text-xs text-emerald-100 font-medium flex items-center gap-1.5 bg-black/15 px-3 py-1 rounded-full backdrop-blur-xs">
                <Calendar size={13} className="text-emerald-300" /> {new Date().toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-white leading-tight">
              Good morning, {teacher?.name || 'Anita'}.
            </h1>
            <p className="text-sm sm:text-base text-emerald-100/90 mt-2 font-normal leading-relaxed">
              Make every explanation land in the language children know best in <strong className="text-white font-bold">{teacher?.school || 'Kendujhar Primary School'}</strong>.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            <Link
              to="/live-classroom"
              className="bg-white text-emerald-900 hover:bg-emerald-50 px-5 py-3 rounded-2xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-black/20 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <Mic size={18} className="text-emerald-700" />
              <span>Start teaching</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/demo"
              className="bg-emerald-800/60 hover:bg-emerald-800 border border-emerald-400/30 text-white px-5 py-3 rounded-2xl font-bold text-sm flex items-center gap-2 backdrop-blur-sm transition-all"
            >
              <Sparkles size={16} className="text-emerald-300" />
              <span>Interactive Demo</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Metric Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Today's Lessons"
          value={loading ? '...' : lessons.length.toString()}
          subtitle="FLN Plans Ready"
          icon={<BookOpen size={20} className="text-emerald-600" />}
          badgeColor="bg-emerald-50 text-emerald-700"
          href="/lessons"
        />
        <StatCard
          title="Saved Worksheets"
          value={loading ? '...' : worksheets.length.toString()}
          subtitle="Bilingual Printouts"
          icon={<Layers size={20} className="text-forest-600" />}
          badgeColor="bg-forest-50 text-forest-700"
          href="/worksheets"
        />
        <StatCard
          title="Flashcard Sets"
          value={loading ? '...' : flashcards.length.toString()}
          subtitle="Vocabulary Packs"
          icon={<Zap size={20} className="text-amber-600" />}
          badgeColor="bg-amber-50 text-amber-700"
          href="/flashcards"
        />
        <StatCard
          title="Offline Resources"
          value={loading ? '...' : `${offlineCount} Cached`}
          subtitle="Ready without Wi-Fi"
          icon={<HardDriveDownload size={20} className="text-teal-600" />}
          badgeColor="bg-teal-50 text-teal-700"
          href="/offline"
        />
      </div>

      {/* Main Action Cards */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-earth-900">Teaching Actions</h2>
          <span className="text-xs font-semibold text-earth-500">Multilingual Tools</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Action 1: Live Classroom */}
          <div className="glass-card rounded-3xl p-6 flex flex-col justify-between border-2 border-primary-200/60 bg-gradient-to-b from-white to-primary-50/30">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary-500 text-white flex items-center justify-center mb-4 shadow-md shadow-primary-500/20">
                <Mic size={24} />
              </div>
              <h3 className="text-xl font-bold text-earth-900">Live Classroom</h3>
              <p className="text-earth-600 text-xs sm:text-sm mt-1 mb-4 leading-relaxed">
                Translate your Hindi voice to Santhali in real time. Students hear local audio playback.
              </p>
            </div>
            <Link to="/live-classroom" className="button-primary text-center py-3 text-sm min-h-[44px]">
              Start Classroom
            </Link>
          </div>

          {/* Action 2: Text Translator */}
          <div className="glass-card rounded-3xl p-6 flex flex-col justify-between border border-earth-200 bg-white">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-forest-100 text-forest-700 flex items-center justify-center mb-4">
                <Languages size={24} />
              </div>
              <h3 className="text-xl font-bold text-earth-900">Text & Phrase Translator</h3>
              <p className="text-earth-600 text-xs sm:text-sm mt-1 mb-4 leading-relaxed">
                Type or copy any classroom instruction, story, or notice for instant Santhali translations.
              </p>
            </div>
            <Link to="/translate" className="button-forest text-center py-3 text-sm min-h-[44px]">
              Translate Now
            </Link>
          </div>

          {/* Action 3: Generate Lesson */}
          <div className="glass-card rounded-3xl p-6 flex flex-col justify-between border border-earth-200 bg-white">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
                <BookOpen size={24} />
              </div>
              <h3 className="text-xl font-bold text-earth-900">Create Lesson Plan</h3>
              <p className="text-earth-600 text-xs sm:text-sm mt-1 mb-4 leading-relaxed">
                Generate FLN-aligned bilingual scripts, activities, and formative assessments in seconds.
              </p>
            </div>
            <Link to="/lessons/create" className="button-secondary text-center py-3 text-sm min-h-[44px]">
              Generate Lesson
            </Link>
          </div>

          {/* Action 4: Generate Worksheet */}
          <div className="glass-card rounded-3xl p-6 flex flex-col justify-between border border-earth-200 bg-white">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
                <Layers size={24} />
              </div>
              <h3 className="text-xl font-bold text-earth-900">Create Worksheet</h3>
              <p className="text-earth-600 text-xs sm:text-sm mt-1 mb-4 leading-relaxed">
                Produce printable bilingual counting, matching, and visual worksheets for students.
              </p>
            </div>
            <Link to="/worksheets/create" className="button-secondary text-center py-3 text-sm min-h-[44px]">
              Generate Worksheet
            </Link>
          </div>

          {/* Action 5: Flashcards */}
          <div className="glass-card rounded-3xl p-6 flex flex-col justify-between border border-earth-200 bg-white">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mb-4">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold text-earth-900">Visual Flashcards</h3>
              <p className="text-earth-600 text-xs sm:text-sm mt-1 mb-4 leading-relaxed">
                Flip through animated flashcard sets with native pronunciation for numbers, animals, and fruits.
              </p>
            </div>
            <Link to="/flashcards" className="button-secondary text-center py-3 text-sm min-h-[44px]">
              Open Flashcards
            </Link>
          </div>

          {/* Action 6: FLN Assessment */}
          <div className="glass-card rounded-3xl p-6 flex flex-col justify-between border border-earth-200 bg-white">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <CheckCircle2 size={24} />
              </div>
              <h3 className="text-xl font-bold text-earth-900">Student FLN Quiz</h3>
              <p className="text-earth-600 text-xs sm:text-sm mt-1 mb-4 leading-relaxed">
                Conduct quick classroom oral quizzes to test numeracy and foundational vocabulary.
              </p>
            </div>
            <Link to="/assessments" className="button-secondary text-center py-3 text-sm min-h-[44px]">
              Start Quiz
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Lesson Plans & Worksheets preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2">
        {/* Recent Lessons */}
        <div className="glass-card rounded-3xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-earth-900 flex items-center gap-2">
              <BookOpen size={18} className="text-primary-600" /> Recent Lesson Plans
            </h3>
            <Link to="/lessons" className="text-xs font-bold text-primary-600 hover:underline">
              View All →
            </Link>
          </div>

          <div className="space-y-3">
            {lessons.slice(0, 3).map((lesson) => (
              <div
                key={lesson.id}
                className="p-3.5 rounded-2xl bg-white border border-earth-100 flex items-center justify-between gap-3 hover:border-primary-200 transition-colors"
              >
                <div>
                  <h4 className="text-sm font-bold text-earth-900">{lesson.title}</h4>
                  <div className="flex items-center gap-2 mt-1 text-[11px] text-earth-500 font-medium">
                    <span className="bg-earth-100 px-2 py-0.5 rounded-md">{lesson.classLevel}</span>
                    <span>•</span>
                    <span>{lesson.subject}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock size={10} /> {lesson.duration}m</span>
                  </div>
                </div>
                <Link
                  to="/lessons"
                  className="px-3 py-1.5 rounded-xl bg-earth-50 hover:bg-primary-50 text-earth-700 hover:text-primary-700 text-xs font-bold transition-colors min-h-[36px] flex items-center"
                >
                  View
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Classroom Phrases */}
        <div className="glass-card rounded-3xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-earth-900 flex items-center gap-2">
              <Languages size={18} className="text-forest-600" /> Quick Classroom Santhali
            </h3>
            <Link to="/translate" className="text-xs font-bold text-forest-700 hover:underline">
              Full Translator →
            </Link>
          </div>

          <div className="space-y-2.5">
            <PhraseItem hi="बच्चों, अपनी किताब खोलो।" sat="Gidrako, apeyaak puthi jhij pe." />
            <PhraseItem hi="एक से दस तक गिनती गिनो।" sat="Mit khon gel dhabic lekhaye pe." />
            <PhraseItem hi="सभी बच्चे बैठ जाओ और सुनो।" sat="Joto gidra durup pe ar anjom pe." />
          </div>
        </div>
      </div>
    </div>
  );
};

const PhraseItem = ({ hi, sat }: { hi: string; sat: string }) => (
  <div className="p-3 rounded-2xl bg-white border border-earth-100 flex flex-col gap-1">
    <p className="text-xs font-medium text-earth-600">Hindi: "{hi}"</p>
    <p className="text-xs font-bold text-forest-800">Santhali: "{sat}"</p>
  </div>
);

const StatCard = ({
  title,
  value,
  subtitle,
  icon,
  badgeColor = 'bg-primary-50 text-primary-700',
  href
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  badgeColor?: string;
  href: string;
}) => (
  <Link
    to={href}
    className="glass-card rounded-3xl p-5 flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg transition-all duration-200 cursor-pointer border border-slate-200/70 group"
  >
    <div className="flex items-center justify-between">
      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{title}</span>
      <div className={`w-9 h-9 rounded-2xl flex items-center justify-center ${badgeColor} group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
    </div>
    <div className="mt-4">
      <div className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">{value}</div>
      <p className="text-[11px] font-semibold text-slate-400 mt-0.5">{subtitle}</p>
    </div>
  </Link>
);