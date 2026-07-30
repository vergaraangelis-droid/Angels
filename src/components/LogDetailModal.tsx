import React, { useState } from 'react';
import { SessionLog } from '../types';
import { X, Sparkles, CheckCircle2, Heart, Lightbulb, HelpCircle, Zap, Calendar, MessageSquarePlus, Share2 } from 'lucide-react';

interface LogDetailModalProps {
  log: SessionLog;
  onClose: () => void;
  onUpdateFollowUp: (id: string, followedUp: boolean, followUpNote: string) => void;
}

export const LogDetailModal: React.FC<LogDetailModalProps> = ({
  log,
  onClose,
  onUpdateFollowUp,
}) => {
  const [followedUp, setFollowedUp] = useState(log.followedUp || false);
  const [followUpNote, setFollowUpNote] = useState(log.followUpNote || '');
  const [isCopied, setIsCopied] = useState(false);

  const handleSaveFollowUp = () => {
    onUpdateFollowUp(log.id, followedUp, followUpNote);
  };

  const handleCopySummary = () => {
    const text = `MI DIARIO EMOCIONAL DIGITAL - ${log.session || log.subject}
Fecha: ${new Date(log.date).toLocaleDateString()}
Emoción: ${log.primaryEmotion.emoji} ${log.primaryEmotion.name} (Intensidad: ${log.intensity}/10)
Logro: ${log.achievements || 'Sin especificar'}
Estrategia AI: ${log.aiFeedback?.copingStrategy || 'Sin especificar'}`;

    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative my-8 animate-fadeIn">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-start space-x-3 mb-6">
          <div className={`w-14 h-14 rounded-2xl ${log.primaryEmotion.lightBg} border ${log.primaryEmotion.borderColor} flex items-center justify-center text-3xl shadow-sm shrink-0`}>
            {log.primaryEmotion.emoji}
          </div>
          <div>
            <div className="flex items-center space-x-2 flex-wrap">
              <span className={`text-base font-bold ${log.primaryEmotion.textColor}`}>
                {log.primaryEmotion.name}
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                Intensidad: {log.intensity}/10
              </span>
              <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">
                Energía {log.energy}
              </span>
            </div>
            <h2 className="text-xl font-serif font-bold text-[#3D3A35] dark:text-white mt-1">
              {log.session || log.subject}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-2 mt-0.5">
              <span>{log.sessionType}</span>
              {log.topic && <span>• {log.topic}</span>}
              <span>• {new Date(log.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </p>
          </div>
        </div>

        {/* AI Reflection Full Box */}
        {log.aiFeedback && (
          <div className="bg-gradient-to-br from-rose-50 via-amber-50 to-indigo-50 dark:from-slate-800 dark:via-slate-800/90 dark:to-slate-800/80 rounded-2xl p-5 border border-rose-200/80 dark:border-slate-700 mb-6 space-y-3">
            <div className="flex items-center space-x-2 text-xs font-bold text-rose-700 dark:text-rose-300 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-rose-500" />
              <span>Devolución Acompañante de Autorreflexión AI</span>
            </div>

            <div className="space-y-2 text-sm text-slate-800 dark:text-slate-200">
              <p className="italic font-medium">
                "{log.aiFeedback.validation}"
              </p>

              <div className="bg-white/80 dark:bg-slate-900/80 p-3 rounded-xl border border-rose-100 dark:border-slate-700">
                <p className="text-xs font-bold text-slate-900 dark:text-white mb-1">
                  💡 Autoconocimiento:
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  {log.aiFeedback.insight}
                </p>
              </div>

              <div className="bg-white/80 dark:bg-slate-900/80 p-3 rounded-xl border border-rose-100 dark:border-slate-700">
                <p className="text-xs font-bold text-slate-900 dark:text-white mb-1">
                  🎯 Estrategia Práctica para la Próxima Clase:
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  {log.aiFeedback.copingStrategy}
                </p>
              </div>

              {log.aiFeedback.question && (
                <div className="pt-2 border-t border-rose-200/60 dark:border-slate-700 text-xs text-rose-800 dark:text-rose-300 font-semibold">
                  ❓ Pregunta para reflexionar: {log.aiFeedback.question}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Full Reflection Details Grid */}
        <div className="space-y-4 mb-6 text-sm text-slate-800 dark:text-slate-200">
          {log.achievements && (
            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Logros y Aprendizajes de la Sesión
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{log.achievements}</p>
            </div>
          )}

          {log.triggers && (
            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4" /> Desencadenante de la Emoción
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{log.triggers}</p>
            </div>
          )}

          {log.management && (
            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="text-xs font-bold text-rose-700 dark:text-rose-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <Heart className="w-4 h-4" /> Gestión y Reacción
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{log.management}</p>
            </div>
          )}

          {log.nextTimeGoal && (
            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4" /> Objetivo para la Próxima Clase
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{log.nextTimeGoal}</p>
            </div>
          )}

          {log.notes && (
            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                Notas y Pensamientos Libres
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed italic">{log.notes}</p>
            </div>
          )}
        </div>

        {/* Follow Up Section */}
        <div className="border-t border-slate-200 dark:border-slate-800 pt-5 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <MessageSquarePlus className="w-4 h-4 text-indigo-500" />
              <span>Seguimiento de Autorregulación</span>
            </h4>
            <label className="flex items-center space-x-2 cursor-pointer text-xs font-semibold text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={followedUp}
                onChange={(e) => setFollowedUp(e.target.checked)}
                className="w-4 h-4 text-rose-600 rounded border-slate-300 focus:ring-rose-500"
              />
              <span>¡Probé la estrategia en la siguiente clase!</span>
            </label>
          </div>

          <textarea
            rows={2}
            placeholder="Anota cómo te funcionó la estrategia recomendada en la siguiente clase..."
            value={followUpNote}
            onChange={(e) => setFollowUpNote(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
          />

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handleCopySummary}
              className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold flex items-center space-x-1.5 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{isCopied ? '¡Copiado!' : 'Copiar Resumen'}</span>
            </button>

            <button
              onClick={() => {
                handleSaveFollowUp();
                onClose();
              }}
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-sm"
            >
              Guardar Cambios
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
