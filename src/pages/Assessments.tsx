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
      <header className="bg-white p-6 rounded-2xl border border-earth-200 shadow-sm flex justify-between items-center">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-display font-bold text-earth-900">
              FLN Classroom Assessment
            </h1>
            <span className="bg-forest-50 border border-forest-100 text-forest-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Interactive Quiz
            </span>
          </div>
          <p className="text-sm text-earth-600 mt-1">
            Conduct quick oral & visual quizzes to evaluate foundational numeracy and literacy.
          </p>
        </div>

        <button
          onClick={resetQuiz}
          className="p-2 text-earth-400 hover:text-earth-800 hover:bg-earth-50 rounded-lg transition-colors border border-transparent hover:border-earth-200"
          title="Restart Quiz"
        >
          <RotateCcw size={18} />
        </button>
      </header>

      {/* Quiz Body or Results Screen */}
      {!quizFinished && currentQ ? (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-earth-200 shadow-sm space-y-6">
          {/* Progress Bar & Counter */}
          <div>
            <div className="flex justify-between items-center text-[11px] font-bold text-earth-500 uppercase tracking-wider mb-2">
              <span>Question {currentIndex + 1} of {questions.length}</span>
              <span>Score: {score} / {currentIndex + (isAnswered ? 1 : 0)}</span>
            </div>
            <div className="w-full h-2 bg-earth-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary-500 transition-all duration-300 rounded-full"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Text in Hindi & Santhali */}
          <div className="p-5 rounded-xl bg-earth-50 border border-earth-100">
            <div className="text-[10px] font-bold text-primary-700 uppercase tracking-wider mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-500"></span>
              Class: {currentQ.classLevel} • {currentQ.subject}
            </div>
            <h3 className="text-lg font-bold text-earth-900 leading-snug">
              {currentQ.promptHindi}
            </h3>
            <p className="text-sm font-medium text-forest-700 mt-1">
              {currentQ.promptSanthali}
            </p>
          </div>

          {/* Visual Content */}
          <div className="p-6 rounded-xl bg-white border border-earth-200 text-4xl sm:text-5xl text-center py-8 tracking-widest select-none shadow-sm">
            {currentQ.visualContent}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === opt;
              const isCorrectOpt = opt === currentQ.correctAnswer;

              let btnStyle = 'bg-white border-earth-200 text-earth-800 hover:border-primary-400 hover:bg-primary-50/30';
              if (isAnswered) {
                if (isCorrectOpt) {
                  btnStyle = 'bg-forest-50 border-forest-400 text-forest-900 font-bold';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-red-50 border-red-300 text-red-900 line-through';
                } else {
                  btnStyle = 'bg-earth-50/50 border-earth-100 text-earth-400 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt)}
                  disabled={isAnswered}
                  className={`p-4 rounded-xl border text-sm sm:text-base font-semibold text-left transition-all flex items-center justify-between min-h-[52px] shadow-sm ${btnStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full border flex items-center justify-center text-[10px] ${
                      isAnswered && isCorrectOpt ? 'border-forest-500 bg-forest-100 text-forest-700' :
                      isAnswered && isSelected && !isCorrect ? 'border-red-400 bg-red-100 text-red-700' :
                      'border-earth-300'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </div>
                  {isAnswered && isCorrectOpt && <CheckCircle2 size={18} className="text-forest-600" />}
                  {isAnswered && isSelected && !isCorrect && <XCircle size={18} className="text-red-500" />}
                </button>
              );
            })}
          </div>

          {/* Feedback & Explanation Card */}
          {isAnswered && (
            <div
              className={`p-4 rounded-xl border flex flex-col gap-2 animate-in fade-in duration-200 ${
                isCorrect
                  ? 'bg-forest-50 border-forest-200 text-forest-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm">
                {isCorrect ? <CheckCircle2 size={16} className="text-forest-600" /> : <HelpCircle size={16} className="text-amber-600" />}
                <span>{isCorrect ? 'Correct! Very Good! ✓' : 'Incorrect — Try again next time.'}</span>
              </div>
              <p className="text-xs font-medium leading-relaxed opacity-90">
                {currentQ.explanation}
              </p>
            </div>
          )}

          {/* Next Button */}
          {isAnswered && (
            <div className="flex justify-end pt-4 border-t border-earth-100 mt-2">
              <button
                onClick={handleNext}
                className="button-primary py-2.5 px-6 text-sm flex items-center gap-2 min-h-[40px]"
              >
                <span>{currentIndex + 1 === questions.length ? 'View Results' : 'Next Question'}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Quiz Finished Screen */
        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-earth-200 shadow-sm text-center flex flex-col items-center gap-6 animate-in zoom-in-95 duration-300">
          <div className="w-20 h-20 rounded-2xl bg-primary-50 border border-primary-100 text-primary-600 flex items-center justify-center shadow-sm">
            <Trophy size={36} />
          </div>

          <div>
            <h2 className="text-2xl font-display font-bold text-earth-900">
              Assessment Completed! 🎉
            </h2>
            <p className="text-sm text-earth-600 mt-2 max-w-md">
              Here is the student performance summary for today's FLN assessment.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 w-full max-w-md my-4">
            <div className="p-4 rounded-xl bg-earth-50 border border-earth-200 shadow-sm">
              <div className="text-2xl font-bold text-earth-900">{questions.length}</div>
              <div className="text-[10px] text-earth-500 font-bold uppercase mt-1">Total</div>
            </div>
            <div className="p-4 rounded-xl bg-forest-50 border border-forest-200 shadow-sm">
              <div className="text-2xl font-bold text-forest-700">{score}</div>
              <div className="text-[10px] text-forest-600 font-bold uppercase mt-1">Correct</div>
            </div>
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 shadow-sm">
              <div className="text-2xl font-bold text-red-600">{questions.length - score}</div>
              <div className="text-[10px] text-red-500 font-bold uppercase mt-1">Incorrect</div>
            </div>
          </div>

          <div className="text-sm font-semibold text-earth-700 bg-earth-50 px-6 py-3 rounded-xl border border-earth-200">
            Performance: {score === questions.length ? '🌟 Outstanding Master!' : score >= 3 ? '👍 Good foundational grasp' : '🔄 Needs more visual practice'}
          </div>

          <div className="flex gap-4 mt-2">
            <button
              onClick={resetQuiz}
              className="button-primary py-2.5 px-6 text-sm flex items-center gap-2 min-h-[40px]"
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