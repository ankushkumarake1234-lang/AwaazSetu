const fs = require('fs');
const path = require('path');

const dirs = [
  'src/components/ui',
  'src/components/layout',
  'src/components/shared',
  'src/pages',
  'src/pages/lessons',
  'src/pages/worksheets',
  'src/pages/flashcards'
];

dirs.forEach(d => {
  fs.mkdirSync(path.join(__dirname, d), { recursive: true });
});

// App.tsx
const appTsx = `import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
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
import { useAppStore } from './store';

export default function App() {
  const teacher = useAppStore(state => state.teacher);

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
`;
fs.writeFileSync(path.join(__dirname, 'src/App.tsx'), appTsx);

// Simple pages scaffold
const pages = {
  'Landing.tsx': 'export const Landing = () => <div className="p-8"><h1>PALASH AI</h1><p>One teacher. Every language. Every child.</p></div>;',
  'Login.tsx': 'export const Login = () => <div>Login Page</div>;',
  'Dashboard.tsx': 'export const Dashboard = () => <div>Dashboard</div>;',
  'LiveClassroom.tsx': 'export const LiveClassroom = () => <div>Live Classroom</div>;',
  'Translate.tsx': 'export const Translate = () => <div>Translate</div>;',
  'Curriculum.tsx': 'export const Curriculum = () => <div>Curriculum</div>;',
  'Assessments.tsx': 'export const Assessments = () => <div>Assessments</div>;',
  'OfflineLibrary.tsx': 'export const OfflineLibrary = () => <div>Offline Library</div>;',
  'Settings.tsx': 'export const Settings = () => <div>Settings</div>;',
  'Demo.tsx': 'export const Demo = () => <div>Demo flow</div>;',
};

Object.entries(pages).forEach(([file, content]) => {
  fs.writeFileSync(path.join(__dirname, 'src/pages', file), content);
});

fs.writeFileSync(path.join(__dirname, 'src/pages/lessons/LessonLibrary.tsx'), 'export const LessonLibrary = () => <div>Lesson Library</div>;');
fs.writeFileSync(path.join(__dirname, 'src/pages/lessons/CreateLesson.tsx'), 'export const CreateLesson = () => <div>Create Lesson</div>;');
fs.writeFileSync(path.join(__dirname, 'src/pages/worksheets/WorksheetLibrary.tsx'), 'export const WorksheetLibrary = () => <div>Worksheet Library</div>;');
fs.writeFileSync(path.join(__dirname, 'src/pages/worksheets/CreateWorksheet.tsx'), 'export const CreateWorksheet = () => <div>Create Worksheet</div>;');
fs.writeFileSync(path.join(__dirname, 'src/pages/flashcards/FlashcardLibrary.tsx'), 'export const FlashcardLibrary = () => <div>Flashcard Library</div>;');
fs.writeFileSync(path.join(__dirname, 'src/pages/flashcards/CreateFlashcards.tsx'), 'export const CreateFlashcards = () => <div>Create Flashcards</div>;');

// GlobalAppShell
const appShell = `import { Outlet, Link } from 'react-router-dom';
import { Home, Mic, BookOpen, Layers, Library, CheckSquare, Settings as SettingsIcon, Wifi, WifiOff } from 'lucide-react';
import { useAppStore } from '../store';

export const GlobalAppShell = () => {
  const isOnline = useAppStore(state => state.isOnline);

  return (
    <div className="flex h-screen w-full bg-earth-50">
      {/* Sidebar */}
      <aside className="w-64 glass-panel border-r flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-display font-bold text-primary-600">PALASH AI</h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <Link to="/dashboard" className="flex items-center gap-3 p-3 rounded-xl hover:bg-earth-100 text-earth-800"><Home size={20}/> Dashboard</Link>
          <Link to="/live-classroom" className="flex items-center gap-3 p-3 rounded-xl hover:bg-earth-100 text-earth-800"><Mic size={20}/> Live Classroom</Link>
          <Link to="/lessons" className="flex items-center gap-3 p-3 rounded-xl hover:bg-earth-100 text-earth-800"><BookOpen size={20}/> Lessons</Link>
          <Link to="/worksheets" className="flex items-center gap-3 p-3 rounded-xl hover:bg-earth-100 text-earth-800"><Layers size={20}/> Worksheets</Link>
          <Link to="/offline" className="flex items-center gap-3 p-3 rounded-xl hover:bg-earth-100 text-earth-800"><Library size={20}/> Offline Library</Link>
        </nav>
        <div className="p-4 border-t border-earth-200">
          <div className="flex items-center gap-2 mb-4 text-sm text-earth-600">
            {isOnline ? <><Wifi size={16} className="text-forest-500"/> Online Mode</> : <><WifiOff size={16} className="text-primary-500"/> Offline Mode</>}
          </div>
          <Link to="/settings" className="flex items-center gap-3 p-3 rounded-xl hover:bg-earth-100 text-earth-800"><SettingsIcon size={20}/> Settings</Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-8 relative">
        <div className="max-w-6xl mx-auto h-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
`;
fs.mkdirSync(path.join(__dirname, 'src/layouts'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'src/layouts/GlobalAppShell.tsx'), appShell);
console.log("Scaffold complete.");
