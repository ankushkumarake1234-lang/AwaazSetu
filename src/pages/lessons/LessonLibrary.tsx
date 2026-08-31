import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Plus,
  Search,
  Filter,
  Clock,
  Printer,
  HardDriveDownload,
  Check,
  X,
  Trash2,
  ExternalLink
} from 'lucide-react';
import { lessonService } from '../../services/mockServices';
import { useAppStore } from '../../store';
import { EmptyState } from '../../components/ui/EmptyState';
import type { Lesson } from '../../types';

export const LessonLibrary = () => {
  const { addToast } = useAppStore();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [activeModalLesson, setActiveModalLesson] = useState<Lesson | null>(null);

  useEffect(() => {
    fetchLessons();
  }, []);

  const fetchLessons = async () => {
    setLoading(true);
    try {
      const data = await lessonService.getLessons();
      setLessons(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleOffline = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const isOffline = await lessonService.toggleOffline(id);
    setLessons((prev) =>
      prev.map((l) => (l.id === id ? { ...l, isSavedOffline: isOffline } : l))
    );
    addToast(
      isOffline ? 'Saved to Offline Library' : 'Removed from Offline Library',
      'info'
    );
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    await lessonService.deleteLesson(id);
    setLessons((prev) => prev.filter((l) => l.id !== id));
    addToast('Lesson deleted from library', 'info');
  };

  const filteredLessons = lessons.filter((l) => {
    const matchSearch =
      l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.learningOutcome.toLowerCase().includes(searchQuery.toLowerCase());
    const matchClass = selectedClass === 'All' || l.classLevel === selectedClass;
    const matchSubject = selectedSubject === 'All' || l.subject === selectedSubject;
    return matchSearch && matchClass && matchSubject;
  });

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto pb-16">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-earth-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-display font-bold text-earth-900">Lesson Library</h1>
            <span className="bg-primary-100 text-primary-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {lessons.length} Plans
            </span>
          </div>
          <p className="text-sm text-earth-600 mt-1">
            Browse, print, and teach bilingual FLN-aligned lesson plans.
          </p>
        </div>

        <Link
          to="/lessons/create"
          className="button-primary flex items-center gap-2 py-3 px-5 text-sm min-h-[44px]"
        >
          <Plus size={18} />
          <span>Create New Lesson</span>
        </Link>
      </header>

      {/* Filter and Search Bar */}
      <div className="glass-card rounded-2xl p-4 border border-earth-200 bg-white flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-earth-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lessons by topic or keyword..."
            className="w-full pl-10 pr-4 py-2.5 bg-earth-50 border border-earth-200 rounded-xl text-sm text-earth-900 focus:outline-none focus:ring-2 focus:ring-primary-400 min-h-[40px]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="bg-earth-50 border border-earth-200 text-earth-800 text-xs font-bold px-3 py-2.5 rounded-xl min-h-[40px] cursor-pointer"
          >
            <option value="All">All Classes</option>
            <option value="Class 1">Class 1</option>
            <option value="Class 2">Class 2</option>
            <option value="Class 3">Class 3</option>
          </select>

          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="bg-earth-50 border border-earth-200 text-earth-800 text-xs font-bold px-3 py-2.5 rounded-xl min-h-[40px] cursor-pointer"
          >
            <option value="All">All Subjects</option>
            <option value="Numeracy">Numeracy</option>
            <option value="Literacy">Literacy</option>
          </select>
        </div>
      </div>

      {/* Lessons Grid */}
      {filteredLessons.length === 0 ? (
        <EmptyState
          icon={<BookOpen size={36} />}
          title="No Lessons Found"
          description="Try modifying your search filter or generate a new bilingual lesson plan for your class."
          actionText="Create Your First Lesson"
          actionHref="/lessons/create"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons.map((lesson) => (
            <div
              key={lesson.id}
              onClick={() => setActiveModalLesson(lesson)}
              className="glass-card rounded-3xl p-6 border border-earth-200 bg-white flex flex-col justify-between hover:border-primary-300 transition-all cursor-pointer group shadow-xs hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2.5 py-0.5 bg-primary-100 text-primary-800 text-xs font-bold rounded-lg">
                      {lesson.classLevel}
                    </span>
                    <span className="px-2.5 py-0.5 bg-forest-100 text-forest-800 text-xs font-bold rounded-lg">
                      {lesson.subject}
                    </span>
                  </div>
                  <span className="text-xs text-earth-400 font-semibold flex items-center gap-1">
                    <Clock size={12} /> {lesson.duration}m
                  </span>
                </div>

                <h3 className="text-lg font-bold text-earth-900 group-hover:text-primary-700 transition-colors mb-2 leading-snug">
                  {lesson.title}
                </h3>

                <p className="text-xs text-earth-600 line-clamp-2 leading-relaxed mb-4">
                  {lesson.learningOutcome}
                </p>
              </div>

              <div className="pt-4 border-t border-earth-100 flex items-center justify-between gap-2">
                <button
                  onClick={(e) => handleToggleOffline(e, lesson.id)}
                  className={`flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-xl border transition-colors min-h-[36px] ${
                    lesson.isSavedOffline
                      ? 'bg-forest-50 border-forest-200 text-forest-800'
                      : 'bg-earth-50 border-earth-200 text-earth-600 hover:bg-earth-100'
                  }`}
                  title="Save for offline usage"
                >
                  <HardDriveDownload size={14} />
                  <span>{lesson.isSavedOffline ? 'Cached' : 'Offline'}</span>
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      window.print();
                    }}
                    className="p-2 text-earth-500 hover:text-earth-900 hover:bg-earth-100 rounded-xl transition-colors min-h-[36px]"
                    title="Print Lesson Plan"
                  >
                    <Printer size={16} />
                  </button>

                  <button
                    onClick={(e) => handleDelete(e, lesson.id)}
                    className="p-2 text-earth-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors min-h-[36px]"
                    title="Delete Lesson"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lesson Details Modal */}
      {activeModalLesson && (
        <div className="fixed inset-0 bg-earth-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-earth-200 animate-in zoom-in-95 duration-200 space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 bg-primary-100 text-primary-800 text-xs font-bold rounded-lg">
                    {activeModalLesson.classLevel}
                  </span>
                  <span className="px-2.5 py-0.5 bg-forest-100 text-forest-800 text-xs font-bold rounded-lg">
                    {activeModalLesson.subject}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-earth-900">{activeModalLesson.title}</h2>
              </div>
              <button
                onClick={() => setActiveModalLesson(null)}
                className="p-2 text-earth-400 hover:text-earth-700 rounded-xl hover:bg-earth-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-earth-50 border border-earth-100">
              <h4 className="text-xs font-bold text-earth-600 uppercase tracking-wider mb-1">
                Learning Objective
              </h4>
              <p className="text-sm text-earth-900">{activeModalLesson.sections.objective}</p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-primary-50/70 border border-primary-100">
                <h4 className="text-xs font-bold text-primary-800 uppercase tracking-wider mb-1">
                  Teacher Script (Hindi)
                </h4>
                <p className="text-sm text-primary-950">{activeModalLesson.sections.teacherScript}</p>
              </div>

              <div className="p-4 rounded-2xl bg-forest-50/70 border border-forest-100">
                <h4 className="text-xs font-bold text-forest-800 uppercase tracking-wider mb-1">
                  Santhali Spoken Script
                </h4>
                <p className="text-sm text-forest-950 font-semibold">{activeModalLesson.sections.translatedScript}</p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-earth-200">
                <h4 className="text-xs font-bold text-earth-700 uppercase tracking-wider mb-1">
                  Student Hands-on Activity
                </h4>
                <p className="text-sm text-earth-800">{activeModalLesson.sections.studentActivity}</p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-earth-200">
              <button
                onClick={() => window.print()}
                className="button-secondary text-xs py-2.5 px-4 flex items-center gap-1.5"
              >
                <Printer size={16} /> Print Plan
              </button>
              <button
                onClick={() => setActiveModalLesson(null)}
                className="button-primary text-xs py-2.5 px-5"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};