import React, { useState, useEffect } from 'react';
import { SessionName, FinalReflection } from '../types';
import { SESSIONS, SAMPLE_REFLECTIONS } from '../data/emotions';
import { Sparkles, Save, CheckCircle2, Copy, BookOpen, Brain, Heart, Shield, Users, Compass } from 'lucide-react';

interface FinalReflectionModuleProps {
  reflections: Record<SessionName, FinalReflection>;
  onSaveReflection: (reflection: FinalReflection) => void;
}

export const FinalReflectionModule: React.FC<FinalReflectionModuleProps> = ({
  reflections,
  onSaveReflection,
}) => {
  const [selectedSession, setSelectedSession] = useState<SessionName>('Momento 1');
  const [copied, setCopied] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  // Form states for the 6 components
  const [learned, setLearned] = useState('');
  const [impulsesControl, setImpulsesControl] = useState('');
  const [thoughtShift, setThoughtShift] = useState('');
  const [uncertainAction, setUncertainAction] = useState('');
  const [supportOthers, setSupportOthers] = useState('');
  const [nextConflictResolution, setNextConflictResolution] = useState('');

  // Load selected session reflection into state
  useEffect(() => {
    const current = reflections[selectedSession] || SAMPLE_REFLECTIONS[selectedSession];
    setLearned(current.learned || '');
    setImpulsesControl(current.impulsesControl || '');
    setThoughtShift(current.thoughtShift || '');
    setUncertainAction(current.uncertainAction || '');
    setSupportOthers(current.supportOthers || '');
    setNextConflictResolution(current.nextConflictResolution || '');
  }, [selectedSession, reflections]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const updated: FinalReflection = {
      id: reflections[selectedSession]?.id || `refl-${selectedSession}-${Date.now()}`,
      session: selectedSession,
      learned: learned.trim(),
      impulsesControl: impulsesControl.trim(),
      thoughtShift: thoughtShift.trim(),
      uncertainAction: uncertainAction.trim(),
      supportOthers: supportOthers.trim(),
      nextConflictResolution: nextConflictResolution.trim(),
      updatedAt: new Date().toISOString(),
    };

    onSaveReflection(updated);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const handleCopySummary = () => {
    const text = `=== REFLEXIÓN FINAL - ${selectedSession} ===
MI DIARIO EMOCIONAL DIGITAL

1. ¿Qué aprendí?:
${learned || 'Pendiente de completar'}

2. ¿Cómo controlo mis impulsos?:
${impulsesControl || 'Pendiente de completar'}

3. ¿Qué cambió en mi forma de pensar?:
${thoughtShift || 'Pendiente de completar'}

4. ¿Qué hago cuando no sé cómo actuar?:
${uncertainAction || 'Pendiente de completar'}

5. ¿Cómo puedo apoyar a otros?:
${supportOthers || 'Pendiente de completar'}

6. ¿Cómo resolveré mi próximo conflicto?:
${nextConflictResolution || 'Pendiente de completar'}
`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const currentRefl = reflections[selectedSession] || SAMPLE_REFLECTIONS[selectedSession];
  const completedCount = [
    learned,
    impulsesControl,
    thoughtShift,
    uncertainAction,
    supportOthers,
    nextConflictResolution,
  ].filter((val) => val.trim().length > 0).length;

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fadeIn">
      {/* Header Banner - Artistic Flair Theme */}
      <div className="bg-[#FAF6F0] border border-[#D4C4A8]/60 dark:bg-slate-900 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#E8A081]/20 blur-2xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#E8A081]/20 text-[#8C4A32] dark:text-rose-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Módulo de Integración Socioemocional</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3D3A35] dark:text-white">
            Módulo de Reflexión Final
          </h2>
          <p className="text-xs sm:text-sm text-[#635E54] dark:text-slate-300 max-w-2xl leading-relaxed">
            Completa los <strong>6 componentes esenciales</strong> de síntesis para evaluar tu evolución personal y autorregulación en cada uno de los <strong>4 Momentos</strong>.
          </p>
        </div>
      </div>

      {/* Session Selector Tabs */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 p-3 sm:p-4 rounded-2xl border border-[#D4C4A8]/40 dark:border-slate-800 shadow-sm">
        <div className="flex items-center space-x-1 overflow-x-auto w-full sm:w-auto scrollbar-none">
          {SESSIONS.map((sess) => {
            const isSelected = selectedSession === sess;
            return (
              <button
                key={sess}
                type="button"
                onClick={() => setSelectedSession(sess)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#E8A081] text-white shadow-md shadow-[#E8A081]/30 font-bold'
                    : 'bg-[#F5F2EC] dark:bg-slate-800 text-[#635E54] dark:text-slate-300 hover:bg-[#EFEAE1]'
                }`}
              >
                {sess}
              </button>
            );
          })}
        </div>

        {/* Completion Indicator */}
        <div className="flex items-center space-x-3 text-xs text-[#635E54] dark:text-slate-400 font-medium">
          <div className="flex items-center space-x-1.5 bg-[#F5F2EC] dark:bg-slate-800 px-3 py-1.5 rounded-full border border-[#D4C4A8]/40 dark:border-slate-700">
            <CheckCircle2 className="w-4 h-4 text-[#A4B196]" />
            <span>Progreso: <strong>{completedCount} de 6 componentes</strong></span>
          </div>

          <button
            type="button"
            onClick={handleCopySummary}
            className="px-3 py-1.5 rounded-full border border-[#D4C4A8] dark:border-slate-700 text-[#3D3A35] dark:text-slate-200 hover:bg-[#F5F2EC] dark:hover:bg-slate-800 transition-colors flex items-center space-x-1 font-semibold"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copied ? '¡Copiado!' : 'Copiar Síntesis'}</span>
          </button>
        </div>
      </div>

      {/* Form with 6 Required Components */}
      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Component 1: ¿Qué aprendí? */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-[#D4C4A8]/50 dark:border-slate-800 shadow-sm space-y-3 hover:border-[#E8A081] transition-colors">
            <div className="flex items-center space-x-2 text-[#8C4A32] dark:text-rose-400">
              <div className="w-8 h-8 rounded-xl bg-[#E8A081]/20 flex items-center justify-center shrink-0 font-bold">
                <BookOpen className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-serif font-bold text-[#3D3A35] dark:text-white">
                1. ¿Qué aprendí?
              </h3>
            </div>
            <p className="text-xs text-[#7A7468] dark:text-slate-400">
              Sintetiza los conocimientos, habilidades o descubrimientos personales más significativos de esta sesión.
            </p>
            <textarea
              rows={3}
              value={learned}
              onChange={(e) => setLearned(e.target.value)}
              placeholder="Escribe aquí lo que aprendiste en esta sesión..."
              className="w-full p-3 rounded-xl border border-[#D4C4A8]/60 dark:border-slate-700 bg-[#FDFBF7] dark:bg-slate-800 text-[#3D3A35] dark:text-white text-xs sm:text-sm focus:ring-2 focus:ring-[#E8A081] focus:outline-none"
            />
          </div>

          {/* Component 2: ¿Cómo controlo mis impulsos? */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-[#D4C4A8]/50 dark:border-slate-800 shadow-sm space-y-3 hover:border-[#E8A081] transition-colors">
            <div className="flex items-center space-x-2 text-[#8C4A32] dark:text-rose-400">
              <div className="w-8 h-8 rounded-xl bg-[#A4B196]/20 flex items-center justify-center shrink-0 font-bold">
                <Shield className="w-4 h-4 text-[#526046] dark:text-emerald-400" />
              </div>
              <h3 className="text-sm font-serif font-bold text-[#3D3A35] dark:text-white">
                2. ¿Cómo controlo mis impulsos?
              </h3>
            </div>
            <p className="text-xs text-[#7A7468] dark:text-slate-400">
              Describe las técnicas específicas que usas para mantener la calma antes de reaccionar de forma impulsiva.
            </p>
            <textarea
              rows={3}
              value={impulsesControl}
              onChange={(e) => setImpulsesControl(e.target.value)}
              placeholder="Ej: Respirando hondo 3 veces, haciendo una pausa activa, contando hasta 10..."
              className="w-full p-3 rounded-xl border border-[#D4C4A8]/60 dark:border-slate-700 bg-[#FDFBF7] dark:bg-slate-800 text-[#3D3A35] dark:text-white text-xs sm:text-sm focus:ring-2 focus:ring-[#E8A081] focus:outline-none"
            />
          </div>

          {/* Component 3: ¿Qué cambió en mi forma de pensar? */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-[#D4C4A8]/50 dark:border-slate-800 shadow-sm space-y-3 hover:border-[#E8A081] transition-colors">
            <div className="flex items-center space-x-2 text-[#8C4A32] dark:text-rose-400">
              <div className="w-8 h-8 rounded-xl bg-[#D4C4A8]/30 flex items-center justify-center shrink-0 font-bold">
                <Brain className="w-4 h-4 text-[#635E54] dark:text-amber-400" />
              </div>
              <h3 className="text-sm font-serif font-bold text-[#3D3A35] dark:text-white">
                3. ¿Qué cambió en mi forma de pensar?
              </h3>
            </div>
            <p className="text-xs text-[#7A7468] dark:text-slate-400">
              Identifica reencuadres de pensamientos limitantes o nuevas perspectivas sobre tus capacidades.
            </p>
            <textarea
              rows={3}
              value={thoughtShift}
              onChange={(e) => setThoughtShift(e.target.value)}
              placeholder="Ej: Transformé la frase 'No entiendo nada' por 'Es un concepto nuevo que requiere práctica'..."
              className="w-full p-3 rounded-xl border border-[#D4C4A8]/60 dark:border-slate-700 bg-[#FDFBF7] dark:bg-slate-800 text-[#3D3A35] dark:text-white text-xs sm:text-sm focus:ring-2 focus:ring-[#E8A081] focus:outline-none"
            />
          </div>

          {/* Component 4: ¿Qué hago cuando no sé cómo actuar? */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-[#D4C4A8]/50 dark:border-slate-800 shadow-sm space-y-3 hover:border-[#E8A081] transition-colors">
            <div className="flex items-center space-x-2 text-[#8C4A32] dark:text-rose-400">
              <div className="w-8 h-8 rounded-xl bg-[#E8A081]/20 flex items-center justify-center shrink-0 font-bold">
                <Compass className="w-4 h-4 text-[#8C4A32] dark:text-indigo-400" />
              </div>
              <h3 className="text-sm font-serif font-bold text-[#3D3A35] dark:text-white">
                4. ¿Qué hago cuando no sé cómo actuar?
              </h3>
            </div>
            <p className="text-xs text-[#7A7468] dark:text-slate-400">
              Tus protocolos de acción frente a la incertidumbre, la duda o la falta de instrucciones claras.
            </p>
            <textarea
              rows={3}
              value={uncertainAction}
              onChange={(e) => setUncertainAction(e.target.value)}
              placeholder="Ej: Tomo aire, anoto mi pregunta concreta y solicito apoyo al docente o equipo..."
              className="w-full p-3 rounded-xl border border-[#D4C4A8]/60 dark:border-slate-700 bg-[#FDFBF7] dark:bg-slate-800 text-[#3D3A35] dark:text-white text-xs sm:text-sm focus:ring-2 focus:ring-[#E8A081] focus:outline-none"
            />
          </div>

          {/* Component 5: ¿Cómo puedo apoyar a otros? */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-[#D4C4A8]/50 dark:border-slate-800 shadow-sm space-y-3 hover:border-[#E8A081] transition-colors">
            <div className="flex items-center space-x-2 text-[#8C4A32] dark:text-rose-400">
              <div className="w-8 h-8 rounded-xl bg-[#A4B196]/20 flex items-center justify-center shrink-0 font-bold">
                <Users className="w-4 h-4 text-[#526046] dark:text-[#A4B196]" />
              </div>
              <h3 className="text-sm font-serif font-bold text-[#3D3A35] dark:text-white">
                5. ¿Cómo puedo apoyar a otros?
              </h3>
            </div>
            <p className="text-xs text-[#7A7468] dark:text-slate-400">
              Acciones de empatía, escucha activa y colaboración para acompañar a tus compañeros/as.
            </p>
            <textarea
              rows={3}
              value={supportOthers}
              onChange={(e) => setSupportOthers(e.target.value)}
              placeholder="Ej: Escuchando sin juzgar, validando las emociones de un compañero o compartiendo notas..."
              className="w-full p-3 rounded-xl border border-[#D4C4A8]/60 dark:border-slate-700 bg-[#FDFBF7] dark:bg-slate-800 text-[#3D3A35] dark:text-white text-xs sm:text-sm focus:ring-2 focus:ring-[#E8A081] focus:outline-none"
            />
          </div>

          {/* Component 6: ¿Cómo resolveré mi próximo conflicto? */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-[#D4C4A8]/50 dark:border-slate-800 shadow-sm space-y-3 hover:border-[#E8A081] transition-colors">
            <div className="flex items-center space-x-2 text-[#8C4A32] dark:text-rose-400">
              <div className="w-8 h-8 rounded-xl bg-[#E8A081]/30 flex items-center justify-center shrink-0 font-bold">
                <Heart className="w-4 h-4 text-[#8C4A32] dark:text-rose-400" />
              </div>
              <h3 className="text-sm font-serif font-bold text-[#3D3A35] dark:text-white">
                6. ¿Cómo resolveré mi próximo conflicto?
              </h3>
            </div>
            <p className="text-xs text-[#7A7468] dark:text-slate-400">
              Estrategias de resolución pacífica, diálogo asertivo y negociación basada en el respeto.
            </p>
            <textarea
              rows={3}
              value={nextConflictResolution}
              onChange={(e) => setNextConflictResolution(e.target.value)}
              placeholder="Ej: Expresando cómo me siento con respeto, buscando soluciones ganar-ganar y sabiendo ceder..."
              className="w-full p-3 rounded-xl border border-[#D4C4A8]/60 dark:border-slate-700 bg-[#FDFBF7] dark:bg-slate-800 text-[#3D3A35] dark:text-white text-xs sm:text-sm focus:ring-2 focus:ring-[#E8A081] focus:outline-none"
            />
          </div>

        </div>

        {/* Submit & Status Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#FAF6F0] dark:bg-slate-900 p-5 rounded-2xl border border-[#D4C4A8]/60 dark:border-slate-800">
          <div className="text-xs text-[#635E54] dark:text-slate-400">
            {currentRefl.updatedAt ? (
              <span>Última actualización guardada: <strong>{new Date(currentRefl.updatedAt).toLocaleString('es-ES')}</strong></span>
            ) : (
              <span>Reflexión lista para registrar sus 6 componentes para <strong>{selectedSession}</strong>.</span>
            )}
          </div>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#E8A081] hover:bg-[#DE8F6F] text-white font-bold text-sm shadow-md shadow-[#E8A081]/30 flex items-center space-x-2 transition-all w-full sm:w-auto justify-center"
          >
            <Save className="w-4 h-4" />
            <span>Guardar Reflexión Final - {selectedSession}</span>
          </button>
        </div>
      </form>

      {/* Saved Toast Notification */}
      {savedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#3D3A35] text-white px-5 py-3 rounded-2xl shadow-xl border border-[#D4C4A8] flex items-center space-x-2 text-xs sm:text-sm font-semibold animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-[#A4B196]" />
          <span>Reflexión Final de {selectedSession} guardada con éxito</span>
        </div>
      )}
    </div>
  );
};
