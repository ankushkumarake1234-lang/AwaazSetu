import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Search,
  BookOpen,
  Clock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  X
} from 'lucide-react';
import { curriculumService } from '../services/mockServices';
import { EmptyState } from '../components/ui/EmptyState';
import type { CurriculumItem } from '../types';

export const Curriculum = () => {
  const [curriculumItems, setCurriculumItems] = useState<CurriculumItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [activeItem, setActiveItem] = useState<CurriculumItem | null>(null);

  useEffect(() => {
    fetchCurriculum();
  }, []);

  const fetchCurriculum = async () => {
    setLoading(true);
    try {
      const data = await curriculumService.getCurriculum();
      setCurriculumItems(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = curriculumItems.filter((item) => {
    const matchSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.learningOutcome.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.competencyCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchClass = selectedClass === 'All' || item.classLevel === selectedClass;
    const matchSubject = selectedSubject === 'All' || item.subject === selectedSubject;
    return matchSearch && matchClass && matchSubject;
  });

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto pb-16">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-earth-200 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-display font-bold text-earth-900">
              FLN Curriculum Framework
            </h1>
            <span className="bg-primary-100 text-primary-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              NIPUN Bharat
            </span>
          </div>
          <p className="text-sm text-earth-600 mt-1">
            Standardized learning outcomes mapped to mother-tongue activities for Class 1 to 5.
          </p>
        </div>

        <Link
          to="/lessons/create"
          className="button-primary text-xs py-3 px-5 flex items-center gap-2 min-h-[44px]"
        >
          <Sparkles size={16} />
          <span>Generate Plan from Outcome</span>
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
            placeholder="Search competency code or topic..."
            className="w-full pl-10 pr-4 py-2.5 bg-earth-50 border border-earth-200 rounded-xl text-sm text-earth-900 focus:outline-none focus:ring-2 focus:ring-primary-400 min-h-[40px]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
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

      {/* Curriculum Items Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<GraduationCap size={36} />}
          title="No Curriculum Competencies Found"
          description="Try broadening your search query or changing class filters."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="glass-card rounded-3xl p-6 border border-earth-200 bg-white flex flex-col justify-between hover:border-primary-300 transition-all cursor-pointer group shadow-xs hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-primary-100 text-primary-800 text-xs font-bold rounded-lg">
                      {item.competencyCode}
                    </span>
                    <span className="px-2.5 py-0.5 bg-earth-100 text-earth-800 text-xs font-bold rounded-lg">
                      {item.classLevel}
                    </span>
                  </div>
                  <span className="text-xs text-earth-500 font-semibold flex items-center gap-1">
                    <Clock size={12} /> {item.duration}m
                  </span>
                </div>

                <h3 className="text-lg font-bold text-earth-900 group-hover:text-primary-700 transition-colors mb-2">
                  {item.title}
                </h3>

                <p className="text-xs text-earth-600 leading-relaxed mb-4">
                  {item.learningOutcome}
                </p>

                <div className="p-3 bg-earth-50 rounded-2xl border border-earth-100">
                  <p className="text-[11px] font-bold text-earth-500 uppercase">Mother Tongue Activity:</p>
                  <p className="text-xs text-earth-800 font-medium mt-0.5 line-clamp-2">
                    {item.activity}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-earth-100 flex items-center justify-between">
                <span className="text-xs font-bold text-forest-700">
                  Language: Santhali Bridge
                </span>
                <span className="text-xs font-bold text-primary-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                  View Competency →
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Curriculum Details Modal */}
      {activeItem && (
        <div className="fixed inset-0 bg-earth-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-earth-200 animate-in zoom-in-95 duration-200 space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <span className="px-2.5 py-0.5 bg-primary-100 text-primary-800 text-xs font-bold rounded-lg">
                  {activeItem.competencyCode} • {activeItem.classLevel}
                </span>
                <h2 className="text-2xl font-bold text-earth-900 mt-1.5">{activeItem.title}</h2>
              </div>
              <button
                onClick={() => setActiveItem(null)}
                className="p-2 text-earth-400 hover:text-earth-700 rounded-xl hover:bg-earth-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-earth-50 border border-earth-200">
              <h4 className="text-xs font-bold text-earth-700 uppercase tracking-wider mb-1">
                Prescribed Learning Outcome
              </h4>
              <p className="text-sm text-earth-900 font-medium">{activeItem.learningOutcome}</p>
            </div>

            <div className="p-4 rounded-2xl bg-forest-50/70 border border-forest-100">
              <h4 className="text-xs font-bold text-forest-800 uppercase tracking-wider mb-1">
                Classroom Mother-Tongue Activity
              </h4>
              <p className="text-sm text-forest-950 leading-relaxed">{activeItem.activity}</p>
            </div>

            {activeItem.suggestedResources && (
              <div>
                <h4 className="text-xs font-bold text-earth-600 uppercase tracking-wider mb-2">
                  Recommended Physical / Digital Kits
                </h4>
                <div className="space-y-1.5">
                  {activeItem.suggestedResources.map((res, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-medium text-earth-800">
                      <CheckCircle2 size={14} className="text-forest-600" />
                      <span>{res}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-earth-200">
              <Link
                to="/lessons/create"
                className="button-primary text-xs py-2.5 px-5 flex items-center gap-1.5"
              >
                <Sparkles size={16} /> Generate Lesson Plan
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};