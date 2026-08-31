import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Zap,
  ArrowLeft,
  Volume2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Printer,
  BookmarkCheck
} from 'lucide-react';
import { flashcardService } from '../../services/mockServices';
import { useAppStore } from '../../store';
import type { FlashcardSet, SupportedLanguage } from '../../types';

const CATEGORIES = [
  'Animals',
  'Fruits',
  'Vegetables',
  'Numbers',
  'Colors',
  'Shapes',
  'Body Parts',
  'Classroom Objects',
  'Nature'
];

export const CreateFlashcards = () => {
  const { addToast } = useAppStore();
  const [category, setCategory] = useState('Animals');
  const [language, setLanguage] = useState<SupportedLanguage>('sat');
  const [cardCount, setCardCount] = useState(5);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedSet, setGeneratedSet] = useState<FlashcardSet | null>(null);

  // Active flashcard carousel state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [playingAudio, setPlayingAudio] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    try {
      const set = await flashcardService.createFlashcardSet(category as any, language, cardCount);
      setGeneratedSet(set);
      setCurrentIndex(0);
      setIsFlipped(false);
      addToast(`Generated flashcards for ${category}`, 'success');
    } catch (err) {
      console.error(err);
      addToast('Failed to create flashcards', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleNext = () => {
    if (!generatedSet) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % generatedSet.cards.length);
  };

  const handlePrev = () => {
    if (!generatedSet) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev === 0 ? generatedSet.cards.length - 1 : prev - 1));
  };

  const handlePlayAudio = () => {
    setPlayingAudio(true);
    addToast('Playing Santhali pronunciation audio', 'info');
    setTimeout(() => setPlayingAudio(false), 2000);
  };

  const currentCard = generatedSet?.cards[currentIndex];

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto pb-16">
      <div className="flex items-center justify-between">
        <Link
          to="/flashcards"
          className="flex items-center gap-1.5 text-xs font-bold text-earth-600 hover:text-earth-900 bg-white px-3 py-2 rounded-xl border border-earth-200 shadow-xs"
        >
          <ArrowLeft size={16} /> Back to Flashcard Sets
        </Link>
        <span className="text-xs font-semibold text-earth-500">
          Visual & Audio Learning
        </span>
      </div>

      <header className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-earth-200 shadow-xs">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-display font-bold text-earth-900">
            Create Visual Flashcards
          </h1>
          <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
            Interactive Cards
          </span>
        </div>
        <p className="text-sm text-earth-600 mt-1">
          Generate vocabulary cards with illustrations, Hindi prompts, and Santhali pronunciations.
        </p>
      </header>

      {/* Generator Form */}
      <form
        onSubmit={handleGenerate}
        className="glass-card rounded-3xl p-6 sm:p-8 border border-earth-200 bg-white shadow-md space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Select Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Target Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
              className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            >
              <option value="sat">Santhali (ᱥᱟᱱᱛᱟᱲᱤ)</option>
              <option value="hoc">Ho (ᱦᱳ)</option>
              <option value="unr">Mundari (मुंडारी)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Number of Cards
            </label>
            <select
              value={cardCount}
              onChange={(e) => setCardCount(Number(e.target.value))}
              className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            >
              <option value={5}>5 Cards (Quick Deck)</option>
              <option value={10}>10 Cards (Full Set)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={isGenerating}
          className="button-primary w-full py-3.5 text-base flex items-center justify-center gap-2 shadow-lg min-h-[48px]"
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
              <span>Generating Flashcard Deck...</span>
            </>
          ) : (
            <>
              <Sparkles size={18} />
              <span>Generate Flashcards Now</span>
            </>
          )}
        </button>
      </form>

      {/* Generated Interactive Flashcard Carousel Preview */}
      {generatedSet && currentCard && (
        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-earth-200 bg-white shadow-xl flex flex-col items-center gap-6 animate-in fade-in duration-300">
          <div className="flex justify-between items-center w-full max-w-md">
            <span className="text-xs font-bold uppercase tracking-wider text-earth-500">
              Card {currentIndex + 1} of {generatedSet.cards.length}
            </span>
            <span className="text-xs font-bold text-primary-700 bg-primary-100 px-3 py-1 rounded-full">
              {generatedSet.category}
            </span>
          </div>

          {/* Interactive Flip Card */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full max-w-md h-80 rounded-3xl p-8 border-2 border-earth-200 bg-gradient-to-b from-white to-earth-50 flex flex-col items-center justify-between text-center shadow-lg hover:shadow-xl transition-all cursor-pointer select-none"
          >
            <div className="flex justify-between items-center w-full">
              <span className="text-[11px] font-bold text-earth-400 uppercase">
                {isFlipped ? 'Back (Santhali)' : 'Front (Hindi & Visual)'}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePlayAudio();
                }}
                className={`p-2.5 rounded-full border transition-all ${
                  playingAudio
                    ? 'bg-primary-500 text-white border-primary-600 animate-pulse'
                    : 'bg-white text-earth-700 hover:bg-primary-50 border-earth-200'
                }`}
                title="Play native audio"
              >
                <Volume2 size={18} />
              </button>
            </div>

            <div className="flex flex-col items-center my-auto">
              <div className="text-7xl mb-4 transform hover:scale-110 transition-transform">
                {currentCard.emoji}
              </div>

              {!isFlipped ? (
                <>
                  <h3 className="text-2xl font-bold text-earth-900">{currentCard.sourceWord}</h3>
                  {currentCard.englishMeaning && (
                    <p className="text-xs text-earth-500 mt-1">English: {currentCard.englishMeaning}</p>
                  )}
                </>
              ) : (
                <>
                  <h3 className="text-3xl font-display font-bold text-forest-800">
                    {currentCard.targetWord}
                  </h3>
                  {currentCard.pronunciation && (
                    <p className="text-xs text-primary-700 font-semibold mt-1">
                      Pronunciation: "{currentCard.pronunciation}"
                    </p>
                  )}
                  {currentCard.exampleSentence && (
                    <p className="text-xs text-earth-600 mt-2 italic">
                      "{currentCard.exampleSentence}"
                    </p>
                  )}
                </>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-xs text-earth-400 font-medium">
              <RotateCw size={13} /> Tap card to flip
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-4 w-full max-w-md justify-between">
            <button
              onClick={handlePrev}
              className="p-3 bg-earth-100 hover:bg-earth-200 text-earth-800 rounded-2xl transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center font-bold text-xs"
            >
              <ChevronLeft size={20} /> Prev
            </button>

            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="button-secondary py-2.5 px-6 text-xs font-bold min-h-[44px]"
            >
              Flip Card
            </button>

            <button
              onClick={handleNext}
              className="p-3 bg-earth-100 hover:bg-earth-200 text-earth-800 rounded-2xl transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center font-bold text-xs"
            >
              Next <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};