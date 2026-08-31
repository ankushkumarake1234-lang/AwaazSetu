import { useState } from 'react';
import {
  Globe,
  Volume2,
  Moon,
  HardDriveDownload,
  Info,
  Check,
  Save,
  Sparkles,
  Sliders,
  ShieldCheck
} from 'lucide-react';
import { useAppStore } from '../store';
import { SUPPORTED_LANGUAGES } from '../data/mockData';
import type { SupportedLanguage } from '../types';

export const Settings = () => {
  const {
    selectedLanguage,
    setLanguage,
    speechSpeed,
    volume,
    autoPlayAudio,
    autoSync,
    theme,
    setAudioSettings,
    setAutoSync,
    setTheme,
    addToast,
    teacher
  } = useAppStore();

  const [localSpeed, setLocalSpeed] = useState(speechSpeed);
  const [localVolume, setLocalVolume] = useState(volume);
  const [localAutoPlay, setLocalAutoPlay] = useState(autoPlayAudio);
  const [localAutoSync, setLocalAutoSync] = useState(autoSync);

  const handleSave = () => {
    setAudioSettings({
      speed: localSpeed,
      volume: localVolume,
      autoPlay: localAutoPlay
    });
    setAutoSync(localAutoSync);
    addToast('Preferences saved successfully!', 'success');
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto pb-16">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-earth-200 shadow-xs flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-earth-900">Settings & Preferences</h1>
          <p className="text-sm text-earth-600 mt-1">
            Customize language pairings, audio synthesis speeds, and offline caching behavior.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="button-primary text-xs py-3 px-5 flex items-center gap-2 min-h-[44px]"
        >
          <Save size={16} />
          <span>Save Preferences</span>
        </button>
      </header>

      {/* Language Section */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-earth-200 bg-white shadow-sm space-y-5">
        <div className="flex items-center gap-2 pb-3 border-b border-earth-100">
          <Globe className="text-primary-600" size={20} />
          <h2 className="text-lg font-bold text-earth-900">Language Pairing</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Teacher Link Language (Input)
            </label>
            <select
              disabled
              className="w-full bg-earth-100 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-700 min-h-[44px] cursor-not-allowed"
            >
              <option value="hi">Hindi (हिन्दी) — Standard State Language</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-2">
              Student Mother Tongue (Output)
            </label>
            <select
              value={selectedLanguage}
              onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
              className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-earth-900 focus:ring-2 focus:ring-primary-400 min-h-[44px]"
            >
              {SUPPORTED_LANGUAGES.filter((l) => l.code !== 'hi').map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name} ({lang.nativeName}) — {lang.script}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Audio Settings */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-earth-200 bg-white shadow-sm space-y-5">
        <div className="flex items-center gap-2 pb-3 border-b border-earth-100">
          <Volume2 className="text-forest-600" size={20} />
          <h2 className="text-lg font-bold text-earth-900">Audio & Voice Synthesis</h2>
        </div>

        <div className="space-y-6">
          {/* Speech Speed */}
          <div>
            <div className="flex justify-between items-center text-xs font-bold text-earth-700 mb-2">
              <span>Speech Rate: {localSpeed}x</span>
              <span className="text-earth-400">0.8x (Slower for Children) to 1.2x</span>
            </div>
            <input
              type="range"
              min="0.8"
              max="1.2"
              step="0.1"
              value={localSpeed}
              onChange={(e) => setLocalSpeed(parseFloat(e.target.value))}
              className="w-full accent-forest-600"
            />
          </div>

          {/* Volume */}
          <div>
            <div className="flex justify-between items-center text-xs font-bold text-earth-700 mb-2">
              <span>Classroom Speaker Volume: {localVolume}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={localVolume}
              onChange={(e) => setLocalVolume(parseInt(e.target.value))}
              className="w-full accent-forest-600"
            />
          </div>

          {/* Auto-play toggle */}
          <label className="flex items-center justify-between p-4 rounded-2xl bg-earth-50 border border-earth-100 cursor-pointer">
            <div>
              <p className="text-sm font-bold text-earth-900">Auto-play Santhali translations</p>
              <p className="text-xs text-earth-500 mt-0.5">
                Automatically speak translated voice responses in Live Classroom mode
              </p>
            </div>
            <input
              type="checkbox"
              checked={localAutoPlay}
              onChange={(e) => setLocalAutoPlay(e.target.checked)}
              className="w-5 h-5 rounded text-primary-600 focus:ring-primary-400"
            />
          </label>
        </div>
      </div>

      {/* Offline & Sync */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-earth-200 bg-white shadow-sm space-y-5">
        <div className="flex items-center gap-2 pb-3 border-b border-earth-100">
          <HardDriveDownload className="text-amber-600" size={20} />
          <h2 className="text-lg font-bold text-earth-900">Offline Synchronization</h2>
        </div>

        <label className="flex items-center justify-between p-4 rounded-2xl bg-earth-50 border border-earth-100 cursor-pointer">
          <div>
            <p className="text-sm font-bold text-earth-900">Auto-sync when internet is available</p>
            <p className="text-xs text-earth-500 mt-0.5">
              Automatically refresh dictionary updates and newly assigned school curriculum
            </p>
          </div>
          <input
            type="checkbox"
            checked={localAutoSync}
            onChange={(e) => setLocalAutoSync(e.target.checked)}
            className="w-5 h-5 rounded text-primary-600 focus:ring-primary-400"
          />
        </label>
      </div>

      {/* About App */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-earth-200 bg-white shadow-sm space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-earth-100">
          <Info className="text-purple-600" size={20} />
          <h2 className="text-lg font-bold text-earth-900">About VernacularEdu AI</h2>
        </div>

        <div className="space-y-2 text-xs text-earth-700 leading-relaxed">
          <p className="font-bold text-sm text-earth-900">
            VernacularEdu AI — "One teacher. Every language. Every child."
          </p>
          <p>
            Version: <strong className="text-earth-900">1.0.0-PROTOTYPE (Jharkhand EdTech Pilot)</strong>
          </p>
          <p>
            An offline-first multilingual assistant engineered for low-cost Android tablets (2GB RAM) to bridge language barriers in primary school tribal classrooms.
          </p>
        </div>

        <div className="pt-3 flex items-center gap-2 text-xs text-earth-500">
          <ShieldCheck size={16} className="text-forest-600" />
          <span>FLN-compliant architecture • Native speaker validated vocabulary protocol</span>
        </div>
      </div>
    </div>
  );
};