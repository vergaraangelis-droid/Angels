import React from 'react';
import { SessionLog } from '../types';
import { Sparkles, CheckCircle2, Lightbulb, Trash2, Calendar, MessageCircle, Heart, HelpCircle, ArrowUpRight } from 'lucide-react';

interface LogCardProps {
  log: SessionLog;
  onSelect: (log: SessionLog) => void;
  onDelete: (id: string) => void;
}

export const LogCard: React.FC<LogCardProps> = ({ log, onSelect, onDelete }) => {
  const formattedDate = new Date(log.date).toLocaleDateString('es-ES', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={`bg-white dark:bg-slate-900 rounded-2xl border ${log.primaryEmotion.borderColor} shadow-sm hover:shadow-md transition-all p-5 sm:p-6 relative overflow-hidden group`}>
      {/* Top Accent Bar */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 ${log.primaryEmotion.color}`} />

      {/* Header Info */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div className="flex items-start space-x-3">
          <div className={`w-12 h-12 rounded-xl ${log.primaryEmotion.lightBg} border ${log.primaryEmotion.borderColor} flex items-center justify-center text-2xl shadow-sm shrink-0`}>
            {log.primaryEmotion.emoji}
          </div>
          <div>
            <div className="flex items-center space-x-2 flex-wrap">
              <span className={`text-sm font-bold ${log.primaryEmotion.textColor}`}>
                {log.primaryEmotion.name}
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                Intensidad: {log.intensity}/10
              </span>
              {log.secondaryEmotion && (
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  + {log.secondaryEmotion.emoji} {log.secondaryEmotion.name}
                </span>
              )}
            </div>
            <h3 className="text-base font-serif font-bold text-[#3D3A35] dark:text-white mt-0.5">
              {log.session || log.subject}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-2 mt-0.5">
              <span className="font-medium text-slate-600 dark:text-slate-300">{log.sessionType}</span>
              {log.topic && <span>• {log.topic}</span>}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs text-slate-400 dark:text-slate-500">
          <Calendar className="w-3.5 h-3.5" />
          <span>{formattedDate}</span>
        </div>
      </div>

      {/* Main Snippets */}
      <div className="space-y-2.5 mb-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
        {log.achievements && (
          <div className="flex items-start space-x-2 bg-emerald-50/60 dark:bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-100 dark:border-emerald-900/50">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-emerald-800 dark:text-emerald-300">Logro clave: </span>
              <span>{log.achievements}</span>
            </div>
          </div>
        )}

        {log.triggers && (
          <div className="flex items-start space-x-2 bg-amber-50/50 dark:bg-amber-950/20 p-2.5 rounded-xl border border-amber-100 dark:border-amber-900/40">
            <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-amber-800 dark:text-amber-300">Desencadenante: </span>
              <span>{log.triggers}</span>
            </div>
          </div>
        )}
      </div>

      {/* AI Feedback Box */}
      {log.aiFeedback && (
        <div className="bg-gradient-to-br from-rose-50/80 via-amber-50/60 to-indigo-50/80 dark:from-slate-800/80 dark:via-slate-800/60 dark:to-slate-800/90 rounded-xl p-3.5 sm:p-4 border border-rose-100 dark:border-slate-700 mb-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-rose-700 dark:text-rose-300 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-rose-500" />
              <span>Devolución del Tutor de Autorreflexión AI</span>
            </div>
            {log.aiFeedback.fallbackUsed && (
              <span className="text-[10px] text-slate-400">Guía estándar</span>
            )}
          </div>

          <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed italic">
            "{log.aiFeedback.validation}"
          </p>

          <div className="flex items-start space-x-2 pt-1">
            <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-700 dark:text-slate-300">
              <span className="font-bold text-slate-900 dark:text-white">Estrategia recomendada: </span>
              <span>{log.aiFeedback.copingStrategy}</span>
            </div>
          </div>
        </div>
      )}

      {/* Tags & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
        <div className="flex flex-wrap gap-1.5">
          {log.tags.map((t) => (
            <span
              key={t}
              className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
            >
              {t}
            </span>
          ))}
          {log.followedUp && (
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 flex items-center space-x-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Seguimiento registrado</span>
            </span>
          )}
        </div>

        <div className="flex items-center space-x-2 ml-auto">
          <button
            onClick={() => onSelect(log)}
            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold flex items-center space-x-1 transition-colors"
          >
            <span>Ver Completo</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDelete(log.id)}
            className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
            title="Eliminar registro"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
