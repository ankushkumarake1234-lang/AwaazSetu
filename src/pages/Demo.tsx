import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Volume2,
  Mic,
  Languages,
  BookOpen,
  Layers,
  Zap,
  HardDriveDownload,
  GraduationCap,
  Play,
  RotateCcw
} from 'lucide-react';
import { useAppStore } from '../store';

export const Demo = () => {
  const { selectedLanguage, setLanguage, addToast } = useAppStore();
  const [currentStep, setCurrentStep] = useState(1);
  const [audioPlaying, setAudioPlaying] = useState(false);

  const handlePlayAudio = () => {
    setAudioPlaying(true);
    addToast('Playing Santhali audio: "Gidrako, tehen abo lekhabo ceda."', 'info');
    setTimeout(() => setAudioPlaying(false), 2500);
  };

  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, 8));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const resetDemo = () => {
    setCurrentStep(1);
    addToast('Demo reset to Step 1', 'info');
  };

  const STEPS = [
    { num: 1, title: 'Language Setup', icon: Languages },
    { num: 2, title: 'Teacher Speech', icon: Mic },
    { num: 3, title: 'Santhali Voice', icon: Volume2 },
    { num: 4, title: 'Student Response', icon: GraduationCap },
    { num: 5, title: 'Lesson Plan', icon: BookOpen },
    { num: 6, title: 'Worksheet', icon: Layers },
    { num: 7, title: 'Flashcards', icon: Zap },
    { num: 8, title: 'Offline Ready', icon: HardDriveDownload },
  ];

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto pb-16">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-earth-200 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary-500 text-white flex items-center justify-center shadow-xs">
              <Sparkles size={18} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-earth-900">
              Interactive Evaluator Walkthrough
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-earth-600 mt-1">
            Experience the complete 8-step teacher classroom journey with VernacularEdu AI.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={resetDemo}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-earth-600 hover:text-earth-900 bg-earth-100 hover:bg-earth-200 rounded-xl transition-colors min-h-[38px]"
          >
            <RotateCcw size={14} /> Reset Flow
          </button>
          <Link
            to="/dashboard"
            className="button-secondary text-xs py-2 px-4 min-h-[38px] flex items-center gap-1"
          >
            Exit to App
          </Link>
        </div>
      </header>

      {/* Step Navigation Bar */}
      <div className="glass-card rounded-2xl p-4 bg-white border border-earth-200 overflow-x-auto">
        <div className="flex items-center justify-between min-w-[580px] gap-2">
          {STEPS.map((step) => {
            const Icon = step.icon;
            const isCompleted = currentStep > step.num;
            const isCurrent = currentStep === step.num;

            return (
              <button
                key={step.num}
                onClick={() => setCurrentStep(step.num)}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-primary-50 text-primary-700 font-bold scale-105'
                    : isCompleted
                    ? 'text-forest-700 font-medium'
                    : 'text-earth-400 opacity-60'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    isCurrent
                      ? 'bg-primary-500 text-white shadow-md'
                      : isCompleted
                      ? 'bg-forest-100 text-forest-800'
                      : 'bg-earth-100 text-earth-500'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 size={16} /> : step.num}
                </div>
                <span className="text-[11px] whitespace-nowrap">{step.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Step Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-earth-200 bg-white shadow-xl min-h-[420px] flex flex-col justify-between animate-in fade-in duration-300">
        {/* Step 1: Language Selection */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-primary-600 font-bold text-xs uppercase tracking-wider">
              <span>Step 1 of 8</span> • <span>Language Bridge Setup</span>
            </div>
            <h2 className="text-2xl font-bold text-earth-900">
              Configure Classroom Languages
            </h2>
            <p className="text-sm text-earth-600 leading-relaxed">
              Teacher speaks state-medium Hindi. Select the tribal mother-tongue spoken by children in your classroom.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-earth-50 border border-earth-200">
              <div>
                <label className="text-xs font-bold text-earth-700 block mb-1">Teacher Speaks:</label>
                <div className="p-3 bg-white rounded-xl border border-earth-200 font-bold text-earth-900 text-sm">
                  Hindi (हिन्दी)
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-earth-700 block mb-1">Students Speak:</label>
                <select
                  value={selectedLanguage}
                  onChange={(e) => setLanguage(e.target.value as any)}
                  className="w-full p-3 bg-white rounded-xl border border-forest-300 font-bold text-forest-900 text-sm focus:ring-2 focus:ring-forest-400"
                >
                  <option value="sat">Santhali (ᱥᱟᱱᱛᱟᱲᱤ / Ol Chiki)</option>
                  <option value="hoc">Ho (ᱦᱳ)</option>
                  <option value="unr">Mundari (मुंडारी)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Teacher Speaks */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-primary-600 font-bold text-xs uppercase tracking-wider">
              <span>Step 2 of 8</span> • <span>Teacher Speech Recognition</span>
            </div>
            <h2 className="text-2xl font-bold text-earth-900">
              Teacher Speaks in Hindi
            </h2>
            <p className="text-sm text-earth-600 leading-relaxed">
              The teacher presses the classroom mic button and speaks naturally in Hindi.
            </p>

            <div className="p-6 rounded-2xl bg-primary-50 border border-primary-200 flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-primary-500 text-white flex items-center justify-center text-2xl shadow-md">
                👩‍🏫
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary-700">
                  Hindi Transcription:
                </span>
                <p className="text-lg font-bold text-primary-950 mt-0.5">
                  "बच्चों, आज हम एक से दस तक गिनती सीखेंगे।"
                </p>
                <p className="text-xs text-primary-700 mt-1">
                  (Children, today we will learn counting 1 to 10.)
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Santhali Translation & Audio */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-forest-700 font-bold text-xs uppercase tracking-wider">
              <span>Step 3 of 8</span> • <span>Santhali Translation & Audio Synthesis</span>
            </div>
            <h2 className="text-2xl font-bold text-earth-900">
              VernacularEdu AI Translates & Speaks in Santhali
            </h2>
            <p className="text-sm text-earth-600 leading-relaxed">
              Real-time translation delivered through the classroom tablet speaker so all children understand.
            </p>

            <div className="p-6 rounded-2xl bg-forest-50 border border-forest-200 flex flex-col gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-forest-700">
                  Synthesized Santhali Speech:
                </span>
                <p className="text-xl font-bold text-forest-950 mt-1">
                  "Gidrako, tehen abo mit khon gel dhabic lekhabo ceda."
                </p>
                <p className="text-xs text-forest-600 mt-1">
                  Phonetic: Gid-ra-ko, te-hen a-bo meet khon gayl dha-beech lek-ha-bo ce-da.
                </p>
              </div>

              <button
                onClick={handlePlayAudio}
                className={`self-start flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all ${
                  audioPlaying
                    ? 'bg-forest-600 text-white animate-pulse'
                    : 'bg-white text-forest-800 border border-forest-300 hover:bg-forest-100'
                }`}
              >
                <Volume2 size={16} />
                <span>{audioPlaying ? 'Playing Audio Demo...' : '▶ Listen to Santhali Audio'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Student Response */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-forest-700 font-bold text-xs uppercase tracking-wider">
              <span>Step 4 of 8</span> • <span>Student Response Interpretation</span>
            </div>
            <h2 className="text-2xl font-bold text-earth-900">
              Student Responds in Mother Tongue
            </h2>
            <p className="text-sm text-earth-600 leading-relaxed">
              Children reply in Santhali; VernacularEdu AI interprets back into Hindi for the teacher.
            </p>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-forest-50 border border-forest-200">
                <span className="text-[10px] font-bold uppercase text-forest-700">Student (Santhali):</span>
                <p className="text-base font-bold text-forest-900">"Hee Madam, mit, bar, pe!"</p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-earth-200 shadow-sm">
                <span className="text-[10px] font-bold uppercase text-primary-700">AI Interpretation for Teacher (Hindi):</span>
                <p className="text-base font-bold text-earth-900">"हाँ मैडम, एक, दो, तीन!" (Children successfully counted 1, 2, 3)</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Lesson Generation */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-amber-600 font-bold text-xs uppercase tracking-wider">
              <span>Step 5 of 8</span> • <span>AI Bilingual Lesson Plan</span>
            </div>
            <h2 className="text-2xl font-bold text-earth-900">
              Generate FLN Lesson Plan
            </h2>
            <p className="text-sm text-earth-600 leading-relaxed">
              Instant FLN-aligned bilingual teaching scripts with hands-on pebble/leaf counting activities.
            </p>

            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-earth-900 text-sm">Counting 1 to 10 (गिनती १ से १०)</h4>
                <span className="text-xs font-bold text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded">Class 1</span>
              </div>
              <p className="text-xs text-earth-700">
                <strong>Activity:</strong> Use 10 tamarind seeds (इमली के बीज). Group in pairs while chanting: Mit, Bar, Pe, Pon, Mone.
              </p>
            </div>
          </div>
        )}

        {/* Step 6: Worksheet Generation */}
        {currentStep === 6 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider">
              <span>Step 6 of 8</span> • <span>Bilingual Printable Worksheet</span>
            </div>
            <h2 className="text-2xl font-bold text-earth-900">
              Generate Practice Worksheets
            </h2>
            <p className="text-sm text-earth-600 leading-relaxed">
              Worksheet templates with dual-language instructions and visual count items.
            </p>

            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 text-center space-y-2">
              <p className="text-xs font-bold text-blue-900">सेबों की गिनती करो और सही संख्या चुनो।</p>
              <p className="text-xs text-forest-700 font-medium">Seb ko lekha me ar thik el bachao me.</p>
              <div className="text-3xl py-2">🍎 🍎 🍎 🍎</div>
              <div className="flex justify-center gap-3">
                <span className="px-3 py-1 bg-white rounded-lg text-xs font-bold border border-blue-200">3 (Pe)</span>
                <span className="px-3 py-1 bg-forest-100 text-forest-900 rounded-lg text-xs font-bold border border-forest-300">4 (Pon) ✓</span>
                <span className="px-3 py-1 bg-white rounded-lg text-xs font-bold border border-blue-200">5 (Mone)</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 7: Flashcards */}
        {currentStep === 7 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-purple-600 font-bold text-xs uppercase tracking-wider">
              <span>Step 7 of 8</span> • <span>Visual Flashcard Decks</span>
            </div>
            <h2 className="text-2xl font-bold text-earth-900">
              Interactive Vocabulary Cards
            </h2>
            <p className="text-sm text-earth-600 leading-relaxed">
              Touch-friendly picture cards for vocabulary retention in native language.
            </p>

            <div className="flex justify-center">
              <div className="w-56 p-5 rounded-2xl bg-purple-50 border border-purple-200 text-center flex flex-col items-center gap-1 shadow-sm">
                <div className="text-5xl my-2">🍎</div>
                <p className="text-sm font-bold text-earth-900">सेब (Seb)</p>
                <p className="text-base font-bold text-purple-900">Seb / Apolo (ᱥᱮᱣ)</p>
                <span className="text-[10px] text-earth-500">🔊 Native Audio Included</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 8: Offline Ready */}
        {currentStep === 8 && (
          <div className="space-y-6 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-forest-100 text-forest-600 flex items-center justify-center shadow-md">
              <CheckCircle2 size={36} />
            </div>
            <h2 className="text-3xl font-bold text-forest-900">
              100% Offline Classroom Ready!
            </h2>
            <p className="text-sm text-earth-600 max-w-md leading-relaxed">
              All generated lessons, audio pronunciations, vocabulary dictionaries, and worksheets are cached locally. Teachers can enter remote forest classrooms without internet connectivity.
            </p>

            <div className="p-4 rounded-2xl bg-forest-50 border border-forest-200 text-xs font-semibold text-forest-800 flex items-center gap-2">
              <CheckCircle2 size={16} /> Ready for Deployment on 2GB RAM Android Tablets
            </div>

            <Link to="/dashboard" className="button-primary py-3 px-8 text-sm flex items-center gap-2 mt-2">
              <span>Open Teacher Dashboard</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        )}

        {/* Step Navigation Controls */}
        <div className="flex justify-between items-center pt-6 border-t border-earth-100 mt-6">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className="px-4 py-2.5 rounded-xl border border-earth-200 text-xs font-bold text-earth-700 hover:bg-earth-50 disabled:opacity-30 flex items-center gap-1 min-h-[40px]"
          >
            <ArrowLeft size={16} /> Previous Step
          </button>

          {currentStep < 8 ? (
            <button
              onClick={nextStep}
              className="button-primary text-xs py-2.5 px-6 flex items-center gap-1.5 min-h-[40px]"
            >
              <span>Next Step</span>
              <ArrowRight size={16} />
            </button>
          ) : (
            <Link to="/dashboard" className="button-forest text-xs py-2.5 px-6 flex items-center gap-1.5 min-h-[40px]">
              <span>Go to App</span> <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};