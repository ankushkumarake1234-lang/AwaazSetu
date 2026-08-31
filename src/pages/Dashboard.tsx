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
      {/* Header Banner - Clean Premium Design */}
      <header className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-900 via-primary-900 to-forest-900 text-white p-7 sm:p-10 shadow-lg shadow-primary-900/20">
        {/* Subtle Background Pattern */}
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-primary-800/50 to-transparent pointer-events-none" />
        <div className="absolute -right-10 -top-16 w-64 h-64 bg-forest-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-16 w-56 h-56 bg-primary-500/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary-900 bg-primary-100 px-2.5 py-1 rounded-sm shadow-sm">
                Teaching in Santhali
              </span>
              <span className="text-xs text-primary-200 font-medium flex items-center gap-1.5">
                <Calendar size={14} className="text-primary-300" /> {new Date().toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' })}
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-white leading-tight">
              Good morning, {teacher?.name || 'Anita'}.
            </h1>
            <p className="text-sm sm:text-base text-primary-100 mt-3 font-normal leading-relaxed max-w-xl">
              Make every explanation land in the language children know best in <strong className="text-white font-semibold">{teacher?.school || 'Kendujhar Primary School'}</strong>.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            <Link
              to="/live-classroom"
              className="bg-white text-primary-900 hover:bg-primary-50 px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-sm transition-all"
            >
              <Mic size={18} className="text-primary-600" />
              <span>Start teaching</span>
              <ArrowRight size={16} />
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
          icon={<BookOpen size={18} className="text-primary-600" />}
          badgeColor="bg-primary-50 border border-primary-100 text-primary-700"
          href="/lessons"
        />
        <StatCard
          title="Saved Worksheets"
          value={loading ? '...' : worksheets.length.toString()}
          subtitle="Bilingual Printouts"
          icon={<Layers size={18} className="text-forest-600" />}
          badgeColor="bg-forest-50 border border-forest-100 text-forest-700"
          href="/worksheets"
        />
        <StatCard
          title="Flashcard Sets"
          value={loading ? '...' : flashcards.length.toString()}
          subtitle="Vocabulary Packs"
          icon={<Zap size={18} className="text-accent-600" />}
          badgeColor="bg-amber-50 border border-amber-100 text-accent-700"
          href="/flashcards"
        />
        <StatCard
          title="Offline Resources"
          value={loading ? '...' : `${offlineCount} Cached`}
          subtitle="Ready without Wi-Fi"
          icon={<HardDriveDownload size={18} className="text-earth-600" />}
          badgeColor="bg-earth-100 border border-earth-200 text-earth-700"
          href="/offline"
        />
      </div>

      {/* Main Action Cards */}
      <div>
        <div className="flex justify-between items-end mb-4">
          <div>
            <h2 className="text-xl font-bold text-earth-900">Teaching Actions</h2>
            <p className="text-sm text-earth-500 mt-0.5">Quick access to multilingual tools</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Action 1: Live Classroom */}
          <div className="glass-card p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-primary-50 border border-primary-100 text-primary-700 flex items-center justify-center mb-4">
                <Mic size={20} />
              </div>
              <h3 className="text-lg font-bold text-earth-900">Live Classroom</h3>
              <p className="text-earth-600 text-sm mt-2 mb-6 leading-relaxed">
                Translate your Hindi voice to Santhali in real time. Students hear local audio playback.
              </p>
            </div>
            <Link to="/live-classroom" className="button-primary w-full text-center py-2.5 text-sm">
              Start Classroom
            </Link>
          </div>

          {/* Action 2: Text Translator */}
          <div className="glass-card p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-forest-50 border border-forest-100 text-forest-700 flex items-center justify-center mb-4">
                <Languages size={20} />
              </div>
              <h3 className="text-lg font-bold text-earth-900">Text Translator</h3>
              <p className="text-earth-600 text-sm mt-2 mb-6 leading-relaxed">
                Type or copy any classroom instruction, story, or notice for instant translations.
              </p>
            </div>
            <Link to="/translate" className="button-forest w-full text-center py-2.5 text-sm">
              Translate Now
            </Link>
          </div>

          {/* Action 3: Generate Lesson */}
          <div className="glass-card p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-earth-100 border border-earth-200 text-earth-700 flex items-center justify-center mb-4">
                <BookOpen size={20} />
              </div>
              <h3 className="text-lg font-bold text-earth-900">Create Lesson Plan</h3>
              <p className="text-earth-600 text-sm mt-2 mb-6 leading-relaxed">
                Generate FLN-aligned bilingual scripts, activities, and formative assessments.
              </p>
            </div>
            <Link to="/lessons/create" className="button-secondary w-full text-center py-2.5 text-sm">
              Generate Lesson
            </Link>
          </div>

          {/* Action 4: Generate Worksheet */}
          <div className="glass-card p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-earth-100 border border-earth-200 text-earth-700 flex items-center justify-center mb-4">
                <Layers size={20} />
              </div>
              <h3 className="text-lg font-bold text-earth-900">Create Worksheet</h3>
              <p className="text-earth-600 text-sm mt-2 mb-6 leading-relaxed">
                Produce printable bilingual counting, matching, and visual worksheets for students.
              </p>
            </div>
            <Link to="/worksheets/create" className="button-secondary w-full text-center py-2.5 text-sm">
              Generate Worksheet
            </Link>
          </div>

          {/* Action 5: Flashcards */}
          <div className="glass-card p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-earth-100 border border-earth-200 text-earth-700 flex items-center justify-center mb-4">
                <Zap size={20} />
              </div>
              <h3 className="text-lg font-bold text-earth-900">Visual Flashcards</h3>
              <p className="text-earth-600 text-sm mt-2 mb-6 leading-relaxed">
                Flip through animated flashcard sets with native pronunciation.
              </p>
            </div>
            <Link to="/flashcards" className="button-secondary w-full text-center py-2.5 text-sm">
              Open Flashcards
            </Link>
          </div>

          {/* Action 6: FLN Assessment */}
          <div className="glass-card p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-earth-100 border border-earth-200 text-earth-700 flex items-center justify-center mb-4">
                <CheckCircle2 size={20} />
              </div>
              <h3 className="text-lg font-bold text-earth-900">Student FLN Quiz</h3>
              <p className="text-earth-600 text-sm mt-2 mb-6 leading-relaxed">
                Conduct quick classroom oral quizzes to test numeracy and foundational vocabulary.
              </p>
            </div>
            <Link to="/assessments" className="button-secondary w-full text-center py-2.5 text-sm">
              Start Quiz
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Lesson Plans & Worksheets preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
        {/* Recent Lessons */}
        <div className="bg-white border border-earth-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4 border-b border-earth-100 pb-4">
            <h3 className="text-base font-bold text-earth-900 flex items-center gap-2">
              <BookOpen size={16} className="text-primary-600" /> Recent Lesson Plans
            </h3>
            <Link to="/lessons" className="text-xs font-semibold text-primary-600 hover:text-primary-700 transition-colors">
              View All →
            </Link>
          </div>

          <div className="space-y-2">
            {lessons.slice(0, 3).map((lesson) => (
              <div
                key={lesson.id}
                className="p-3 rounded-xl hover:bg-earth-50 flex items-center justify-between gap-3 transition-colors border border-transparent hover:border-earth-200"
              >
                <div>
                  <h4 className="text-sm font-semibold text-earth-900">{lesson.title}</h4>
                  <div className="flex items-center gap-2 mt-1 text-[11px] text-earth-500 font-medium">
                    <span className="bg-earth-100 text-earth-700 px-2 py-0.5 rounded-sm">{lesson.classLevel}</span>
                    <span>•</span>
                    <span>{lesson.subject}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock size={10} /> {lesson.duration}m</span>
                  </div>
                </div>
                <Link
                  to="/lessons"
                  className="px-3 py-1.5 rounded-lg bg-white border border-earth-200 hover:bg-earth-50 text-earth-700 text-xs font-semibold transition-colors"
                >
                  View
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Classroom Phrases */}
        <div className="bg-white border border-earth-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4 border-b border-earth-100 pb-4">
            <h3 className="text-base font-bold text-earth-900 flex items-center gap-2">
              <Languages size={16} className="text-forest-600" /> Quick Classroom Santhali
            </h3>
            <Link to="/translate" className="text-xs font-semibold text-forest-700 hover:text-forest-800 transition-colors">
              Full Translator →
            </Link>
          </div>

          <div className="space-y-3">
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
  <div className="p-3 rounded-xl bg-earth-50/50 border border-earth-100 flex flex-col gap-1.5 hover:bg-earth-50 transition-colors">
    <p className="text-xs text-earth-600"><span className="font-semibold">Hindi:</span> "{hi}"</p>
    <p className="text-xs text-forest-800"><span className="font-semibold">Santhali:</span> "{sat}"</p>
  </div>
);

const StatCard = ({
  title,
  value,
  subtitle,
  icon,
  badgeColor,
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
    className="bg-white rounded-2xl p-5 flex flex-col justify-between border border-earth-200 hover:border-primary-300 hover:shadow-md hover:shadow-earth-900/5 hover:-translate-y-0.5 transition-all duration-300 group"
  >
    <div className="flex items-center justify-between">
      <span className="text-[10px] font-bold text-earth-500 uppercase tracking-wider">{title}</span>
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform ${badgeColor}`}>
        {icon}
      </div>
    </div>
    <div className="mt-4">
      <div className="text-2xl font-display font-bold text-earth-900">{value}</div>
      <p className="text-[10px] font-medium text-earth-500 mt-1">{subtitle}</p>
    </div>
  </Link>
);