import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Zap,
  Plus,
  Search,
  Volume2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  X,
  Printer,
  Trash2
} from 'lucide-react';
import { flashcardService } from '../../services/mockServices';
import { useAppStore } from '../../store';
import { EmptyState } from '../../components/ui/EmptyState';
import type { FlashcardSet } from '../../types';

export const FlashcardLibrary = () => {
  const { addToast } = useAppStore();
  const [sets, setSets] = useState<FlashcardSet[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Practice Modal State
  const [activePracticeSet, setActivePracticeSet] = useState<FlashcardSet | null>(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);

  useEffect(() => {
    fetchFlashcards();
  }, []);

  const fetchFlashcards = async () => {
    setLoading(true);
    try {
      const data = await flashcardService.getFlashcardSets();
      setSets(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenPractice = (set: FlashcardSet) => {
    setActivePracticeSet(set);
    setActiveCardIndex(0);
    setIsFlipped(false);
  };

  const handlePlayAudio = () => {
    setAudioPlaying(true);
    addToast('Playing Santhali audio pronunciation', 'info');
    setTimeout(() => setAudioPlaying(false), 2000);
  };

  const filteredSets = sets.filter((s) => {
    const matchSearch =
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = selectedCategory === 'All' || s.category === selectedCategory;
    return matchSearch && matchCat;
  });

  const activeCard = activePracticeSet?.cards[activeCardIndex];

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto pb-16">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-earth-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-display font-bold text-earth-900">Visual Flashcards</h1>
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {sets.length} Decks
            </span>
          </div>
          <p className="text-sm text-earth-600 mt-1">
            Multilingual vocabulary cards with audio pronunciation for primary children.
          </p>
        </div>

        <Link
          to="/flashcards/create"
          className="button-primary flex items-center gap-2 py-3 px-5 text-sm min-h-[44px]"
        >
          <Plus size={18} />
          <span>Create New Flashcards</span>
        </Link>
      </header>

      {/* Filter and Search Bar */}
      <div className="glass-card rounded-2xl p-4 border border-earth-200 bg-white flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-earth-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search flashcards by category..."
            className="w-full pl-10 pr-4 py-2.5 bg-earth-50 border border-earth-200 rounded-xl text-sm text-earth-900 focus:outline-none focus:ring-2 focus:ring-primary-400 min-h-[40px]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-earth-50 border border-earth-200 text-earth-800 text-xs font-bold px-3 py-2.5 rounded-xl min-h-[40px] cursor-pointer"
          >
            <option value="All">All Categories</option>
            <option value="Fruits">Fruits</option>
            <option value="Animals">Animals</option>
            <option value="Numbers">Numbers</option>
          </select>
        </div>
      </div>

      {/* Flashcard Sets Grid */}
      {filteredSets.length === 0 ? (
        <EmptyState
          icon={<Zap size={36} />}
          title="No Flashcard Sets Found"
          description="Create your first bilingual flashcard deck with animated audio cards."
          actionText="Create Flashcard Deck"
          actionHref="/flashcards/create"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSets.map((s) => (
            <div
              key={s.id}
              onClick={() => handleOpenPractice(s)}
              className="glass-card rounded-3xl p-6 border border-earth-200 bg-white flex flex-col justify-between hover:border-amber-400 transition-all cursor-pointer group shadow-xs hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 bg-amber-100 text-amber-800 text-xs font-bold rounded-lg">
                    {s.category}
                  </span>
                  <span className="text-xs text-earth-500 font-semibold">
                    {s.cards.length} Cards
                  </span>
                </div>

                <h3 className="text-lg font-bold text-earth-900 group-hover:text-amber-700 transition-colors mb-2 leading-snug">
                  {s.title}
                </h3>

                {/* Preview emojis on card */}
                <div className="flex gap-2 text-2xl py-3 my-2 bg-earth-50/70 rounded-2xl justify-center">
                  {s.cards.slice(0, 4).map((c) => (
                    <span key={c.id} className="hover:scale-125 transition-transform">
                      {c.emoji}
                    </span>
                  ))}
                  {s.cards.length > 4 && <span className="text-xs font-bold text-earth-400 self-center">+{s.cards.length - 4}</span>}
                </div>
              </div>

              <div className="pt-4 border-t border-earth-100 flex items-center justify-between gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenPractice(s);
                  }}
                  className="px-4 py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-xl text-xs font-bold transition-colors min-h-[36px]"
                >
                  Practice Deck →
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      window.print();
                    }}
                    className="p-2 text-earth-500 hover:text-earth-900 hover:bg-earth-100 rounded-xl transition-colors min-h-[36px]"
                    title="Print Cards"
                  >
                    <Printer size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Practice Interactive Modal */}
      {activePracticeSet && activeCard && (
        <div className="fixed inset-0 bg-earth-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-earth-200 animate-in zoom-in-95 duration-200 flex flex-col items-center gap-6">
            <div className="flex justify-between items-center w-full">
              <div>
                <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                  {activePracticeSet.title}
                </span>
                <p className="text-xs text-earth-500 mt-1">
                  Card {activeCardIndex + 1} of {activePracticeSet.cards.length}
                </p>
              </div>
              <button
                onClick={() => setActivePracticeSet(null)}
                className="p-2 text-earth-400 hover:text-earth-700 rounded-xl hover:bg-earth-100"
              >
                <X size={20} />
              </button>
            </div>

            {/* Flip Card */}
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className="w-full h-80 rounded-3xl p-6 border-2 border-earth-200 bg-gradient-to-b from-white to-earth-50 flex flex-col items-center justify-between text-center shadow-lg hover:shadow-xl transition-all cursor-pointer select-none"
            >
              <div className="flex justify-between items-center w-full">
                <span className="text-[11px] font-bold text-earth-400 uppercase">
                  {isFlipped ? 'Back (Santhali)' : 'Front (Hindi)'}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlayAudio();
                  }}
                  className={`p-2.5 rounded-full border transition-all ${
                    audioPlaying
                      ? 'bg-primary-500 text-white border-primary-600 animate-pulse'
                      : 'bg-white text-earth-700 hover:bg-primary-50 border-earth-200'
                  }`}
                  title="Play audio"
                >
                  <Volume2 size={18} />
                </button>
              </div>

              <div className="flex flex-col items-center my-auto">
                <div className="text-7xl mb-4">{activeCard.emoji}</div>
                {!isFlipped ? (
                  <h3 className="text-2xl font-bold text-earth-900">{activeCard.sourceWord}</h3>
                ) : (
                  <>
                    <h3 className="text-3xl font-display font-bold text-forest-800">
                      {activeCard.targetWord}
                    </h3>
                    {activeCard.pronunciation && (
                      <p className="text-xs text-primary-700 font-semibold mt-1">
                        Pronunciation: "{activeCard.pronunciation}"
                      </p>
                    )}
                    {activeCard.exampleSentence && (
                      <p className="text-xs text-earth-600 mt-2 italic">
                        "{activeCard.exampleSentence}"
                      </p>
                    )}
                  </>
                )}
              </div>

              <span className="text-xs text-earth-400 font-medium flex items-center gap-1">
                <RotateCw size={12} /> Tap card to flip
              </span>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-4 w-full justify-between">
              <button
                onClick={() => {
                  setIsFlipped(false);
                  setActiveCardIndex((prev) => (prev === 0 ? activePracticeSet.cards.length - 1 : prev - 1));
                }}
                className="p-3 bg-earth-100 hover:bg-earth-200 text-earth-800 rounded-2xl transition-colors min-h-[44px] font-bold text-xs flex items-center gap-1"
              >
                <ChevronLeft size={18} /> Prev
              </button>

              <button
                onClick={() => setIsFlipped(!isFlipped)}
                className="button-secondary py-2.5 px-6 text-xs font-bold min-h-[44px]"
              >
                Flip
              </button>

              <button
                onClick={() => {
                  setIsFlipped(false);
                  setActiveCardIndex((prev) => (prev + 1) % activePracticeSet.cards.length);
                }}
                className="p-3 bg-earth-100 hover:bg-earth-200 text-earth-800 rounded-2xl transition-colors min-h-[44px] font-bold text-xs flex items-center gap-1"
              >
                Next <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};