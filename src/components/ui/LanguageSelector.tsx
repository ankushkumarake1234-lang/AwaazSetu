import { useAppStore } from '../../store';
import { SUPPORTED_LANGUAGES } from '../../data/mockData';
import { Globe } from 'lucide-react';
import type { SupportedLanguage } from '../../types';

export const LanguageSelector = () => {
  const { selectedLanguage, setLanguage, addToast } = useAppStore();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const code = e.target.value as SupportedLanguage;
    setLanguage(code);
    const lang = SUPPORTED_LANGUAGES.find(l => l.code === code);
    addToast(`Teaching language changed to ${lang?.name} (${lang?.nativeName})`, 'info');
  };

  return (
    <div className="flex items-center gap-2 bg-white/90 border border-earth-200 px-3 py-1.5 rounded-xl shadow-sm text-sm">
      <Globe size={16} className="text-primary-600 shrink-0" />
      <span className="text-earth-600 font-medium hidden sm:inline">Teaching:</span>
      <span className="font-bold text-earth-800">Hindi →</span>
      <select
        value={selectedLanguage}
        onChange={handleChange}
        className="bg-earth-100 hover:bg-earth-200 text-earth-900 font-semibold px-2.5 py-1 rounded-lg border-none outline-none cursor-pointer text-sm transition-colors"
      >
        {SUPPORTED_LANGUAGES.filter(l => l.code !== 'hi').map(lang => (
          <option key={lang.code} value={lang.code}>
            {lang.name} ({lang.nativeName})
          </option>
        ))}
      </select>
    </div>
  );
};
