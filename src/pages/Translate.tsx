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
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-earth-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-display font-bold text-earth-900">Text & Phrase Translator</h1>
            <span className="bg-primary-100 text-primary-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              AI Powered
            </span>
          </div>
          <p className="text-sm text-earth-600 mt-1">
            Translate classroom instructions, stories, and blackboard notices into Santhali.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={clearAll}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-earth-600 hover:text-earth-900 bg-earth-50 hover:bg-earth-100 border border-earth-200 rounded-lg transition-colors min-h-[40px]"
          >
            <RotateCcw size={14} /> Clear All
          </button>
        </div>
      </header>

      {/* Translator Dual Panels */}
      <div className="glass-card p-6 shadow-sm relative">
        <div className="flex flex-col lg:flex-row gap-6 relative">
          {/* Source Language Panel */}
          <div className="flex-1 flex flex-col gap-3">
            <div className="flex justify-between items-center px-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-earth-400" />
                <span className="font-bold text-sm text-earth-800">
                  {sourceLang === 'hi' ? 'Hindi (हिन्दी)' : 'Santhali (ᱥᱟᱱᱛᱟᱲᱤ)'}
                </span>
              </div>
              {sourceText && (
                <button
                  onClick={() => setSourceText('')}
                  className="p-1.5 text-earth-400 hover:text-earth-700 hover:bg-earth-100 rounded-md transition-colors"
                  aria-label="Clear source text"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <textarea
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Type or paste Hindi text here... e.g. बच्चों, आज हम एक से दस तक गिनती सीखेंगे।"
              className="w-full h-48 bg-white border border-earth-200 hover:border-earth-300 rounded-xl p-4 resize-none focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 text-base leading-relaxed text-earth-900 shadow-sm transition-all"
            />
            <div className="text-right text-[10px] font-semibold text-earth-400">
              {sourceText.length} characters
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex lg:flex-col justify-center items-center py-2 lg:py-0">
            <button
              onClick={handleSwap}
              className="bg-white border border-earth-200 hover:border-primary-300 p-2.5 rounded-full text-earth-500 hover:text-primary-600 shadow-sm transition-all flex items-center justify-center cursor-pointer"
              title="Swap Languages"
            >
              <ArrowRightLeft size={16} />
            </button>
          </div>

          {/* Target Language Panel */}
          <div className="flex-1 flex flex-col gap-3">
            <div className="flex justify-between items-center px-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-500" />
                <span className="font-bold text-sm text-primary-800">
                  {targetLang === 'sat' ? 'Santhali (ᱥᱟᱱᱛᱟᱲᱤ / Ol Chiki)' : 'Hindi (हिन्दी)'}
                </span>
              </div>
              {targetText && (
                <span className="text-[10px] bg-primary-50 border border-primary-100 text-primary-700 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  Translated
                </span>
              )}
            </div>

            <div className="w-full h-48 bg-primary-50/50 border border-primary-100 rounded-xl p-4 overflow-y-auto relative flex flex-col justify-between shadow-inner">
              {isTranslating ? (
                <div className="flex flex-col items-center justify-center h-full text-primary-600 gap-3">
                  <div className="w-5 h-5 rounded-full border-2 border-primary-400 border-t-transparent animate-spin" />
                  <span className="text-xs font-semibold uppercase tracking-widest">Synthesizing...</span>
                </div>
              ) : targetText ? (
                <div className="text-base text-primary-950 font-medium leading-relaxed">
                  {targetText}
                </div>
              ) : (
                <div className="text-earth-400 text-sm flex items-center justify-center h-full text-center">
                  Translation will appear here with phonetic pronunciation.
                </div>
              )}

              {targetText && !isTranslating && (
                <p className="text-[10px] text-primary-600/70 mt-2 font-medium">
                  * Prototype translation — requires native-speaker validation.
                </p>
              )}
            </div>

            <div className="text-right text-[10px] font-semibold text-earth-400">
              {targetText ? targetText.length : 0} characters
            </div>
          </div>
        </div>

        {/* Action Controls Bar */}
        <div className="mt-6 pt-6 border-t border-earth-100 flex flex-wrap justify-between items-center gap-4">
          <button
            onClick={() => handleTranslate()}
            disabled={!sourceText.trim() || isTranslating}
            className="button-primary flex items-center gap-2 disabled:opacity-50"
          >
            <Sparkles size={16} />
            <span>{isTranslating ? 'Translating...' : 'Translate to Santhali'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleListen}
              disabled={!targetText || isTranslating}
              className={`p-2.5 rounded-lg border transition-all flex items-center justify-center ${
                isPlayingAudio
                  ? 'bg-primary-100 text-primary-700 border-primary-200 animate-pulse'
                  : 'bg-white border-earth-200 text-earth-600 hover:bg-earth-50 disabled:opacity-40'
              }`}
              title="Listen to Santhali Audio"
            >
              <Volume2 size={16} />
            </button>

            <button
              onClick={handleCopy}
              disabled={!targetText || isTranslating}
              className="p-2.5 bg-white border border-earth-200 rounded-lg hover:bg-earth-50 disabled:opacity-40 text-earth-600 transition-colors flex items-center justify-center"
              title="Copy to Clipboard"
            >
              {copied ? <Check size={16} className="text-primary-600" /> : <Copy size={16} />}
            </button>

            <button
              onClick={handleSave}
              disabled={!targetText || isTranslating}
              className={`p-2.5 rounded-lg border transition-colors flex items-center justify-center ${
                saved
                  ? 'bg-forest-50 border-forest-200 text-forest-700'
                  : 'bg-white border-earth-200 text-earth-600 hover:bg-earth-50 disabled:opacity-40'
              }`}
              title="Save to Vocabulary Bank"
            >
              {saved ? <BookmarkCheck size={16} className="text-forest-600" /> : <Bookmark size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Classroom Examples Chips */}
      <div className="glass-card p-6 border border-earth-200">
        <div className="flex items-center gap-2 mb-5 border-b border-earth-100 pb-3">
          <Languages size={16} className="text-primary-600" />
          <h3 className="text-sm font-bold text-earth-900 uppercase tracking-wide">
            Frequent Classroom Instructions
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {CLASSROOM_EXAMPLES.map((ex, i) => (
            <button
              key={i}
              onClick={() => handleSelectExample(ex)}
              className="text-left bg-earth-50/50 hover:bg-white border border-earth-100 hover:border-primary-300 p-3.5 rounded-xl transition-all shadow-sm hover:shadow group cursor-pointer"
            >
              <p className="text-xs font-semibold text-earth-800 group-hover:text-primary-700">
                "{ex.hi}"
              </p>
              <p className="text-[10px] text-earth-500 mt-1.5 font-medium truncate">
                {ex.sat}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};