import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  Plus,
  Search,
  Printer,
  HardDriveDownload,
  Trash2,
  X,
  FileSpreadsheet
} from 'lucide-react';
import { worksheetService } from '../../services/mockServices';
import { useAppStore } from '../../store';
import { EmptyState } from '../../components/ui/EmptyState';
import type { Worksheet } from '../../types';

export const WorksheetLibrary = () => {
  const { addToast } = useAppStore();
  const [worksheets, setWorksheets] = useState<Worksheet[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('All');
  const [activeWorksheetModal, setActiveWorksheetModal] = useState<Worksheet | null>(null);

  useEffect(() => {
    fetchWorksheets();
  }, []);

  const fetchWorksheets = async () => {
    setLoading(true);
    try {
      const data = await worksheetService.getWorksheets();
      setWorksheets(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    await worksheetService.deleteWorksheet(id);
    setWorksheets((prev) => prev.filter((w) => w.id !== id));
    addToast('Worksheet removed from library', 'info');
  };

  const filtered = worksheets.filter((ws) => {
    const matchSearch =
      ws.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ws.topic.toLowerCase().includes(searchQuery.toLowerCase());
    const matchClass = selectedClass === 'All' || ws.classLevel === selectedClass;
    return matchSearch && matchClass;
  });

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto pb-16">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-earth-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-display font-bold text-earth-900">Worksheet Library</h1>
            <span className="bg-forest-100 text-forest-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {worksheets.length} Available
            </span>
          </div>
          <p className="text-sm text-earth-600 mt-1">
            Printable bilingual worksheets for classroom practice and homework.
          </p>
        </div>

        <Link
          to="/worksheets/create"
          className="button-forest flex items-center gap-2 py-3 px-5 text-sm min-h-[44px]"
        >
          <Plus size={18} />
          <span>Generate Worksheet</span>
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
            placeholder="Search worksheets..."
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
        </div>
      </div>

      {/* Worksheets Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<Layers size={36} />}
          title="No Worksheets Found"
          description="Create your first bilingual worksheet with counting, matching, or multiple-choice questions."
          actionText="Generate Bilingual Worksheet"
          actionHref="/worksheets/create"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((ws) => (
            <div
              key={ws.id}
              onClick={() => setActiveWorksheetModal(ws)}
              className="glass-card rounded-3xl p-6 border border-earth-200 bg-white flex flex-col justify-between hover:border-forest-400 transition-all cursor-pointer group shadow-xs hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2.5 py-0.5 bg-forest-100 text-forest-800 text-xs font-bold rounded-lg">
                      {ws.classLevel}
                    </span>
                    <span className="px-2.5 py-0.5 bg-earth-100 text-earth-800 text-xs font-bold rounded-lg">
                      {ws.subject}
                    </span>
                  </div>
                  <span className="text-xs text-earth-500 font-semibold">
                    {ws.questions?.length || 0} Questions
                  </span>
                </div>

                <h3 className="text-lg font-bold text-earth-900 group-hover:text-forest-700 transition-colors mb-2 leading-snug">
                  {ws.title}
                </h3>

                <p className="text-xs text-earth-600 mb-4">
                  Bilingual format: Hindi instructions with Santhali translations.
                </p>
              </div>

              <div className="pt-4 border-t border-earth-100 flex items-center justify-between gap-2">
                <span className="text-[11px] text-earth-400 font-medium">
                  {new Date(ws.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      window.print();
                    }}
                    className="p-2 text-earth-500 hover:text-earth-900 hover:bg-earth-100 rounded-xl transition-colors min-h-[36px]"
                    title="Print Worksheet"
                  >
                    <Printer size={16} />
                  </button>

                  <button
                    onClick={(e) => handleDelete(e, ws.id)}
                    className="p-2 text-earth-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors min-h-[36px]"
                    title="Delete Worksheet"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Worksheet View */}
      {activeWorksheetModal && (
        <div className="fixed inset-0 bg-earth-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-earth-200 animate-in zoom-in-95 duration-200 space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <span className="px-2.5 py-0.5 bg-forest-100 text-forest-800 text-xs font-bold rounded-lg">
                  {activeWorksheetModal.classLevel}
                </span>
                <h2 className="text-2xl font-bold text-earth-900 mt-1">{activeWorksheetModal.title}</h2>
              </div>
              <button
                onClick={() => setActiveWorksheetModal(null)}
                className="p-2 text-earth-400 hover:text-earth-700 rounded-xl hover:bg-earth-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              {activeWorksheetModal.questions.map((q, idx) => (
                <div key={q.id} className="p-4 rounded-2xl bg-earth-50 border border-earth-200">
                  <div className="text-xs font-bold text-earth-500 mb-1">
                    Question {idx + 1} ({q.type})
                  </div>
                  <p className="text-sm font-bold text-earth-900">{q.instructionSource}</p>
                  <p className="text-xs text-forest-700 font-semibold mb-2">{q.instructionTarget}</p>
                  <div className="text-2xl text-center py-2">{q.content}</div>
                  {q.options && (
                    <div className="flex gap-2 justify-center flex-wrap mt-2">
                      {q.options.map((opt, i) => (
                        <span key={i} className="text-xs px-3 py-1 bg-white border border-earth-200 rounded-lg font-bold">
                          {opt}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-earth-200">
              <button
                onClick={() => window.print()}
                className="button-secondary text-xs py-2.5 px-4 flex items-center gap-1.5"
              >
                <Printer size={16} /> Print Worksheet
              </button>
              <button
                onClick={() => setActiveWorksheetModal(null)}
                className="button-forest text-xs py-2.5 px-5"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};