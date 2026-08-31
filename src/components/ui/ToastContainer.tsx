import { useAppStore } from '../../store';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer = () => {
  const { toasts, removeToast } = useAppStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-md w-full px-4 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-center justify-between gap-3 p-4 rounded-2xl shadow-xl backdrop-blur-md border transition-all animate-in fade-in slide-in-from-bottom-5 duration-300 ${
            toast.type === 'success'
              ? 'bg-forest-50/95 border-forest-200 text-forest-900'
              : toast.type === 'error'
              ? 'bg-red-50/95 border-red-200 text-red-900'
              : toast.type === 'warning'
              ? 'bg-amber-50/95 border-amber-200 text-amber-900'
              : 'bg-white/95 border-earth-200 text-earth-900'
          }`}
        >
          <div className="flex items-center gap-3">
            {toast.type === 'success' && <CheckCircle2 className="text-forest-600 shrink-0" size={20} />}
            {toast.type === 'error' && <AlertCircle className="text-red-600 shrink-0" size={20} />}
            {toast.type === 'warning' && <AlertCircle className="text-amber-600 shrink-0" size={20} />}
            {toast.type === 'info' && <Info className="text-primary-600 shrink-0" size={20} />}
            <p className="text-sm font-medium">{toast.message}</p>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            className="p-1 text-earth-400 hover:text-earth-700 rounded-lg hover:bg-earth-100 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
};
