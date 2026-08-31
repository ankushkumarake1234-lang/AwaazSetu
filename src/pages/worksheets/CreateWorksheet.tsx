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
          className="flex items-center gap-1.5 text-xs font-semibold text-earth-600 hover:text-earth-900 bg-white px-3 py-2 rounded-lg border border-earth-200 shadow-sm transition-colors"
        >
          <ArrowLeft size={16} /> Back to Worksheets
        </Link>
        <span className="text-xs font-semibold text-earth-500">
          Print-Ready Classroom Activity
        </span>
      </div>

      <header className="bg-white p-6 rounded-2xl border border-earth-200 shadow-sm">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-display font-bold text-earth-900">
            Create Bilingual Worksheet
          </h1>
          <span className="bg-forest-50 border border-forest-100 text-forest-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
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
        className="glass-card p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-[11px] font-bold text-earth-500 uppercase tracking-wider mb-2">
              Class Level
            </label>
            <select
              value={classLevel}
              onChange={(e) => setClassLevel(e.target.value)}
              className="w-full bg-white border border-earth-200 hover:border-earth-300 rounded-xl px-4 py-2.5 text-sm font-medium text-earth-900 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 min-h-[44px] transition-all"
            >
              <option value="Class 1">Class 1</option>
              <option value="Class 2">Class 2</option>
              <option value="Class 3">Class 3</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-earth-500 uppercase tracking-wider mb-2">
              Subject
            </label>
            <select
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                setTopic(e.target.value === 'Numeracy' ? 'Counting 1 to 10 with Forest Fruits' : 'Colors of Flowers');
              }}
              className="w-full bg-white border border-earth-200 hover:border-earth-300 rounded-xl px-4 py-2.5 text-sm font-medium text-earth-900 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 min-h-[44px] transition-all"
            >
              <option value="Numeracy">Foundational Numeracy</option>
              <option value="Literacy">Foundational Literacy</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-earth-500 uppercase tracking-wider mb-2">
              Topic
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-white border border-earth-200 hover:border-earth-300 rounded-xl px-4 py-2.5 text-sm font-medium text-earth-900 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 min-h-[44px] transition-all"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-earth-500 uppercase tracking-wider mb-2">
              Student Language
            </label>
            <select
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value as SupportedLanguage)}
              className="w-full bg-white border border-earth-200 hover:border-earth-300 rounded-xl px-4 py-2.5 text-sm font-medium text-earth-900 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 min-h-[44px] transition-all"
            >
              <option value="sat">Santhali (ᱥᱟᱱᱛᱟᱲᱤ)</option>
              <option value="hoc">Ho (ᱦᱳ)</option>
              <option value="unr">Mundari (मुंडारी)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-earth-500 uppercase tracking-wider mb-2">
              Difficulty
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as any)}
              className="w-full bg-white border border-earth-200 hover:border-earth-300 rounded-xl px-4 py-2.5 text-sm font-medium text-earth-900 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 min-h-[44px] transition-all"
            >
              <option value="Beginner">Beginner (Visuals & Emojis)</option>
              <option value="Standard">Standard (Numbers & Words)</option>
              <option value="Advanced">Advanced (Word Problems)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-earth-500 uppercase tracking-wider mb-2">
              Number of Questions
            </label>
            <select
              value={numQuestions}
              onChange={(e) => setNumQuestions(Number(e.target.value))}
              className="w-full bg-white border border-earth-200 hover:border-earth-300 rounded-xl px-4 py-2.5 text-sm font-medium text-earth-900 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 min-h-[44px] transition-all"
            >
              <option value={3}>3 Questions (Single Sheet)</option>
              <option value={5}>5 Questions (Standard Practice)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={isGenerating}
          className="button-primary w-full py-3 text-sm flex items-center justify-center gap-2 min-h-[48px] mt-4"
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 rounded-full border-2 border-white/50 border-t-white animate-spin" />
              <span>Generating Bilingual Worksheet...</span>
            </>
          ) : (
            <>
              <Sparkles size={16} />
              <span>Generate Worksheet Now</span>
            </>
          )}
        </button>
      </form>

      {/* Generated Worksheet Print-Ready Preview */}
      {generatedWorksheet && (
        <div className="bg-white rounded-2xl p-8 border border-earth-200 shadow-sm space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-300 print:border-none print:shadow-none print:p-0">
          {/* Printable Header */}
          <div className="border-b border-earth-300 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-lg text-primary-700">VernacularEdu</span>
                <span className="text-[10px] bg-earth-100 text-earth-700 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  FOUNDATIONAL NUMERACY
                </span>
              </div>
              <h2 className="text-xl font-bold text-earth-900 mt-1">{generatedWorksheet.title}</h2>
              <div className="flex gap-4 text-xs font-semibold text-earth-500 mt-1">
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
                className="bg-white border border-earth-200 hover:bg-earth-50 text-earth-700 rounded-lg text-xs font-semibold py-2 px-4 flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <Printer size={14} /> Print Worksheet
              </button>
            </div>
          </div>

          {/* Student Info Line on Worksheet */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pb-4 border-b border-earth-200 text-xs font-semibold text-earth-700">
            <div>Student Name: _______________________</div>
            <div>Roll No: _______</div>
            <div>Date: ____________</div>
          </div>

          {/* Question List */}
          <div className="space-y-6">
            {generatedWorksheet.questions.map((q, idx) => (
              <div key={q.id} className="p-5 rounded-xl bg-white border border-earth-200">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-5 h-5 rounded-md bg-earth-100 text-earth-800 flex items-center justify-center text-xs font-bold border border-earth-200">
                    {idx + 1}
                  </span>
                  <span className="text-[10px] font-bold text-earth-500 uppercase tracking-wider">
                    {q.type}
                  </span>
                </div>

                {/* Instructions in Hindi & Santhali */}
                <div className="mb-4">
                  <p className="text-sm font-semibold text-earth-900">{q.instructionSource}</p>
                  <p className="text-xs font-medium text-forest-700 mt-0.5">{q.instructionTarget}</p>
                </div>

                {/* Content / Visuals */}
                <div className="my-4 p-5 rounded-lg bg-earth-50/50 border border-earth-100 text-3xl text-center tracking-widest">
                  {q.content}
                </div>

                {/* Options / Answer Area */}
                {q.options && (
                  <div className="grid grid-cols-3 gap-4">
                    {q.options.map((opt, oIdx) => (
                      <div
                        key={oIdx}
                        className="flex items-center gap-2.5 p-3 rounded-lg bg-white border border-earth-200 text-sm font-semibold text-earth-700 cursor-pointer"
                      >
                        <span className="w-4 h-4 rounded-full border border-earth-300 flex items-center justify-center" />
                        <span>{opt}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Worksheet Footer */}
          <div className="pt-4 border-t border-earth-200 flex justify-between items-center text-[10px] font-medium text-earth-400">
            <span>VernacularEdu AI Multilingual Classroom Learning Worksheet</span>
            <span>Teacher Evaluation: ⭐️ ⭐️ ⭐️ ⭐️ ⭐️</span>
          </div>
        </div>
      )}
    </div>
  );
};