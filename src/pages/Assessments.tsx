import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Trophy,
  ArrowRight,
  GraduationCap
} from 'lucide-react';
import { assessmentService } from '../services/mockServices';
import { useAppStore } from '../store';
import type { AssessmentQuestion } from '../types';

export const Assessments = () => {
  const { addToast } = useAppStore();
  const [questions, setQuestions] = useState<AssessmentQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    setLoading(true);
    try {
      const data = await assessmentService.getQuestions();
      setQuestions(data);
      resetQuiz();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setScore(0);
    setQuizFinished(false);
  };

  const handleSelectOption = (opt: string) => {
    if (isAnswered) return;
    setSelectedOption(opt);
    setIsAnswered(true);

    const currentQ = questions[currentIndex];
    const correct = opt === currentQ.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      setScore((prev) => prev + 1);
      addToast('Correct answer! Very good! (Bes thik!)', 'success');
    } else {
      addToast('Try again or review the explanation below.', 'warning');
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setIsCorrect(false);
    } else {
      setQuizFinished(true);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-20 text-earth-500 gap-3">
        <div className="w-6 h-6 rounded-full border-2 border-primary-500 border-t-transparent animate-spin" />
        <span className="text-sm font-semibold">Loading FLN Assessment Questions...</span>
      </div>
    );
  }

  const currentQ = questions[currentIndex];

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto pb-16">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-earth-200 shadow-xs flex justify-between items-center">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-earth-900">
              FLN Classroom Assessment
            </h1>
            <span className="bg-forest-100 text-forest-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              Interactive Quiz
            </span>
          </div>
          <p className="text-xs sm:text-sm text-earth-600 mt-1">
            Conduct quick oral & visual quizzes to evaluate foundational numeracy and literacy.
          </p>
        </div>

        <button
          onClick={resetQuiz}
          className="p-2.5 text-earth-500 hover:text-earth-900 hover:bg-earth-100 rounded-xl transition-colors"
          title="Restart Quiz"
        >
          <RotateCcw size={18} />
        </button>
      </header>

      {/* Quiz Body or Results Screen */}
      {!quizFinished && currentQ ? (
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-earth-200 bg-white shadow-xl space-y-6">
          {/* Progress Bar & Counter */}
          <div>
            <div className="flex justify-between items-center text-xs font-bold text-earth-500 mb-2">
              <span>Question {currentIndex + 1} of {questions.length}</span>
              <span>Score: {score} / {currentIndex + (isAnswered ? 1 : 0)}</span>
            </div>
            <div className="w-full h-2.5 bg-earth-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary-500 transition-all duration-300 rounded-full"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Text in Hindi & Santhali */}
          <div className="p-5 rounded-2xl bg-earth-50 border border-earth-100">
            <div className="text-xs font-bold text-primary-700 uppercase tracking-wider mb-1">
              Class: {currentQ.classLevel} • {currentQ.subject}
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-earth-900 leading-snug">
              {currentQ.promptHindi}
            </h3>
            <p className="text-sm font-semibold text-forest-700 mt-1">
              {currentQ.promptSanthali}
            </p>
          </div>

          {/* Visual Content */}
          <div className="p-6 rounded-2xl bg-white border-2 border-dashed border-earth-200 text-4xl sm:text-5xl text-center py-6 tracking-widest select-none">
            {currentQ.visualContent}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === opt;
              const isCorrectOpt = opt === currentQ.correctAnswer;

              let btnStyle = 'bg-white border-earth-200 text-earth-800 hover:border-primary-400';
              if (isAnswered) {
                if (isCorrectOpt) {
                  btnStyle = 'bg-forest-50 border-forest-400 text-forest-900 font-bold';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-red-50 border-red-300 text-red-900 line-through';
                } else {
                  btnStyle = 'bg-earth-50 border-earth-200 text-earth-400 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt)}
                  disabled={isAnswered}
                  className={`p-4 rounded-2xl border-2 text-sm sm:text-base font-semibold text-left transition-all flex items-center justify-between min-h-[52px] ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {isAnswered && isCorrectOpt && <CheckCircle2 size={20} className="text-forest-600" />}
                  {isAnswered && isSelected && !isCorrect && <XCircle size={20} className="text-red-500" />}
                </button>
              );
            })}
          </div>

          {/* Feedback & Explanation Card */}
          {isAnswered && (
            <div
              className={`p-4 rounded-2xl border flex flex-col gap-1.5 animate-in fade-in duration-200 ${
                isCorrect
                  ? 'bg-forest-50 border-forest-200 text-forest-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm">
                {isCorrect ? <CheckCircle2 size={18} className="text-forest-600" /> : <HelpCircle size={18} className="text-amber-600" />}
                <span>{isCorrect ? 'Correct! Very Good! ✓' : 'Incorrect — Try again next time.'}</span>
              </div>
              <p className="text-xs font-medium leading-relaxed">
                {currentQ.explanation}
              </p>
            </div>
          )}

          {/* Next Button */}
          {isAnswered && (
            <div className="flex justify-end pt-2">
              <button
                onClick={handleNext}
                className="button-primary py-3 px-8 text-sm flex items-center gap-2 min-h-[44px]"
              >
                <span>{currentIndex + 1 === questions.length ? 'View Results' : 'Next Question'}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Quiz Finished Screen */
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-earth-200 bg-white shadow-2xl text-center flex flex-col items-center gap-6 animate-in zoom-in-95 duration-300">
          <div className="w-20 h-20 rounded-3xl bg-primary-100 text-primary-600 flex items-center justify-center shadow-lg">
            <Trophy size={40} />
          </div>

          <div>
            <h2 className="text-3xl font-display font-bold text-earth-900">
              Assessment Completed! 🎉
            </h2>
            <p className="text-sm text-earth-600 mt-1">
              Here is the student performance summary for today's FLN assessment.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 w-full max-w-md my-2">
            <div className="p-4 rounded-2xl bg-earth-50 border border-earth-200">
              <div className="text-2xl font-bold text-earth-900">{questions.length}</div>
              <div className="text-[11px] text-earth-500 font-bold uppercase mt-0.5">Total</div>
            </div>
            <div className="p-4 rounded-2xl bg-forest-50 border border-forest-200">
              <div className="text-2xl font-bold text-forest-700">{score}</div>
              <div className="text-[11px] text-forest-600 font-bold uppercase mt-0.5">Correct</div>
            </div>
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200">
              <div className="text-2xl font-bold text-red-600">{questions.length - score}</div>
              <div className="text-[11px] text-red-500 font-bold uppercase mt-0.5">Incorrect</div>
            </div>
          </div>

          <div className="text-sm font-semibold text-earth-700">
            Performance: {score === questions.length ? '🌟 Outstanding Master!' : score >= 3 ? '👍 Good foundational grasp' : '🔄 Needs more visual practice'}
          </div>

          <div className="flex gap-4">
            <button
              onClick={resetQuiz}
              className="button-primary py-3 px-8 text-sm flex items-center gap-2 min-h-[44px]"
            >
              <RotateCcw size={16} />
              <span>Retry Assessment</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};