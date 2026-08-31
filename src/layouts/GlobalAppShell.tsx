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
    <div className="flex h-screen w-full bg-earth-50 text-earth-900 overflow-hidden font-sans">
      <ToastContainer />

      {/* Desktop & Tablet Sidebar */}
      <aside className="hidden lg:flex w-64 border-r border-earth-200 bg-gradient-to-b from-earth-50 via-earth-50 to-white flex-col shrink-0 z-30">
        {/* Header Branding */}
        <div className="p-5 flex flex-col gap-1">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 via-primary-600 to-forest-600 flex items-center justify-center text-white shadow-md shadow-primary-500/30 group-hover:shadow-primary-500/50 group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
              <GraduationCap size={18} />
            </div>
            <div>
              <h1 className="text-lg font-display font-bold tracking-tight text-earth-900 leading-none">
                VernacularEdu
              </h1>
              <p className="text-[10px] font-semibold text-earth-500 tracking-wide mt-1 uppercase">
                AI Assistant
              </p>
            </div>
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              location.pathname === item.path ||
              (item.path !== '/dashboard' && location.pathname.startsWith(item.path));

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`group relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 min-h-[36px] ${
                  isActive
                    ? 'bg-white text-earth-900 font-semibold shadow-sm border border-earth-200'
                    : 'text-earth-600 hover:bg-white/80 hover:shadow-sm hover:text-earth-900 font-medium border border-transparent hover:translate-x-0.5'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-full bg-gradient-to-b from-primary-500 to-forest-500" />
                )}
                <Icon size={16} className={`transition-colors ${isActive ? 'text-primary-600' : 'text-earth-400 group-hover:text-primary-500'}`} />
                <span className="flex-1">{item.name}</span>
                {item.highlight && !isActive && (
                  <span className="px-1.5 py-0.5 bg-gradient-to-r from-primary-100 to-forest-100 text-primary-700 rounded-sm text-[9px] font-bold uppercase tracking-wider">
                    Core
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Sidebar: Online/Offline Toggle & Teacher Profile */}
        <div className="p-4 border-t border-earth-200 flex flex-col gap-3 bg-earth-50">
          <button
            onClick={handleToggleOnline}
            className={`flex items-center justify-between p-2.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
              isOnline
                ? 'bg-forest-50 border-forest-200 text-forest-800 hover:bg-forest-100'
                : 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                {isOnline && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forest-400 opacity-75" />}
                <span className={`relative inline-flex rounded-full h-2 w-2 ${isOnline ? 'bg-forest-500' : 'bg-amber-500'}`} />
              </span>
              {isOnline ? <Wifi size={14} className="text-forest-600" /> : <WifiOff size={14} className="text-amber-600" />}
              <span>{isOnline ? 'Online' : 'Offline'}</span>
            </div>
            <span className={`text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded shadow-sm ${
              isOnline ? 'bg-forest-600 text-white' : 'bg-amber-600 text-white'
            }`}>
              {isOnline ? 'Sync' : 'Local'}
            </span>
          </button>

          {/* Teacher Profile */}
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-earth-100 transition-colors cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-100 to-forest-100 ring-2 ring-white shadow-sm flex items-center justify-center text-sm">
              {teacher?.avatar || '👩‍🏫'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-earth-900 truncate">{teacher?.name}</p>
              <p className="text-[10px] text-earth-500 truncate">{teacher?.school}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-white rounded-tl-2xl border-t border-l border-earth-200 shadow-[0_-2px_20px_rgba(15,23,42,0.04)] mt-2">
        {/* Top App Header */}
        <header className="h-14 border-b border-earth-100 px-6 flex items-center justify-between shrink-0 z-20 bg-white/80 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 rounded-md hover:bg-earth-100 text-earth-600 flex items-center justify-center transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="flex items-center gap-2">
              <span className="relative hidden sm:flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
              </span>
              <span className="text-xs font-semibold text-earth-500 hidden sm:block">
                Jharkhand Primary FLN Platform
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSelector />
            <Link
              to="/demo"
              className="hidden md:flex items-center gap-1.5 text-xs font-semibold bg-white hover:bg-gradient-to-r hover:from-primary-50 hover:to-forest-50 border border-earth-200 hover:border-primary-200 text-earth-700 px-3 py-1.5 rounded-lg transition-all hover:shadow-sm"
            >
              <Sparkles size={14} className="text-primary-600" /> Guided Demo
            </Link>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-14 bg-earth-900/30 backdrop-blur-sm z-40 flex">
            <div className="w-64 bg-earth-50 h-full shadow-2xl flex flex-col p-4 overflow-y-auto duration-200 border-r border-earth-200">
              <nav className="space-y-1 flex-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`relative flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold min-h-[44px] transition-all ${
                        isActive
                          ? 'bg-white shadow-sm border border-earth-200 text-earth-900'
                          : 'text-earth-600 hover:bg-earth-100 border border-transparent'
                      }`}
                    >
                      {isActive && (
                        <span className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-gradient-to-b from-primary-500 to-forest-500" />
                      )}
                      <Icon size={18} className={isActive ? 'text-primary-600' : ''} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
          </div>
        )}

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-10 bg-transparent">
          <div className="max-w-6xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};


