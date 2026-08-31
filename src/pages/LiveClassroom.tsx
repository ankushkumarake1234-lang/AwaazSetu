import { useState, useRef, useEffect } from 'react';
import {
  Mic,
  Square,
  Play,
  Volume2,
  AlertCircle,
  RotateCcw,
  Sparkles,
  User,
  Bot,
  GraduationCap,
  MessageSquare,
  VolumeX
} from 'lucide-react';
import { useAppStore } from '../store';

interface ConversationMessage {
  id: string;
  role: 'teacher' | 'ai' | 'student';
  text: string;
  sourceText?: string;
  audioDuration?: string;
  timestamp: string;
  latencySeconds?: number;
}

const SAMPLE_TEACHER_PROMPTS = [
  'बच्चों, इस तस्वीर में कितने आम हैं?',
  'बच्चों, अपनी गणित की किताब निकालो।',
  'आज हम चिड़ियों के संथाली नाम सीखेंगे।',
  'श्यामपट्ट पर लिखे अंक को पहचानो।'
];

export const LiveClassroom = () => {
  const { selectedLanguage, addToast, autoPlayAudio } = useAppStore();
  const [isRecording, setIsRecording] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [activeAudioPlaying, setActiveAudioPlaying] = useState<string | null>(null);
  const [messages, setMessages] = useState<ConversationMessage[]>([
    {
      id: 'init-1',
      role: 'teacher',
      text: 'बच्चों, अपनी किताब खोलो और पेज नंबर ५ निकालो।',
      timestamp: '10:02 AM'
    },
    {
      id: 'init-2',
      role: 'ai',
      text: '[Prototype translation] Gidrako, apeyaak puthi jhij pe ar pata 5 nel pe.',
      sourceText: 'बच्चों, अपनी किताब खोलो और पेज नंबर ५ निकालो।',
      latencySeconds: 1.6,
      audioDuration: '0:03',
      timestamp: '10:02 AM'
    },
    {
      id: 'init-3',
      role: 'student',
      text: 'Hee Madam, puthi jhij huyena! (हाँ मैडम, किताब खोल ली!)',
      timestamp: '10:03 AM'
    },
    {
      id: 'init-4',
      role: 'ai',
      text: 'Student says: "Yes Madam, we have opened our books!"',
      sourceText: 'Hee Madam, puthi jhij huyena!',
      latencySeconds: 1.4,
      timestamp: '10:03 AM'
    }
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, processing]);

  const handleToggleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      triggerTeacherSpeechRecognition(SAMPLE_TEACHER_PROMPTS[Math.floor(Math.random() * SAMPLE_TEACHER_PROMPTS.length)]);
    } else {
      setIsRecording(true);
      addToast('Microphone active. Speak your Hindi lesson instructions...', 'info');
    }
  };

  const triggerTeacherSpeechRecognition = (spokenHindiText: string) => {
    setProcessing(true);

    setTimeout(() => {
      const teacherMsg: ConversationMessage = {
        id: 'msg-' + Date.now(),
        role: 'teacher',
        text: spokenHindiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, teacherMsg]);

      // Simulated AI Translation & TTS latency
      setTimeout(() => {
        setProcessing(false);
        const aiMsgId = 'msg-ai-' + Date.now();
        const aiMsg: ConversationMessage = {
          id: aiMsgId,
          role: 'ai',
          text: spokenHindiText.includes('आम')
            ? '[Prototype translation] Gidrako, noa chitar re tinak ul menaka?'
            : spokenHindiText.includes('गणित')
            ? '[Prototype translation] Gidrako, apeyaak elkhha puthi jhij pe.'
            : `[Prototype translation — requires native-speaker validation] ${spokenHindiText} (Santhali audio synthesized)`,
          sourceText: spokenHindiText,
          latencySeconds: 1.8,
          audioDuration: '0:04',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, aiMsg]);

        if (autoPlayAudio) {
          playAudioSim(aiMsgId);
        }
      }, 1400);
    }, 800);
  };

  const simulateStudentResponse = () => {
    setProcessing(true);
    setTimeout(() => {
      const studentMsg: ConversationMessage = {
        id: 'msg-stu-' + Date.now(),
        role: 'student',
        text: 'Pea aam menaka Madam! (Three mangoes!)',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, studentMsg]);

      setTimeout(() => {
        setProcessing(false);
        const aiInterpretation: ConversationMessage = {
          id: 'msg-ai-stu-' + Date.now(),
          role: 'ai',
          text: 'Child answered: "There are 3 mangoes, Madam!" (Count confirmed: 3)',
          sourceText: 'Pea aam menaka Madam!',
          latencySeconds: 1.2,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, aiInterpretation]);
      }, 1000);
    }, 600);
  };

  const playAudioSim = (msgId: string) => {
    setActiveAudioPlaying(msgId);
    setTimeout(() => {
      setActiveAudioPlaying((curr) => (curr === msgId ? null : curr));
    }, 2800);
  };

  const clearConversation = () => {
    setMessages([]);
    addToast('Classroom timeline cleared', 'info');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8.5rem)] max-w-5xl mx-auto">
      {/* Header Controls */}
      <header className="mb-4 bg-white p-5 rounded-2xl border border-earth-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-display font-bold text-earth-900">Live Classroom</h1>
            <span className="bg-primary-100 text-primary-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Voice Bridge
            </span>
          </div>
          <p className="text-sm text-earth-600 mt-1">
            Speak Hindi naturally. AI translates and speaks Santhali to your students.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 bg-earth-50 px-3 py-1.5 rounded-lg text-xs font-semibold text-earth-800 border border-earth-200">
            <span className="text-primary-700">Hindi (Teacher)</span>
            <span className="text-earth-400">⇄</span>
            <span className="text-forest-700">Santhali (Student)</span>
          </div>

          <button
            onClick={simulateStudentResponse}
            disabled={processing || isRecording}
            className="px-3 py-1.5 bg-forest-50 hover:bg-forest-100 text-forest-800 border border-forest-200 rounded-lg text-xs font-semibold transition-colors min-h-[38px] flex items-center gap-1.5 disabled:opacity-50"
          >
            <GraduationCap size={15} />
            <span>Simulate Student</span>
          </button>

          {messages.length > 0 && (
            <button
              onClick={clearConversation}
              className="p-2 text-earth-500 hover:text-earth-800 rounded-lg hover:bg-earth-100 transition-colors"
              title="Clear Timeline"
            >
              <RotateCcw size={16} />
            </button>
          )}
        </div>
      </header>

      {/* Conversation Area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto bg-earth-50/50 rounded-2xl p-4 sm:p-6 mb-4 flex flex-col gap-5 border border-earth-200"
      >
        {messages.length === 0 && !processing && !isRecording && (
          <div className="m-auto text-center text-earth-500 flex flex-col items-center max-w-md">
            <div className="w-16 h-16 rounded-2xl bg-white border border-earth-200 text-primary-600 flex items-center justify-center mb-4 shadow-sm">
              <Mic size={28} />
            </div>
            <h3 className="font-bold text-earth-900 text-lg">Classroom Ready</h3>
            <p className="text-sm text-earth-500 mt-1 mb-6">
              Tap the microphone below or choose a quick prompt to begin live translation.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {SAMPLE_TEACHER_PROMPTS.slice(0, 2).map((p, i) => (
                <button
                  key={i}
                  onClick={() => triggerTeacherSpeechRecognition(p)}
                  className="text-xs bg-white border border-earth-200 px-3 py-2 rounded-lg hover:border-primary-400 text-earth-700 hover:text-primary-700 transition-colors shadow-sm font-medium"
                >
                  "{p}"
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 transition-all shadow-sm ${
              msg.role === 'teacher'
                ? 'self-end bg-primary-600 text-white rounded-tr-sm'
                : msg.role === 'student'
                ? 'self-start bg-forest-600 text-white rounded-tl-sm'
                : 'self-start w-full max-w-none bg-white border border-earth-200 text-earth-900 my-1'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                {msg.role === 'teacher' && <User size={14} className="text-primary-100" />}
                {msg.role === 'student' && <GraduationCap size={14} className="text-forest-100" />}
                {msg.role === 'ai' && <Sparkles size={14} className="text-primary-600" />}
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider ${
                    msg.role === 'ai' ? 'text-earth-500' : 'text-white/80'
                  }`}
                >
                  {msg.role === 'teacher' ? 'Teacher (Hindi)' : msg.role === 'student' ? 'Student (Santhali)' : 'VernacularEdu AI Translation'}
                </span>
              </div>
              <span
                className={`text-[10px] font-semibold ${
                  msg.role === 'ai' ? 'text-earth-400' : 'text-white/70'
                }`}
              >
                {msg.timestamp}
              </span>
            </div>

            <p
              className={`text-sm sm:text-base leading-relaxed ${
                msg.role === 'ai' ? 'text-earth-900 font-medium' : 'font-medium'
              }`}
            >
              {msg.text}
            </p>

            {msg.role === 'ai' && (
              <div className="mt-3 pt-3 border-t border-earth-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => playAudioSim(msg.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all min-h-[36px] ${
                    activeAudioPlaying === msg.id
                      ? 'bg-primary-100 text-primary-700 border border-primary-200 animate-pulse'
                      : 'bg-earth-50 hover:bg-earth-100 border border-earth-200 text-earth-700'
                  }`}
                >
                  {activeAudioPlaying === msg.id ? (
                    <>
                      <Volume2 size={15} className="animate-spin" />
                      <span>Playing Santhali Audio...</span>
                    </>
                  ) : (
                    <>
                      <Play size={14} />
                      <span>Play Voice</span>
                    </>
                  )}
                </button>

                {msg.latencySeconds && (
                  <span className="text-[10px] text-earth-400 font-medium flex items-center gap-1">
                    <AlertCircle size={11} /> Resp: {msg.latencySeconds}s
                  </span>
                )}
              </div>
            )}
          </div>
        ))}

        {processing && (
          <div className="self-center bg-white border border-earth-200 shadow-sm rounded-xl px-4 py-2.5 flex items-center gap-3 text-xs font-semibold text-earth-600 animate-pulse">
            <div className="w-3.5 h-3.5 rounded-full border-2 border-primary-500 border-t-transparent animate-spin" />
            <span>AI Translating & synthesizing Santhali...</span>
          </div>
        )}
      </div>

      {/* Quick Prompts Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 shrink-0 scrollbar-hide">
        <span className="text-[10px] font-bold text-earth-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
          <MessageSquare size={12} /> Prompts:
        </span>
        {SAMPLE_TEACHER_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => triggerTeacherSpeechRecognition(prompt)}
            disabled={isRecording || processing}
            className="text-xs bg-white hover:bg-primary-50 border border-earth-200 hover:border-primary-300 text-earth-700 px-3 py-1.5 rounded-lg shrink-0 transition-colors font-medium shadow-sm"
          >
            "{prompt}"
          </button>
        ))}
      </div>

      {/* Main Microphone Button Controls */}
      <div className="bg-white p-4 rounded-2xl border border-earth-200 flex items-center justify-center gap-6 shrink-0 shadow-sm">
        <div className="flex items-center gap-4">
          <button
            onClick={handleToggleRecord}
            disabled={processing}
            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex flex-col items-center justify-center transition-all duration-200 shadow-md cursor-pointer ${
              isRecording
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-primary-600 hover:bg-primary-700 text-white hover:scale-105'
            }`}
            aria-label={isRecording ? 'Stop listening' : 'Start speaking'}
          >
            {isRecording ? <Square size={24} fill="currentColor" /> : <Mic size={28} />}
          </button>

          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-bold text-earth-900">
              {isRecording ? 'Listening to Hindi...' : 'Tap Mic to Speak'}
            </span>
            <span className="text-xs text-earth-500 mt-0.5">
              {isRecording ? 'Tap again when finished' : 'Speaks in Santhali for children'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};