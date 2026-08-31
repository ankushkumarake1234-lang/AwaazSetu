import { useState } from 'react';
import {
  ArrowRightLeft,
  Copy,
  Volume2,
  Bookmark,
  BookmarkCheck,
  X,
  Sparkles,
  Check,
  Languages,
  RotateCcw
} from 'lucide-react';
import { translationService } from '../services/mockServices';
import { CLASSROOM_EXAMPLES } from '../data/mockData';
import { useAppStore } from '../store';
import type { SupportedLanguage } from '../types';

export const Translate = () => {
  const { addToast } = useAppStore();
  const [sourceLang, setSourceLang] = useState<SupportedLanguage>('hi');
  const [targetLang, setTargetLang] = useState<SupportedLanguage>('sat');
  const [sourceText, setSourceText] = useState('');
  const [targetText, setTargetText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handleTranslate = async (textToTranslate?: string) => {
    const text = textToTranslate !== undefined ? textToTranslate : sourceText;
    if (!text.trim()) return;

    setIsTranslating(true);
    setSaved(false);
    try {
      const res = await translationService.translate(text, sourceLang, targetLang);
      setTargetText(res.targetText);
      addToast('Translation completed with prototype verification', 'success');
    } catch (e) {
      console.error(e);
      addToast('Translation failed. Please retry.', 'error');
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSwap = () => {
    const tempLang = sourceLang;
    setSourceLang(targetLang);
    setTargetLang(tempLang);

    const tempText = sourceText;
    setSourceText(targetText.replace(/^\[Prototype.*?\]\s*/, ''));
    setTargetText(tempText);
    addToast('Languages swapped', 'info');
  };

  const handleCopy = () => {
    if (!targetText) return;
    navigator.clipboard.writeText(targetText);
    setCopied(true);
    addToast('Copied Santhali translation to clipboard', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    setSaved(true);
    addToast('Saved translation to offline vocabulary bank', 'success');
  };

  const handleListen = () => {
    if (!targetText) return;
    setIsPlayingAudio(true);
    addToast('Playing Santhali native speaker audio simulation...', 'info');
    setTimeout(() => {
      setIsPlayingAudio(false);
    }, 2500);
  };

  const handleSelectExample = (ex: { hi: string; sat: string }) => {
    setSourceText(ex.hi);
    setTargetText(ex.sat);
    addToast('Loaded classroom example phrase', 'info');
  };

  const clearAll = () => {
    setSourceText('');
    setTargetText('');
    setSaved(false);
  };

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto pb-12">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-earth-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-display font-bold text-earth-900">Text & Phrase Translator</h1>
            <span className="bg-forest-100 text-forest-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
              Bilingual
            </span>
          </div>
          <p className="text-sm text-earth-600 mt-1">
            Translate classroom instructions, stories, and blackboard notices into Santhali.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={clearAll}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-earth-600 hover:text-earth-900 bg-earth-100 hover:bg-earth-200 rounded-xl transition-colors min-h-[40px]"
          >
            <RotateCcw size={14} /> Clear All
          </button>
        </div>
      </header>

      {/* Translator Dual Panels */}
      <div className="glass-card rounded-3xl p-4 sm:p-6 shadow-lg relative border border-earth-200 bg-white">
        <div className="flex flex-col lg:flex-row gap-4 relative">
          {/* Source Language Panel */}
          <div className="flex-1 flex flex-col gap-2">
            <div className="flex justify-between items-center px-1 pb-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-500" />
                <span className="font-bold text-sm text-earth-800">
                  {sourceLang === 'hi' ? 'Hindi (हिन्दी)' : 'Santhali (ᱥᱟᱱᱛᱟᱲᱤ)'}
                </span>
              </div>
              {sourceText && (
                <button
                  onClick={() => setSourceText('')}
                  className="p-1 text-earth-400 hover:text-earth-700 rounded-lg"
                  aria-label="Clear source text"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <textarea
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Type or paste Hindi text here... e.g. बच्चों, आज हम एक से दस तक गिनती सीखेंगे।"
              className="w-full h-52 bg-earth-50/70 border border-earth-200 rounded-2xl p-4 resize-none focus:outline-none focus:ring-2 focus:ring-primary-400 text-base sm:text-lg leading-relaxed text-earth-900"
            />
            <div className="text-right text-[11px] text-earth-400">
              {sourceText.length} characters
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex lg:flex-col justify-center items-center py-2 lg:py-0">
            <button
              onClick={handleSwap}
              className="bg-earth-100 hover:bg-primary-50 border border-earth-200 p-3 rounded-full text-earth-600 hover:text-primary-600 hover:shadow-md transition-all min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              title="Swap Languages"
            >
              <ArrowRightLeft size={18} />
            </button>
          </div>

          {/* Target Language Panel */}
          <div className="flex-1 flex flex-col gap-2">
            <div className="flex justify-between items-center px-1 pb-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-forest-600" />
                <span className="font-bold text-sm text-forest-800">
                  {targetLang === 'sat' ? 'Santhali (ᱥᱟᱱᱛᱟᱲᱤ / Ol Chiki)' : 'Hindi (हिन्दी)'}
                </span>
              </div>
              {targetText && (
                <span className="text-[11px] bg-forest-100 text-forest-800 font-semibold px-2 py-0.5 rounded-md">
                  Ol Chiki / Roman
                </span>
              )}
            </div>

            <div className="w-full h-52 bg-forest-50/50 border border-forest-100 rounded-2xl p-4 overflow-y-auto relative flex flex-col justify-between">
              {isTranslating ? (
                <div className="flex flex-col items-center justify-center h-full text-forest-700 gap-2">
                  <div className="w-6 h-6 rounded-full border-2 border-forest-500 border-t-transparent animate-spin" />
                  <span className="text-xs font-semibold">AI Synthesizing Translation...</span>
                </div>
              ) : targetText ? (
                <div className="text-base sm:text-lg text-forest-900 font-medium leading-relaxed">
                  {targetText}
                </div>
              ) : (
                <div className="text-earth-400 text-sm flex items-center justify-center h-full text-center">
                  Translation will appear here in Santhali with phonetic pronunciation.
                </div>
              )}

              {targetText && !isTranslating && (
                <p className="text-[10px] text-forest-600/80 mt-2 font-medium italic">
                  * Prototype translation — requires native-speaker validation.
                </p>
              )}
            </div>

            <div className="text-right text-[11px] text-earth-400">
              {targetText ? targetText.length : 0} characters
            </div>
          </div>
        </div>

        {/* Action Controls Bar */}
        <div className="mt-4 pt-4 border-t border-earth-100 flex flex-wrap justify-between items-center gap-3">
          <button
            onClick={() => handleTranslate()}
            disabled={!sourceText.trim() || isTranslating}
            className="button-primary flex items-center gap-2 py-3 px-6 text-sm min-h-[44px] disabled:opacity-50"
          >
            <Sparkles size={17} />
            <span>{isTranslating ? 'Translating...' : 'Translate to Santhali'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleListen}
              disabled={!targetText || isTranslating}
              className={`p-3 rounded-xl border transition-all min-h-[44px] min-w-[44px] flex items-center justify-center ${
                isPlayingAudio
                  ? 'bg-primary-500 text-white border-primary-600 animate-pulse'
                  : 'bg-earth-50 border-earth-200 text-earth-700 hover:bg-earth-100 disabled:opacity-40'
              }`}
              title="Listen to Santhali Audio"
            >
              <Volume2 size={19} />
            </button>

            <button
              onClick={handleCopy}
              disabled={!targetText || isTranslating}
              className="p-3 bg-earth-50 border border-earth-200 rounded-xl hover:bg-earth-100 disabled:opacity-40 text-earth-700 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              title="Copy to Clipboard"
            >
              {copied ? <Check size={19} className="text-forest-600" /> : <Copy size={19} />}
            </button>

            <button
              onClick={handleSave}
              disabled={!targetText || isTranslating}
              className={`p-3 rounded-xl border transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center ${
                saved
                  ? 'bg-forest-50 border-forest-300 text-forest-700'
                  : 'bg-earth-50 border-earth-200 text-earth-700 hover:bg-earth-100 disabled:opacity-40'
              }`}
              title="Save to Vocabulary Bank"
            >
              {saved ? <BookmarkCheck size={19} className="text-forest-600" /> : <Bookmark size={19} />}
            </button>
          </div>
        </div>
      </div>

      {/* Classroom Examples Chips */}
      <div className="glass-card rounded-3xl p-6 border border-earth-200 bg-white/80">
        <div className="flex items-center gap-2 mb-4">
          <Languages size={18} className="text-primary-600" />
          <h3 className="text-base font-bold text-earth-900">
            Frequently Used Classroom Instructions
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {CLASSROOM_EXAMPLES.map((ex, i) => (
            <button
              key={i}
              onClick={() => handleSelectExample(ex)}
              className="text-left bg-earth-50 hover:bg-primary-50 border border-earth-200 hover:border-primary-300 p-3.5 rounded-2xl transition-all group cursor-pointer"
            >
              <p className="text-xs font-bold text-earth-800 group-hover:text-primary-700">
                "{ex.hi}"
              </p>
              <p className="text-[11px] text-forest-700 mt-1 font-medium truncate">
                {ex.sat}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};