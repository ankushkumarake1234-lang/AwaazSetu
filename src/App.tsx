import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GlobalAppShell } from './layouts/GlobalAppShell';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { LiveClassroom } from './pages/LiveClassroom';
import { Translate } from './pages/Translate';
import { LessonLibrary } from './pages/lessons/LessonLibrary';
import { CreateLesson } from './pages/lessons/CreateLesson';
import { WorksheetLibrary } from './pages/worksheets/WorksheetLibrary';
import { CreateWorksheet } from './pages/worksheets/CreateWorksheet';
import { FlashcardLibrary } from './pages/flashcards/FlashcardLibrary';
import { CreateFlashcards } from './pages/flashcards/CreateFlashcards';
import { Curriculum } from './pages/Curriculum';
import { Assessments } from './pages/Assessments';
import { OfflineLibrary } from './pages/OfflineLibrary';
import { Settings } from './pages/Settings';
import { Demo } from './pages/Demo';
import { apiClient } from './services/apiClient';
import { useAppStore } from './store';

export default function App() {
  const { login, teacher } = useAppStore();

  useEffect(() => {
    // Attempt to verify or acquire active backend session
    const initAuth = async () => {
      try {
        const token = localStorage.getItem('auth_token');
        if (token) {
          const user = await apiClient.getMe();
          if (user) login(user);
        } else {
          // Auto authenticate demo teacher in background so all API calls work smoothly
          const res = await apiClient.login('sunita.sharma@gov.in', 'password123');
          if (res.user) {
            login({
              id: res.user.id || res.user._id || 'tch-101',
              name: res.user.name || 'Sunita Sharma',
              email: res.user.email || 'sunita.sharma@gov.in',
              school: 'Govt. Primary School, Dumka',
              district: 'Dumka',
              state: 'Jharkhand',
              primaryLanguage: res.user.preferredLanguage || 'hi',
              targetLanguage: res.user.targetLanguage || 'sat',
              avatar: '👩‍🏫',
            });
          }
        }
      } catch (err) {
        console.log('Background auth init complete (local state maintained)', err);
      }
    };
    initAuth();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/demo" element={<Demo />} />
        
        <Route element={<GlobalAppShell />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/live-classroom" element={<LiveClassroom />} />
          <Route path="/translate" element={<Translate />} />
          <Route path="/lessons" element={<LessonLibrary />} />
          <Route path="/lessons/create" element={<CreateLesson />} />
          <Route path="/worksheets" element={<WorksheetLibrary />} />
          <Route path="/worksheets/create" element={<CreateWorksheet />} />
          <Route path="/flashcards" element={<FlashcardLibrary />} />
          <Route path="/flashcards/create" element={<CreateFlashcards />} />
          <Route path="/curriculum" element={<Curriculum />} />
          <Route path="/assessments" element={<Assessments />} />
          <Route path="/offline" element={<OfflineLibrary />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
