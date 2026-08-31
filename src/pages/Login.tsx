import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../store';
import { Sparkles, ArrowRight, ShieldCheck, UserCheck } from 'lucide-react';

export const Login = () => {
  const navigate = useNavigate();
  const { login, addToast, setDemoMode } = useAppStore();
  const [teacherId, setTeacherId] = useState('sunita.sharma@gov.in');
  const [password, setPassword] = useState('••••••••');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login({
        id: 'tch-101',
        name: 'Sunita Sharma',
        email: teacherId,
        school: 'Govt. Primary School, Dumka',
        district: 'Dumka',
        state: 'Jharkhand',
        primaryLanguage: 'hi',
        targetLanguage: 'sat',
        avatar: '👩‍🏫',
      });
      addToast('Welcome back, Teacher Sunita!', 'success');
      navigate('/dashboard');
    }, 600);
  };

  const handleDemoLogin = () => {
    setDemoMode(true);
    addToast('Entering Demo Mode as Evaluator/Teacher', 'info');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#f7faf8] flex flex-col justify-center items-center p-4">
      {/* Background Subtle Gradient */}
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 mb-4 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary-600 via-primary-500 to-forest-600 flex items-center justify-center text-white shadow-lg shadow-primary-500/30 group-hover:scale-105 transition-transform">
              <Sparkles size={26} />
            </div>
            <span className="text-3xl font-display font-black bg-gradient-to-r from-primary-700 to-forest-700 bg-clip-text text-transparent">
              VernacularEdu AI
            </span>
          </Link>
          <h2 className="text-2xl font-bold text-slate-900">Teacher Sign In</h2>
          <p className="text-sm text-slate-600 mt-1">
            Access your multilingual lesson plans, classroom tools & offline library
          </p>
        </div>

        <div className="glass-card rounded-3xl p-8 border border-earth-200/80 shadow-xl bg-white/90">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-1.5">
                Teacher ID / Gov Email
              </label>
              <input
                type="text"
                value={teacherId}
                onChange={(e) => setTeacherId(e.target.value)}
                required
                className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-3 text-sm text-earth-900 focus:outline-none focus:ring-2 focus:ring-primary-500 min-h-[44px]"
                placeholder="teacher.id@jharkhand.gov.in"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-earth-700 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-earth-50 border border-earth-200 rounded-xl px-4 py-3 text-sm text-earth-900 focus:outline-none focus:ring-2 focus:ring-primary-500 min-h-[44px]"
                placeholder="••••••••"
              />
            </div>

            <div className="flex items-center justify-between text-xs text-earth-600 pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded text-primary-600 focus:ring-primary-500" />
                <span>Remember me on this tablet</span>
              </label>
              <span className="text-primary-600 hover:underline cursor-pointer">Forgot PIN?</span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full button-primary flex items-center justify-center gap-2 mt-4 min-h-[48px] text-base"
            >
              {loading ? (
                <span>Signing in...</span>
              ) : (
                <>
                  <span>Sign In</span> <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-earth-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-3 text-earth-500 font-semibold">Or Quick Access</span>
            </div>
          </div>

          <button
            onClick={handleDemoLogin}
            className="w-full py-3 px-4 rounded-xl border-2 border-forest-200 bg-forest-50 hover:bg-forest-100 text-forest-800 font-bold text-sm flex items-center justify-center gap-2 transition-colors min-h-[48px]"
          >
            <UserCheck size={18} className="text-forest-600" />
            <span>Continue with Demo Profile (Evaluator)</span>
          </button>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-earth-500 text-center">
          <ShieldCheck size={16} className="text-forest-600" />
          <span>FLN-compliant offline-first prototype • Government of Jharkhand Pilot</span>
        </div>
      </div>
    </div>
  );
};