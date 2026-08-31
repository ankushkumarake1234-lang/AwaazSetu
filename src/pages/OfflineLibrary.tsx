import { useState, useEffect } from 'react';
import {
  HardDriveDownload,
  CheckCircle2,
  RefreshCw,
  Trash2,
  BookOpen,
  Layers,
  Zap,
  Volume2,
  Database,
  Wifi,
  WifiOff,
  AlertTriangle
} from 'lucide-react';
import { offlineService } from '../services/mockServices';
import { useAppStore } from '../store';
import type { OfflineResource } from '../types';

export const OfflineLibrary = () => {
  const { isOnline, addToast } = useAppStore();
  const [resources, setResources] = useState<OfflineResource[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(100);
  const [lastSyncTime, setLastSyncTime] = useState('Today at 9:45 AM');

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = async () => {
    try {
      const data = await offlineService.getOfflineResources();
      setResources(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSyncNow = async () => {
    setIsSyncing(true);
    setSyncProgress(15);
    addToast('Starting offline pack synchronization...', 'info');

    const interval = setInterval(() => {
      setSyncProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          return 95;
        }
        return prev + 25;
      });
    }, 400);

    try {
      await offlineService.syncAll();
      setSyncProgress(100);
      setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      addToast('Offline resources synced successfully! Ready for village teaching.', 'success');
    } catch (err) {
      console.error(err);
    } finally {
      setIsSyncing(false);
    }
  };

  const handleClearCache = () => {
    setResources([]);
    addToast('Offline cache cleared to save disk space', 'info');
  };

  const totalSizeKb = resources.reduce((acc, curr) => acc + curr.sizeKb, 0);

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto pb-16">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-earth-200 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-display font-bold text-earth-900">
              Offline Learning Library
            </h1>
            <span className="bg-forest-100 text-forest-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              PWA Ready
            </span>
          </div>
          <p className="text-sm text-earth-600 mt-1">
            Store and access all lessons, worksheets, audio pronunciations, and dictionaries without active Wi-Fi.
          </p>
        </div>

        <button
          onClick={handleSyncNow}
          disabled={isSyncing}
          className="button-primary text-xs py-3 px-5 flex items-center gap-2 min-h-[44px]"
        >
          <RefreshCw size={16} className={isSyncing ? 'animate-spin' : ''} />
          <span>{isSyncing ? 'Syncing Packs...' : 'Sync Offline Packs'}</span>
        </button>
      </header>

      {/* Main Status Hero Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border-2 border-forest-200 bg-gradient-to-r from-forest-50/80 to-white shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-forest-600 text-white flex items-center justify-center shadow-md">
              <CheckCircle2 size={26} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-forest-900">
                  {resources.length > 0 ? 'Offline Ready 🟢' : 'Sync Required 🟠'}
                </h2>
                <span className="text-xs bg-forest-200/60 text-forest-900 font-bold px-2.5 py-0.5 rounded-md">
                  Android 2GB Optimized
                </span>
              </div>
              <p className="text-xs text-forest-700 font-medium mt-0.5">
                Last synchronized: {lastSyncTime} • Storage used: {(totalSizeKb / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="p-3 bg-white rounded-2xl border border-forest-200 text-xs font-bold text-forest-800 flex items-center gap-2">
              {isOnline ? <Wifi size={16} className="text-forest-600" /> : <WifiOff size={16} className="text-amber-600" />}
              <span>{isOnline ? 'Online Sync Available' : 'Running from Device Cache'}</span>
            </div>
          </div>
        </div>

        {/* Sync Progress Bar */}
        {isSyncing && (
          <div className="space-y-1.5 pt-2">
            <div className="flex justify-between text-xs font-bold text-forest-800">
              <span>Downloading Audio Packs & Santhali Vocabulary Dictionaries...</span>
              <span>{syncProgress}%</span>
            </div>
            <div className="w-full h-3 bg-forest-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-forest-600 rounded-full transition-all duration-300"
                style={{ width: `${syncProgress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Storage Breakdown Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-4 bg-white border border-earth-200 flex flex-col gap-1">
          <div className="flex items-center justify-between text-earth-500">
            <span className="text-xs font-bold uppercase tracking-wider">Lessons</span>
            <BookOpen size={16} className="text-primary-600" />
          </div>
          <span className="text-xl font-bold text-earth-900">2 Plans</span>
          <span className="text-[10px] text-earth-400 font-medium">270 KB</span>
        </div>

        <div className="glass-card rounded-2xl p-4 bg-white border border-earth-200 flex flex-col gap-1">
          <div className="flex items-center justify-between text-earth-500">
            <span className="text-xs font-bold uppercase tracking-wider">Worksheets</span>
            <Layers size={16} className="text-forest-600" />
          </div>
          <span className="text-xl font-bold text-earth-900">3 Sheets</span>
          <span className="text-[10px] text-earth-400 font-medium">340 KB</span>
        </div>

        <div className="glass-card rounded-2xl p-4 bg-white border border-earth-200 flex flex-col gap-1">
          <div className="flex items-center justify-between text-earth-500">
            <span className="text-xs font-bold uppercase tracking-wider">Audio Flashcards</span>
            <Zap size={16} className="text-amber-600" />
          </div>
          <span className="text-xl font-bold text-earth-900">15 Cards</span>
          <span className="text-[10px] text-earth-400 font-medium">890 KB</span>
        </div>

        <div className="glass-card rounded-2xl p-4 bg-white border border-earth-200 flex flex-col gap-1">
          <div className="flex items-center justify-between text-earth-500">
            <span className="text-xs font-bold uppercase tracking-wider">Dictionaries</span>
            <Database size={16} className="text-purple-600" />
          </div>
          <span className="text-xl font-bold text-earth-900">520 Words</span>
          <span className="text-[10px] text-earth-400 font-medium">1.25 MB</span>
        </div>
      </div>

      {/* Cached Offline Resource List */}
      <div className="glass-card rounded-3xl p-6 border border-earth-200 bg-white space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-earth-100">
          <h3 className="text-lg font-bold text-earth-900">Cached Items on Device</h3>
          {resources.length > 0 && (
            <button
              onClick={handleClearCache}
              className="text-xs font-bold text-red-600 hover:text-red-800 flex items-center gap-1 p-2 rounded-lg hover:bg-red-50 transition-colors"
            >
              <Trash2 size={14} /> Clear Cache
            </button>
          )}
        </div>

        <div className="divide-y divide-earth-100">
          {resources.map((res) => (
            <div key={res.id} className="py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-earth-50 flex items-center justify-center text-earth-700">
                  {res.type === 'lesson' && <BookOpen size={18} className="text-primary-600" />}
                  {res.type === 'worksheet' && <Layers size={18} className="text-forest-600" />}
                  {res.type === 'flashcardSet' && <Zap size={18} className="text-amber-600" />}
                  {res.type === 'dictionary' && <Database size={18} className="text-purple-600" />}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-earth-900">{res.title}</h4>
                  <p className="text-[11px] text-earth-500">
                    Downloaded: {new Date(res.downloadedAt).toLocaleDateString('en-IN')} • Size: {res.sizeKb} KB
                  </p>
                </div>
              </div>

              <span className="text-xs font-bold text-forest-700 bg-forest-50 px-2.5 py-1 rounded-lg border border-forest-200">
                Ready Offline ✓
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};