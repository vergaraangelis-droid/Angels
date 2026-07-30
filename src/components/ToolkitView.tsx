import React, { useState, useEffect } from 'react';
import { COPING_TOOLS } from '../data/emotions';
import { Wind, RotateCcw, Anchor, Sparkles, Play, Pause, CheckCircle2, HeartHandshake } from 'lucide-react';

export const ToolkitView: React.FC = () => {
  const [activeToolId, setActiveToolId] = useState<string>('respiracion-478');

  // Breathing state
  const [isBreathingRunning, setIsBreathingRunning] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'Inhala' | 'Mantén' | 'Exhala'>('Inhala');
  const [breathTimer, setBreathTimer] = useState(4);
  const [breathCycleCount, setBreathCycleCount] = useState(0);

  // Grounding state
  const [groundingCheck, setGroundingCheck] = useState<boolean[]>([false, false, false, false, false]);

  // Cognitive Reframing State
  const [negativeThought, setNegativeThought] = useState('');
  const [reframedThought, setReframedThought] = useState<string | null>(null);

  // Breathing Loop timer
  useEffect(() => {
    let interval: any = null;
    if (isBreathingRunning) {
      interval = setInterval(() => {
        setBreathTimer((prev) => {
          if (prev > 1) {
            return prev - 1;
          } else {
            // Switch phase
            if (breathPhase === 'Inhala') {
              setBreathPhase('Mantén');
              return 7;
            } else if (breathPhase === 'Mantén') {
              setBreathPhase('Exhala');
              return 8;
            } else {
              setBreathPhase('Inhala');
              setBreathCycleCount((c) => c + 1);
              return 4;
            }
          }
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isBreathingRunning, breathPhase]);

  const handleReframe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!negativeThought.trim()) return;

    // Constructive reframe transformation
    const reframe = `Es comprensible sentir incomodidad ante "${negativeThought}". Sin embargo, esta es una oportunidad para aprender a mi propio ritmo, pedir aclaraciones y dar un paso práctico sin presionarme.`;
    setReframedThought(reframe);
  };

  const currentTool = COPING_TOOLS.find((t) => t.id === activeToolId) || COPING_TOOLS[0];

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-emerald-200 border border-white/10">
            <HeartHandshake className="w-3.5 h-3.5 text-emerald-300" />
            <span>Caja de Autorregulación Emocional</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Herramientas Prácticas para el Post-Clase
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Ejercicios interactivos guiados para pausar, calmar el sistema nervioso, reencuadrar frustraciones y recargar energía entre sesiones escolares.
          </p>
        </div>
      </div>

      {/* Tool Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {COPING_TOOLS.map((tool) => {
          const isSelected = tool.id === activeToolId;
          return (
            <button
              key={tool.id}
              onClick={() => {
                setActiveToolId(tool.id);
                setIsBreathingRunning(false);
              }}
              className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                isSelected
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 ring-2 ring-emerald-500/40 shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {tool.category}
                  </span>
                  <span className="text-xs text-slate-400">{tool.duration}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                  {tool.title}
                </h4>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Interactive Tool Panel */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
        {/* TOOL 1: RESPIRACIÓN 4-7-8 */}
        {activeToolId === 'respiracion-478' && (
          <div className="text-center space-y-6 max-w-md mx-auto py-4">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
                <Wind className="w-6 h-6 text-emerald-500" />
                Respiración Guiada 4-7-8
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Sigue el ritmo de la esfera visual para relajar el cuerpo y desacelerar la mente.
              </p>
            </div>

            {/* Breathing Animated Sphere */}
            <div className="relative w-48 h-48 mx-auto flex items-center justify-center my-6">
              <div
                className={`absolute rounded-full transition-all duration-1000 flex items-center justify-center shadow-xl ${
                  breathPhase === 'Inhala'
                    ? 'w-48 h-48 bg-gradient-to-tr from-emerald-400 to-teal-500 text-white scale-110 shadow-teal-500/30'
                    : breathPhase === 'Mantén'
                    ? 'w-44 h-44 bg-gradient-to-tr from-amber-400 to-orange-500 text-white scale-105 shadow-amber-500/30'
                    : 'w-28 h-28 bg-gradient-to-tr from-indigo-400 to-rose-500 text-white scale-90 shadow-indigo-500/30'
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl font-black">{breathPhase}</div>
                  <div className="text-4xl font-extrabold mt-1">{breathTimer}s</div>
                </div>
              </div>
            </div>

            <div className="flex justify-center items-center space-x-4">
              <button
                onClick={() => setIsBreathingRunning(!isBreathingRunning)}
                className={`px-6 py-2.5 rounded-xl font-bold text-sm text-white shadow-md flex items-center space-x-2 transition-all ${
                  isBreathingRunning
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                {isBreathingRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isBreathingRunning ? 'Pausar Ejercicio' : 'Iniciar Respiración'}</span>
              </button>

              <button
                onClick={() => {
                  setIsBreathingRunning(false);
                  setBreathPhase('Inhala');
                  setBreathTimer(4);
                  setBreathCycleCount(0);
                }}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                title="Reiniciar"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs text-slate-500 font-medium">
              Ciclos completados: <span className="font-bold text-emerald-600 dark:text-emerald-400">{breathCycleCount}</span>
            </div>
          </div>
        )}

        {/* TOOL 2: REENCUADRE COGNITIVO */}
        {activeToolId === 'reencuadre-cognitivo' && (
          <div className="space-y-6 max-w-lg mx-auto py-2">
            <div className="space-y-2 text-center">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
                <Sparkles className="w-6 h-6 text-amber-500" />
                Transformador de Pensamientos
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Escribe un pensamiento limitante de la clase para transformar su enfoque hacia el crecimiento.
              </p>
            </div>

            <form onSubmit={handleReframe} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">
                  Pensamiento Estresante o Frustrante:
                </label>
                <input
                  type="text"
                  placeholder="Ej: No entiendo nada de esta materia y me da vergüenza..."
                  value={negativeThought}
                  onChange={(e) => setNegativeThought(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm transition-all shadow-md flex items-center justify-center space-x-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reencuadrar Pensamiento</span>
              </button>
            </form>

            {reframedThought && (
              <div className="bg-amber-50 dark:bg-amber-950/50 p-4 rounded-2xl border border-amber-200 dark:border-amber-800/80 space-y-2 animate-fadeIn">
                <div className="text-xs font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Perspectiva Constructiva
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 italic font-medium leading-relaxed">
                  "{reframedThought}"
                </p>
              </div>
            )}
          </div>
        )}

        {/* TOOL 3: ANCLAJE 5-4-3-2-1 */}
        {activeToolId === 'anclaje-54321' && (
          <div className="space-y-6 max-w-lg mx-auto py-2">
            <div className="space-y-2 text-center">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
                <Anchor className="w-6 h-6 text-indigo-500" />
                Técnica de Anclaje Sensorial (5-4-3-2-1)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Haz un recorrido de tus sentidos en el aula para reconectarte con el momento presente.
              </p>
            </div>

            <div className="space-y-3">
              {[
                '👀 Observa 5 objetos a tu alrededor en el aula',
                '✋ Siente 4 texturas reales (tu mesa, lápiz, cuaderno)',
                '👂 Escucha 3 sonidos del ambiente escolar',
                '👃 Identifica 2 aromas o sensaciones térmicas',
                '❤️ Menciona 1 intención o cualidad positiva de ti',
              ].map((text, idx) => (
                <label
                  key={idx}
                  className={`flex items-center space-x-3 p-3 rounded-xl border transition-all cursor-pointer ${
                    groundingCheck[idx]
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 text-emerald-900 dark:text-emerald-200 font-semibold'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={groundingCheck[idx]}
                    onChange={(e) => {
                      const updated = [...groundingCheck];
                      updated[idx] = e.target.checked;
                      setGroundingCheck(updated);
                    }}
                    className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                  />
                  <span className="text-xs sm:text-sm">{text}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* TOOL 4: PAUSA RESET 2MIN */}
        {activeToolId === 'pausa-reset-2min' && (
          <div className="space-y-6 max-w-lg mx-auto py-2 text-center">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
                <Sparkles className="w-6 h-6 text-rose-500" />
                Pausa de Reset Post-Clase (2 Minutos)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pasos sencillos para cerrar la clase anterior y abrir tu mente a la siguiente.
              </p>
            </div>

            <div className="space-y-3 text-left">
              {currentTool.steps.map((stepText, idx) => (
                <div
                  key={idx}
                  className="flex items-start space-x-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-200"
                >
                  <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 font-bold flex items-center justify-center shrink-0 text-xs">
                    {idx + 1}
                  </span>
                  <span className="mt-0.5">{stepText}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
