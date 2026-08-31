import { create } from 'zustand';
import type { Teacher, SupportedLanguage } from '../types';
import { DEFAULT_TEACHER } from '../data/mockData';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppState {
  teacher: Teacher;
  selectedLanguage: SupportedLanguage;
  isOnline: boolean;
  isDemoMode: boolean;
  demoStep: number;
  speechSpeed: number; // 0.8 - 1.2
  volume: number; // 0 - 100
  autoPlayAudio: boolean;
  autoSync: boolean;
  theme: 'light' | 'dark' | 'system';
  toasts: Toast[];
  
  // Actions
  login: (teacher: Teacher) => void;
  logout: () => void;
  setLanguage: (lang: SupportedLanguage) => void;
  setOnlineStatus: (status: boolean) => void;
  toggleOnlineStatus: () => void;
  setDemoMode: (isDemo: boolean) => void;
  setDemoStep: (step: number) => void;
  nextDemoStep: () => void;
  prevDemoStep: () => void;
  setAudioSettings: (settings: { speed?: number; volume?: number; autoPlay?: boolean }) => void;
  setAutoSync: (sync: boolean) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  addToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  teacher: DEFAULT_TEACHER,
  selectedLanguage: 'sat',
  isOnline: true,
  isDemoMode: false,
  demoStep: 1,
  speechSpeed: 1.0,
  volume: 85,
  autoPlayAudio: true,
  autoSync: true,
  theme: 'light',
  toasts: [],

  login: (teacher) => set({ teacher }),
  logout: () => set({ isDemoMode: false }),
  setLanguage: (lang) => set({ selectedLanguage: lang }),
  setOnlineStatus: (status) => set({ isOnline: status }),
  toggleOnlineStatus: () => set((state) => ({ isOnline: !state.isOnline })),
  setDemoMode: (isDemo) => set({ isDemoMode: isDemo, demoStep: 1 }),
  setDemoStep: (step) => set({ demoStep: step }),
  nextDemoStep: () => set((state) => ({ demoStep: Math.min(state.demoStep + 1, 8) })),
  prevDemoStep: () => set((state) => ({ demoStep: Math.max(state.demoStep - 1, 1) })),
  setAudioSettings: (settings) =>
    set((state) => ({
      speechSpeed: settings.speed ?? state.speechSpeed,
      volume: settings.volume ?? state.volume,
      autoPlayAudio: settings.autoPlay ?? state.autoPlayAudio,
    })),
  setAutoSync: (sync) => set({ autoSync: sync }),
  setTheme: (theme) => set({ theme }),
  addToast: (message, type = 'success') => {
    const id = 'toast-' + Date.now() + Math.random();
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }));
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
    }, 3500);
  },
  removeToast: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));
