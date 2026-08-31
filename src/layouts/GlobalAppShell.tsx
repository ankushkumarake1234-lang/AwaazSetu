import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  Home,
  Mic,
  Languages,
  BookOpen,
  Layers,
  Zap,
  GraduationCap,
  CheckCircle2,
  HardDriveDownload,
  Settings as SettingsIcon,
  Wifi,
  WifiOff,
  Sparkles,
  Menu,
  X
} from 'lucide-react';
import { useAppStore } from '../store';
import { ToastContainer } from '../components/ui/ToastContainer';
import { LanguageSelector } from '../components/ui/LanguageSelector';

export const GlobalAppShell = () => {
  const { isOnline, toggleOnlineStatus, teacher, addToast } = useAppStore();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: Home },
    { name: 'Live Classroom', path: '/live-classroom', icon: Mic, highlight: true },
    { name: 'Translate', path: '/translate', icon: Languages },
    { name: 'Lessons', path: '/lessons', icon: BookOpen },
    { name: 'Worksheets', path: '/worksheets', icon: Layers },
    { name: 'Flashcards', path: '/flashcards', icon: Zap },
    { name: 'Curriculum', path: '/curriculum', icon: GraduationCap },
    { name: 'Assessments', path: '/assessments', icon: CheckCircle2 },
    { name: 'Offline Library', path: '/offline', icon: HardDriveDownload },
    { name: 'Settings', path: '/settings', icon: SettingsIcon },
  ];

  const handleToggleOnline = () => {
    toggleOnlineStatus();
    addToast(
      !isOnline
        ? 'Switched to Online Mode. Sync active.'
        : 'Switched to Offline Mode. Using local cached resources.',
      !isOnline ? 'success' : 'warning'
    );
  };

  return (
    <div className="flex h-screen w-full bg-slate-50/50 text-earth-900 overflow-hidden font-sans">
      <ToastContainer />

      {/* Desktop & Tablet Sidebar */}
      <aside className="hidden lg:flex w-72 glass-panel border-r border-emerald-100/70 flex-col shrink-0 z-30 shadow-sm">
        {/* Header Branding */}
        <div className="p-6 border-b border-slate-100/90 flex flex-col gap-1">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary-600 via-primary-500 to-forest-600 flex items-center justify-center text-white shadow-md shadow-primary-500/25 group-hover:scale-105 transition-transform">
              <GraduationCap size={22} />
            </div>
            <div>
              <h1 className="text-xl font-display font-black tracking-tight bg-gradient-to-r from-primary-700 via-forest-700 to-primary-600 bg-clip-text text-transparent leading-none">
                VernacularEdu AI
              </h1>
              <p className="text-[11px] font-semibold text-earth-500 tracking-wide mt-1">
                One teacher. Every language.
              </p>
            </div>
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-4 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              location.pathname === item.path ||
              (item.path !== '/dashboard' && location.pathname.startsWith(item.path));

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 min-h-[44px] ${
                  isActive
                    ? 'bg-gradient-to-r from-primary-600 to-forest-600 text-white shadow-lg shadow-primary-500/25 translate-x-1'
                    : item.highlight
                    ? 'bg-primary-50/80 text-primary-800 hover:bg-primary-100/80 border border-primary-200/60'
                    : 'text-earth-600 hover:bg-emerald-50/60 hover:text-earth-900'
                }`}
              >
                <Icon size={19} className={isActive ? 'text-white' : item.highlight ? 'text-primary-600' : 'text-earth-400'} />
                <span className="flex-1">{item.name}</span>
                {item.highlight && !isActive && (
                  <span className="px-2 py-0.5 bg-primary-100 text-primary-800 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    Core
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Sidebar: Online/Offline Toggle & Teacher Profile */}
        <div className="p-4 border-t border-slate-100 bg-white/60 flex flex-col gap-3">
          <button
            onClick={handleToggleOnline}
            className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer min-h-[44px] ${
              isOnline
                ? 'bg-forest-50/90 border-forest-200/80 text-forest-800 hover:bg-forest-100'
                : 'bg-amber-50/90 border-amber-200/80 text-amber-900 hover:bg-amber-100'
            }`}
          >
            <div className="flex items-center gap-2">
              {isOnline ? <Wifi size={16} className="text-forest-600 animate-pulse" /> : <WifiOff size={16} className="text-amber-600" />}
              <span>{isOnline ? 'Online Mode' : 'Offline Mode'}</span>
            </div>
            <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md shadow-xs ${
              isOnline ? 'bg-forest-600 text-white' : 'bg-amber-600 text-white'
            }`}>
              {isOnline ? 'Synced' : 'Local'}
            </span>
          </button>

          {/* Teacher Profile */}
          <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/80 border border-slate-200/60 shadow-xs">
            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-xl shadow-inner border border-primary-200/50">
              {teacher?.avatar || '👩‍🏫'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-earth-900 truncate">{teacher?.name}</p>
              <p className="text-[11px] text-earth-500 truncate">{teacher?.school}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top App Header */}
        <header className="h-16 border-b border-emerald-100/80 bg-white/80 backdrop-blur-md px-6 flex items-center justify-between shrink-0 z-20 shadow-xs">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-emerald-50 text-earth-700 min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping hidden sm:block" />
              <span className="text-xs font-bold text-emerald-800/80 uppercase tracking-wider hidden sm:block">
                Jharkhand Primary FLN Platform
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSelector />
            <Link
              to="/demo"
              className="hidden md:flex items-center gap-1.5 text-xs font-bold bg-primary-50 hover:bg-primary-100 border border-primary-200/80 text-primary-800 px-3.5 py-2 rounded-xl transition-all shadow-xs min-h-[40px]"
            >
              <Sparkles size={14} className="text-primary-600" /> Guided Demo
            </Link>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-16 bg-slate-900/40 backdrop-blur-sm z-40 flex">
            <div className="w-4/5 max-w-xs bg-white h-full shadow-2xl flex flex-col p-4 overflow-y-auto animate-in slide-in-from-left duration-200">
              <nav className="space-y-1.5 flex-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold min-h-[44px] ${
                        isActive
                          ? 'bg-gradient-to-r from-primary-600 to-forest-600 text-white'
                          : 'text-earth-700 hover:bg-emerald-50'
                      }`}
                    >
                      <Icon size={18} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
                <Link
                  to="/demo"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold bg-primary-50 text-primary-800 min-h-[44px]"
                >
                  <Sparkles size={18} />
                  <span>Interactive Demo Mode</span>
                </Link>
              </nav>

              <div className="mt-4 pt-4 border-t border-slate-100">
                <button
                  onClick={handleToggleOnline}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-xs font-bold min-h-[44px] bg-slate-100 text-earth-800"
                >
                  {isOnline ? <Wifi size={16} className="text-forest-600" /> : <WifiOff size={16} className="text-amber-600" />}
                  <span>{isOnline ? 'Online (Click to toggle)' : 'Offline (Click to toggle)'}</span>
                </button>
              </div>
            </div>
            <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
          </div>
        )}

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 bg-transparent">
          <div className="max-w-6xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

