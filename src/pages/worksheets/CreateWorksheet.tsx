import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Layers,
  ArrowLeft,
  Printer,
  BookmarkCheck,
  CheckCircle2,
  HelpCircle,
  FileCheck
} from 'lucide-react';
import { worksheetService } from '../../services/mockServices';
import { useAppStore } from '../../store';
import type { Worksheet, SupportedLanguage } from '../../types';

export const CreateWorksheet = () => {
  const { addToast } = useAppStore();

  const [classLevel, setClassLevel] = useState('Class 1');
  const [subject, setSubject] = useState('Numeracy');
  const [topic, setTopic] = useState('Counting 1 to 10 with Forest Fruits');
  const [targetLanguage, setTargetLanguage] = useState<SupportedLanguage>('sat');
  const [difficulty, setDifficulty] = useState<'Beginner' | 'Standard' | 'Advanced'>('Beginner');
  const [numQuestions, setNumQuestions] = useState(3);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedWorksheet, setGeneratedWorksheet] = useState<Worksheet | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    try {
      const ws = await worksheetService.createWorksheet({
        classLevel,
        subject,
        topic,
        targetLanguage,
        difficulty,
        numQuestions
      });
      setGeneratedWorksheet(ws);
      addToast(`Generated worksheet for ${topic}`, 'success');
    } catch (err) {
      console.error(err);
      addToast('Failed to generate worksheet', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
    addToast('Opening print preview for student worksheet', 'info');
  };

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto pb-16">
      <div className="flex items-center justify-between">
        <Link
          to="/worksheets"
          className="flex items-center gap-1.5 text-xs font-bold text-earth-600 hover:text-earth-900 bg-white px-3 py-2 rounded-xl border border-earth-200 shadow-xs"
        >
          <ArrowLeft size={16} /> Back to Worksheets
        </Link>
        <span className="text-xs font-semibold text-earth-500">
          Print-Ready Classroom Activity
        </span>
      </div>

      <header className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-earth-200 shadow-xs">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-display font-bold text-earth-900">
            Create Bilingual Worksheet
          </h1>
          <span className="bg-forest-100 text-forest-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
            Printable PDF
          </span>
        </div>
        <p className="text-sm text-earth-600 mt-1">
          Produce visual worksheets with instructions in both Hindi and Santhali for your students.
        </p>
      </header>

      {/* Generator Form */}
      <form
        onSubmit={handleGenerate}
        className="glass-card rounded-3xl p-6 sm:p-8 border border-earth-200 bg-white shadow-md space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Class Level
            </label>
            <select
              value={classLevel}
              onChange={(e) => setClassLevel(e.target.value)}
              className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            >
              <option value="Class 1">Class 1</option>
              <option value="Class 2">Class 2</option>
              <option value="Class 3">Class 3</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Subject
            </label>
            <select
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                setTopic(e.target.value === 'Numeracy' ? 'Counting 1 to 10 with Forest Fruits' : 'Colors of Flowers');
              }}
              className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            >
              <option value="Numeracy">Foundational Numeracy</option>
              <option value="Literacy">Foundational Literacy</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Topic
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Student Language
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

          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Difficulty
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as any)}
              className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            >
              <option value="Beginner">Beginner (Visuals & Emojis)</option>
              <option value="Standard">Standard (Numbers & Words)</option>
              <option value="Advanced">Advanced (Word Problems)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Number of Questions
            </label>
            <select
              value={numQuestions}
              onChange={(e) => setNumQuestions(Number(e.target.value))}
              className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            >
              <option value={3}>3 Questions (Single Sheet)</option>
              <option value={5}>5 Questions (Standard Practice)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={isGenerating}
          className="button-forest w-full py-3.5 text-base flex items-center justify-center gap-2 shadow-lg min-h-[48px]"
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
              <span>Generating Bilingual Worksheet...</span>
            </>
          ) : (
            <>
              <Sparkles size={18} />
              <span>Generate Worksheet Now</span>
            </>
          )}
        </button>
      </form>

      {/* Generated Worksheet Print-Ready Preview */}
      {generatedWorksheet && (
        <div className="bg-white rounded-3xl p-8 border-2 border-earth-300 shadow-2xl space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-300 print:border-none print:shadow-none">
          {/* Printable Header */}
          <div className="border-b-2 border-earth-800 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-xl text-primary-700">VernacularEdu AI</span>
                <span className="text-xs bg-earth-100 text-earth-800 font-bold px-2 py-0.5 rounded">
                  FOUNDATIONAL NUMERACY
                </span>
              </div>
              <h2 className="text-2xl font-bold text-earth-900 mt-1">{generatedWorksheet.title}</h2>
              <div className="flex gap-4 text-xs font-semibold text-earth-600 mt-1">
                <span>Class: {generatedWorksheet.classLevel}</span>
                <span>•</span>
                <span>Subject: {generatedWorksheet.subject}</span>
                <span>•</span>
                <span>Language: Santhali</span>
              </div>
            </div>

            <div className="flex items-center gap-2 print:hidden">
              <button
                onClick={handlePrint}
                className="button-primary text-xs py-2 px-4 flex items-center gap-1.5"
              >
                <Printer size={16} /> Print Worksheet
              </button>
            </div>
          </div>

          {/* Student Info Line on Worksheet */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pb-4 border-b border-earth-200 text-xs font-medium text-earth-700">
            <div>Student Name: _______________________</div>
            <div>Roll No: _______</div>
            <div>Date: ____________</div>
          </div>

          {/* Question List */}
          <div className="space-y-6">
            {generatedWorksheet.questions.map((q, idx) => (
              <div key={q.id} className="p-5 rounded-2xl bg-earth-50/60 border border-earth-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-6 rounded-full bg-earth-800 text-white flex items-center justify-center text-xs font-bold">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-bold text-earth-500 uppercase tracking-wider">
                    {q.type}
                  </span>
                </div>

                {/* Instructions in Hindi & Santhali */}
                <div className="mb-3">
                  <p className="text-sm font-bold text-earth-900">{q.instructionSource}</p>
                  <p className="text-xs font-semibold text-forest-700 mt-0.5">{q.instructionTarget}</p>
                </div>

                {/* Content / Visuals */}
                <div className="my-4 p-4 rounded-xl bg-white border border-earth-200 text-3xl text-center tracking-widest">
                  {q.content}
                </div>

                {/* Options / Answer Area */}
                {q.options && (
                  <div className="grid grid-cols-3 gap-3">
                    {q.options.map((opt, oIdx) => (
                      <div
                        key={oIdx}
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-earth-200 text-sm font-bold text-earth-800 hover:border-primary-400 cursor-pointer"
                      >
                        <span className="w-5 h-5 rounded-full border-2 border-earth-400 flex items-center justify-center text-[10px]" />
                        <span>{opt}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Worksheet Footer */}
          <div className="pt-4 border-t border-earth-200 flex justify-between items-center text-[11px] text-earth-500">
            <span>VernacularEdu AI Multilingual Classroom Learning Worksheet</span>
            <span>Teacher Evaluation: ⭐️ ⭐️ ⭐️ ⭐️ ⭐️</span>
          </div>
        </div>
      )}
    </div>
  );
};