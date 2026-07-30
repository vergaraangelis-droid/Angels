import React, { useState } from 'react';
import { SessionLog } from '../types';
import { LogCard } from './LogCard';
import { EMOTIONS, SESSIONS } from '../data/emotions';
import { Search, PlusCircle, BookOpen } from 'lucide-react';

interface JournalViewProps {
  logs: SessionLog[];
  onSelectLog: (log: SessionLog) => void;
  onDeleteLog: (id: string) => void;
  onNewLogClick: () => void;
}

export const JournalView: React.FC<JournalViewProps> = ({
  logs,
  onSelectLog,
  onDeleteLog,
  onNewLogClick,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState<string>('all');
  const [selectedSession, setSelectedSession] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'recent' | 'oldest'>('recent');

  const filteredLogs = logs
    .filter((log) => {
      const matchSearch =
        (log.session && log.session.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (log.topic && log.topic.toLowerCase().includes(searchTerm.toLowerCase())) ||
        log.achievements.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.triggers.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchEmotion =
        selectedEmotion === 'all' || log.primaryEmotion.name === selectedEmotion;

      const matchSession =
        selectedSession === 'all' || log.session === selectedSession;

      return matchSearch && matchEmotion && matchSession;
    })
    .sort((a, b) => {
      return sortOrder === 'recent' ? b.timestamp - a.timestamp : a.timestamp - b.timestamp;
    });

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fadeIn">
      {/* Top Banner & Quick Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#FAF6F0] dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-[#D4C4A8]/60 dark:border-slate-800 shadow-sm">
        <div>
          <h2 className="text-xl font-serif font-bold text-[#3D3A35] dark:text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#8C4A32]" />
            <span>MI DIARIO EMOCIONAL DIGITAL</span>
          </h2>
          <p className="text-xs text-[#7A7468] dark:text-slate-400 mt-1">
            Explora tus reflexiones organizadas por los 4 Momentos principales.
          </p>
        </div>

        <button
          onClick={onNewLogClick}
          className="px-4 py-2.5 rounded-xl bg-[#E8A081] hover:bg-[#DE8F6F] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#E8A081]/20 flex items-center justify-center space-x-2 transition-all self-start md:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Registrar Reflexión de Hoy</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#F5F2EC] dark:bg-slate-900/60 p-4 rounded-2xl border border-[#D4C4A8]/40 dark:border-slate-800 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {/* Search input */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#7A7468] absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Buscar tema, palabra clave o #etiqueta..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-[#D4C4A8]/60 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#3D3A35] dark:text-white text-xs focus:ring-2 focus:ring-[#E8A081] focus:outline-none"
            />
          </div>

          {/* Emotion filter */}
          <select
            value={selectedEmotion}
            onChange={(e) => setSelectedEmotion(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-[#D4C4A8]/60 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#3D3A35] dark:text-white text-xs focus:ring-2 focus:ring-[#E8A081] focus:outline-none"
          >
            <option value="all">Todas las emociones</option>
            {EMOTIONS.map((emo) => (
              <option key={emo.id} value={emo.name}>
                {emo.emoji} {emo.name}
              </option>
            ))}
          </select>

          {/* Session filter */}
          <select
            value={selectedSession}
            onChange={(e) => setSelectedSession(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-[#D4C4A8]/60 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#3D3A35] dark:text-white text-xs focus:ring-2 focus:ring-[#E8A081] focus:outline-none font-semibold"
          >
            <option value="all">Todos los 4 Momentos</option>
            {SESSIONS.map((sess) => (
              <option key={sess} value={sess}>
                {sess}
              </option>
            ))}
          </select>

          {/* Sort order */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as any)}
            className="w-full px-3 py-2 rounded-xl border border-[#D4C4A8]/60 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#3D3A35] dark:text-white text-xs focus:ring-2 focus:ring-[#E8A081] focus:outline-none"
          >
            <option value="recent">Más recientes primero</option>
            <option value="oldest">Más antiguos primero</option>
          </select>
        </div>

        <div className="flex items-center justify-between text-xs text-[#7A7468] dark:text-slate-400 pt-1">
          <span>
            Mostrando <strong className="text-[#3D3A35] dark:text-white">{filteredLogs.length}</strong> de {logs.length} reflexiones
          </span>

          {(selectedEmotion !== 'all' || selectedSession !== 'all' || searchTerm) && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedEmotion('all');
                setSelectedSession('all');
              }}
              className="text-[#8C4A32] dark:text-rose-400 font-semibold hover:underline"
            >
              Limpiar Filtros
            </button>
          )}
        </div>
      </div>

      {/* Logs List Grid */}
      {filteredLogs.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-[#D4C4A8]/50 dark:border-slate-800 p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#F5F2EC] dark:bg-slate-800 text-[#7A7468] flex items-center justify-center mx-auto text-2xl">
            📖
          </div>
          <div className="max-w-md mx-auto space-y-1">
            <h3 className="text-base font-serif font-bold text-[#3D3A35] dark:text-white">
              No hay reflexiones que coincidan
            </h3>
            <p className="text-xs text-[#7A7468] dark:text-slate-400">
              Prueba cambiando tus filtros de búsqueda o registra una nueva entrada.
            </p>
          </div>
          <button
            onClick={onNewLogClick}
            className="px-4 py-2 rounded-xl bg-[#E8A081] hover:bg-[#DE8F6F] text-white font-bold text-xs shadow-sm"
          >
            Crear Registro
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredLogs.map((log) => (
            <LogCard
              key={log.id}
              log={log}
              onSelect={onSelectLog}
              onDelete={onDeleteLog}
            />
          ))}
        </div>
      )}
    </div>
  );
};

