import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  BookOpen,
  ArrowLeft,
  Printer,
  Download,
  BookmarkCheck,
  RotateCcw,
  Clock,
  GraduationCap,
  Volume2,
  FileText
} from 'lucide-react';
import { lessonService } from '../../services/mockServices';
import { useAppStore } from '../../store';
import type { Lesson, SupportedLanguage } from '../../types';

export const CreateLesson = () => {
  const navigate = useNavigate();
  const { addToast } = useAppStore();

  const [classLevel, setClassLevel] = useState('Class 1');
  const [subject, setSubject] = useState('Numeracy');
  const [topic, setTopic] = useState('Counting 1 to 10');
  const [targetLanguage, setTargetLanguage] = useState<SupportedLanguage>('sat');
  const [difficulty, setDifficulty] = useState<'Beginner' | 'Standard' | 'Advanced'>('Beginner');
  const [duration, setDuration] = useState(30);
  const [learningOutcome, setLearningOutcome] = useState(
    'FLN-M1.2: Counts up to 10 concrete objects accurately and associates with quantity.'
  );

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLesson, setGeneratedLesson] = useState<Lesson | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    try {
      const lesson = await lessonService.createLesson({
        classLevel,
        subject,
        topic,
        targetLanguage,
        difficulty,
        duration,
        learningOutcome
      });
      setGeneratedLesson(lesson);
      addToast(`Generated lesson plan for ${topic}`, 'success');
    } catch (err) {
      console.error(err);
      addToast('Failed to generate lesson', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
    addToast('Opening print dialog for lesson plan', 'info');
  };

  const handleSaveOffline = async () => {
    if (generatedLesson) {
      await lessonService.toggleOffline(generatedLesson.id);
      addToast('Lesson saved to Offline Library cache', 'success');
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto pb-16">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link
          to="/lessons"
          className="flex items-center gap-1.5 text-xs font-bold text-earth-600 hover:text-earth-900 bg-white px-3 py-2 rounded-xl border border-earth-200 shadow-xs"
        >
          <ArrowLeft size={16} /> Back to Library
        </Link>
        <span className="text-xs font-semibold text-earth-500">
          NIPUN Bharat & FLN Aligned
        </span>
      </div>

      <header className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-earth-200 shadow-xs">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-display font-bold text-earth-900">
            Create Bilingual Lesson Plan
          </h1>
          <span className="bg-primary-100 text-primary-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
            AI Powered
          </span>
        </div>
        <p className="text-sm text-earth-600 mt-1">
          Generate complete Hindi ↔ Santhali lesson scripts with concrete activities and assessment prompts.
        </p>
      </header>

      {/* Generator Form */}
      <form
        onSubmit={handleGenerate}
        className="glass-card rounded-3xl p-6 sm:p-8 border border-earth-200 bg-white shadow-md space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Class Selection */}
          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Class Level
            </label>
            <select
              value={classLevel}
              onChange={(e) => setClassLevel(e.target.value)}
              className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            >
              <option value="Class 1">Class 1 (Grade 1)</option>
              <option value="Class 2">Class 2 (Grade 2)</option>
              <option value="Class 3">Class 3 (Grade 3)</option>
              <option value="Class 4">Class 4 (Grade 4)</option>
              <option value="Class 5">Class 5 (Grade 5)</option>
            </select>
          </div>

          {/* Subject */}
          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Subject
            </label>
            <select
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                setTopic(e.target.value === 'Numeracy' ? 'Counting 1 to 10' : 'Colors & Words');
              }}
              className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            >
              <option value="Numeracy">Numeracy (गणित / Lekha)</option>
              <option value="Literacy">Literacy & Language (भाषा / Ror)</option>
              <option value="Environmental Studies">Environmental Studies (पर्यावरण)</option>
            </select>
          </div>

          {/* Topic */}
          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Topic
            </label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            >
              {subject === 'Numeracy' ? (
                <>
                  <option value="Counting 1 to 10">Counting 1 to 10 (गिनती १-१०)</option>
                  <option value="Numbers 11 to 20">Numbers 11 to 20 (संख्या ज्ञान)</option>
                  <option value="Simple Addition">Simple Addition with Objects (जोड़)</option>
                  <option value="Subtraction Concept">Subtraction Concepts (घटाव)</option>
                  <option value="Shapes in Nature">Geometric Shapes in Nature (आकृतियाँ)</option>
                </>
              ) : (
                <>
                  <option value="Colors & Words">Colors in Nature (प्रकृति के रंग)</option>
                  <option value="Animals & Sounds">Domestic & Wild Animals (जानवर)</option>
                  <option value="Fruits & Trees">Local Fruits & Trees (फल और पेड़)</option>
                  <option value="Family & Home">Family & Community Members (परिवार)</option>
                  <option value="Daily Routine">Daily Routine & Actions (दैनिक कार्य)</option>
                </>
              )}
            </select>
          </div>

          {/* Target Language */}
          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Student Mother Tongue
            </label>
            <select
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value as SupportedLanguage)}
              className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            >
              <option value="sat">Santhali (ᱥᱟᱱᱛᱟᱲᱤ)</option>
              <option value="hoc">Ho (ᱦᱳ)</option>
              <option value="unr">Mundari (मुंडारी)</option>
            </select>
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Difficulty Level
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as any)}
              className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            >
              <option value="Beginner">Beginner (Level 1)</option>
              <option value="Standard">Standard (Level 2)</option>
              <option value="Advanced">Advanced (Level 3)</option>
            </select>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Lesson Duration
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            >
              <option value={20}>20 Minutes (Quick Focus)</option>
              <option value={30}>30 Minutes (Standard FLN)</option>
              <option value={45}>45 Minutes (Deep Activity)</option>
            </select>
          </div>
        </div>

        {/* Learning Outcome Field */}
        <div>
          <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
            Target FLN Learning Outcome
          </label>
          <input
            type="text"
            value={learningOutcome}
            onChange={(e) => setLearningOutcome(e.target.value)}
            className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-3 text-sm text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            placeholder="e.g. FLN-M1.2: Counts up to 10 concrete objects accurately..."
          />
        </div>

        <button
          type="submit"
          disabled={isGenerating}
          className="button-primary w-full py-3.5 text-base flex items-center justify-center gap-2 shadow-lg min-h-[48px]"
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
              <span>Generating FLN Bilingual Lesson...</span>
            </>
          ) : (
            <>
              <Sparkles size={18} />
              <span>Generate Bilingual Lesson Plan</span>
            </>
          )}
        </button>
      </form>

      {/* Lesson Preview Container */}
      {generatedLesson && (
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-earth-200 bg-white shadow-xl space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-300">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-earth-200">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 bg-primary-100 text-primary-800 text-xs font-bold rounded-md">
                  {generatedLesson.classLevel}
                </span>
                <span className="px-2.5 py-0.5 bg-forest-100 text-forest-800 text-xs font-bold rounded-md">
                  {generatedLesson.subject}
                </span>
                <span className="text-xs text-earth-500 flex items-center gap-1">
                  <Clock size={12} /> {generatedLesson.duration} mins
                </span>
              </div>
              <h2 className="text-2xl font-bold text-earth-900">{generatedLesson.title}</h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="p-2.5 bg-earth-100 hover:bg-earth-200 text-earth-800 rounded-xl transition-colors min-h-[40px] flex items-center gap-1.5 text-xs font-bold"
              >
                <Printer size={16} /> Print
              </button>
              <button
                onClick={handleSaveOffline}
                className="p-2.5 bg-forest-50 hover:bg-forest-100 text-forest-800 rounded-xl transition-colors min-h-[40px] flex items-center gap-1.5 text-xs font-bold border border-forest-200"
              >
                <BookmarkCheck size={16} /> Save Offline
              </button>
            </div>
          </div>

          {/* Section 1: Objective */}
          <div className="p-4 rounded-2xl bg-earth-50/70 border border-earth-100">
            <h3 className="text-xs font-bold text-primary-700 uppercase tracking-wider mb-1">
              1. Learning Objective & Outcome
            </h3>
            <p className="text-sm text-earth-800 font-medium">
              {generatedLesson.sections.objective}
            </p>
          </div>

          {/* Section 2: Teacher Script & Santhali Translation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-primary-50/70 border border-primary-100">
              <div className="flex items-center justify-between mb-1.5">
                <h3 className="text-xs font-bold text-primary-800 uppercase tracking-wider">
                  2. Teacher Script (Hindi)
                </h3>
                <span className="text-[10px] font-bold text-primary-600">Spoken in Class</span>
              </div>
              <p className="text-sm text-primary-950 font-medium leading-relaxed">
                "{generatedLesson.sections.teacherScript}"
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-forest-50/70 border border-forest-100">
              <div className="flex items-center justify-between mb-1.5">
                <h3 className="text-xs font-bold text-forest-800 uppercase tracking-wider">
                  3. Santhali Version (Mother Tongue)
                </h3>
                <span className="text-[10px] font-bold text-forest-600">Ol Chiki / Roman</span>
              </div>
              <p className="text-sm text-forest-950 font-semibold leading-relaxed">
                "{generatedLesson.sections.translatedScript}"
              </p>
            </div>
          </div>

          {/* Section 3: Student Activity & Concrete Examples */}
          <div className="p-4 rounded-2xl bg-white border border-earth-200">
            <h3 className="text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              4. Hands-on Student Activity
            </h3>
            <p className="text-sm text-earth-800 leading-relaxed mb-3">
              {generatedLesson.sections.studentActivity}
            </p>

            <h4 className="text-xs font-bold text-earth-600 mb-1.5">Key Vocabulary & Examples:</h4>
            <div className="flex flex-wrap gap-2">
              {generatedLesson.sections.examples.map((ex, i) => (
                <span
                  key={i}
                  className="text-xs bg-earth-100 text-earth-800 px-3 py-1 rounded-lg font-semibold"
                >
                  {ex}
                </span>
              ))}
            </div>
          </div>

          {/* Section 4: Practice & Assessment */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-earth-50 border border-earth-100">
              <h3 className="text-xs font-bold text-earth-700 uppercase tracking-wider mb-1">
                5. Guided Practice
              </h3>
              <p className="text-xs text-earth-700 leading-relaxed">
                {generatedLesson.sections.practice}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-earth-50 border border-earth-100">
              <h3 className="text-xs font-bold text-earth-700 uppercase tracking-wider mb-1">
                6. Formative Assessment Check
              </h3>
              <p className="text-xs text-earth-700 leading-relaxed">
                {generatedLesson.sections.assessment}
              </p>
            </div>
          </div>

          {/* Section 5: Homework */}
          <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200">
            <h3 className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-1">
              7. Contextual Home Activity
            </h3>
            <p className="text-xs text-amber-900 font-medium">
              {generatedLesson.sections.homework}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};