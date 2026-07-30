import React, { useState, useEffect } from 'react';
import { SessionLog, SessionName, FinalReflection } from './types';
import { SAMPLE_LOGS, SAMPLE_REFLECTIONS } from './data/emotions';
import { Navbar } from './components/Navbar';
import { NewLogForm } from './components/NewLogForm';
import { JournalView } from './components/JournalView';
import { FinalReflectionModule } from './components/FinalReflectionModule';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { ToolkitView } from './components/ToolkitView';
import { LogDetailModal } from './components/LogDetailModal';
import { Heart, Sparkles, CheckCircle2 } from 'lucide-react';

const STORAGE_KEY_LOGS = 'diario_emocional_logs_v2';
const STORAGE_KEY_REFLECTIONS = 'diario_emocional_reflections_v2';

export default function App() {
  const [logs, setLogs] = useState<SessionLog[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LOGS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((l: SessionLog) => !l.id?.startsWith('sample-'));
        }
      }
    } catch (e) {
      console.error('Error loading logs from localStorage', e);
    }
    return SAMPLE_LOGS;
  });

  const [reflections, setReflections] = useState<Record<SessionName, FinalReflection>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_REFLECTIONS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error loading reflections from localStorage', e);
    }
    return SAMPLE_REFLECTIONS;
  });

  const [activeTab, setActiveTab] = useState<'new' | 'journal' | 'reflection' | 'analytics' | 'toolkit'>('journal');
  const [selectedLog, setSelectedLog] = useState<SessionLog | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(logs));
    } catch (e) {
      console.error('Error saving logs to localStorage', e);
    }
  }, [logs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_REFLECTIONS, JSON.stringify(reflections));
    } catch (e) {
      console.error('Error saving reflections to localStorage', e);
    }
  }, [reflections]);

  // Calculate streak days
  const calculateStreak = () => {
    if (logs.length === 0) return 0;

    const dates = Array.from<string>(
      new Set(
        logs.map((log) => new Date(log.timestamp).toISOString().split('T')[0])
      )
    ).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

    let streak = 0;
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    if (dates.includes(today) || dates.includes(yesterday)) {
      streak = 1;
      let curr = new Date(dates[0]);

      for (let i = 1; i < dates.length; i++) {
        const prev = new Date(dates[i]);
        const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 3600 * 24));

        if (diffDays === 1) {
          streak++;
          curr = prev;
        } else if (diffDays > 1) {
          break;
        }
      }
    }

    return Math.max(streak, 1);
  };

  const streakDays = calculateStreak();

  const handleSaveLog = (newLog: SessionLog) => {
    setLogs((prev) => [newLog, ...prev]);
    setActiveTab('journal');
    showToast('¡Registro guardado con éxito! Revisa la reflexión de tu Tutor AI.');
  };

  const handleSaveReflection = (updated: FinalReflection) => {
    setReflections((prev) => ({
      ...prev,
      [updated.session]: updated,
    }));
    showToast(`Reflexión Final de ${updated.session} actualizada.`);
  };

  const handleDeleteLog = (id: string) => {
    if (window.confirm('¿Estás seguro/a de eliminar esta reflexión?')) {
      setLogs((prev) => prev.filter((l) => l.id !== id));
      showToast('Registro eliminado.');
    }
  };

  const handleUpdateFollowUp = (id: string, followedUp: boolean, followUpNote: string) => {
    setLogs((prev) =>
      prev.map((l) => (l.id === id ? { ...l, followedUp, followUpNote } : l))
    );
    showToast('¡Seguimiento actualizado!');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-slate-950 text-[#3D3A35] dark:text-slate-100 flex flex-col font-sans transition-colors selection:bg-[#E8A081] selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#3D3A35] text-white dark:bg-white dark:text-slate-900 px-4 py-3 rounded-2xl shadow-2xl border border-[#D4C4A8]/40 flex items-center space-x-2 text-xs sm:text-sm font-semibold animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-[#A4B196] dark:text-emerald-600" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        streakDays={streakDays}
        totalLogs={logs.length}
      />

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'new' && (
          <NewLogForm
            onSaveLog={handleSaveLog}
            onCancel={() => setActiveTab('journal')}
          />
        )}

        {activeTab === 'journal' && (
          <JournalView
            logs={logs}
            onSelectLog={(log) => setSelectedLog(log)}
            onDeleteLog={handleDeleteLog}
            onNewLogClick={() => setActiveTab('new')}
          />
        )}

        {activeTab === 'reflection' && (
          <FinalReflectionModule
            reflections={reflections}
            onSaveReflection={handleSaveReflection}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsDashboard logs={logs} streakDays={streakDays} />
        )}

        {activeTab === 'toolkit' && <ToolkitView />}
      </main>

      {/* Log Detail Modal */}
      {selectedLog && (
        <LogDetailModal
          log={selectedLog}
          onClose={() => setSelectedLog(null)}
          onUpdateFollowUp={handleUpdateFollowUp}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-[#D4C4A8]/40 dark:border-slate-800 bg-[#FAF6F0]/60 dark:bg-slate-900/60 py-6 text-center text-xs text-[#7A7468] dark:text-slate-400 transition-colors">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <Heart className="w-4 h-4 text-[#E8A081] fill-[#E8A081]" />
            <span className="font-serif font-bold text-[#3D3A35] dark:text-slate-300">
              MI DIARIO EMOCIONAL DIGITAL • Organizado en 4 Momentos
            </span>
          </div>

          <div className="flex items-center space-x-2 text-[11px]">
            <Sparkles className="w-3.5 h-3.5 text-[#8C4A32]" />
            <span>Acompañamiento Socioemocional con Gemini AI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
