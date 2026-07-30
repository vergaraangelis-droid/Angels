import React, { useState } from 'react';
import { EMOTIONS, SESSIONS, SESSION_TYPES } from '../data/emotions';
import { SessionLog, EmotionOption, SessionType, EnergyLevel, AIFeedback, SessionName } from '../types';
import { Sparkles, ArrowRight, ArrowLeft, CheckCircle2, Heart, Lightbulb, Zap, HelpCircle, Tags } from 'lucide-react';

interface NewLogFormProps {
  onSaveLog: (log: SessionLog) => void;
  onCancel: () => void;
}

const POPULAR_TAGS = [
  '#TrabajoEnEquipo',
  '#PedíAyuda',
  '#TiempoInsuficiente',
  '#HablarEnPúblico',
  '#DudaResuelta',
  '#Concentrado',
  '#Organización',
  '#Momento1',
  '#Momento2',
  '#Momento3',
  '#Momento4',
];

export const NewLogForm: React.FC<NewLogFormProps> = ({ onSaveLog, onCancel }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [session, setSession] = useState<SessionName>('Momento 1');
  const [topic, setTopic] = useState('');
  const [sessionType, setSessionType] = useState<SessionType>('Trabajo en Equipo');

  const [primaryEmotion, setPrimaryEmotion] = useState<EmotionOption>(EMOTIONS[0]);
  const [secondaryEmotion, setSecondaryEmotion] = useState<EmotionOption | undefined>(undefined);
  const [intensity, setIntensity] = useState<number>(6);
  const [energy, setEnergy] = useState<EnergyLevel>('Media');

  const [achievements, setAchievements] = useState('');
  const [triggers, setTriggers] = useState('');
  const [management, setManagement] = useState('');
  const [nextTimeGoal, setNextTimeGoal] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>(['#TrabajoEnEquipo', '#Momento1']);

  const [isLoadingAI, setIsLoadingAI] = useState(false);

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const getIntensityLabel = (val: number) => {
    if (val <= 3) return 'Leve / Suave';
    if (val <= 6) return 'Moderada / Intermedia';
    if (val <= 8) return 'Intensa / Notoria';
    return 'Muy Elevada / Abrumadora';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoadingAI(true);

    const logPayload = {
      subject: session,
      session,
      topic: topic.trim(),
      sessionType,
      primaryEmotion: primaryEmotion.name,
      secondaryEmotion: secondaryEmotion?.name,
      intensity,
      energy,
      achievements: achievements.trim(),
      triggers: triggers.trim(),
      management: management.trim(),
      nextTimeGoal: nextTimeGoal.trim(),
      notes: notes.trim(),
    };

    let aiFeedbackResult: AIFeedback;

    try {
      const res = await fetch('/api/reflect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(logPayload),
      });

      if (res.ok) {
        aiFeedbackResult = await res.json();
      } else {
        throw new Error('Error en el servicio de reflexión');
      }
    } catch {
      // Local fallback in case server error or offline
      aiFeedbackResult = {
        validation: `Registrar lo que sentiste (${primaryEmotion.name}) al terminar la ${session} es una excelente muestra de autoconocimiento.`,
        insight: `Observar qué situaciones detonaron tu emoción en esta sesión te ayuda a prepararte mejor para los desafíos futuros.`,
        copingStrategy: `Para la siguiente sesión, recuerda hacer 3 respiraciones profundas antes de iniciar y apoyarte en tus estrategias clave.`,
        question: `¿Qué pequeña fortaleza personal te ayudó a concluir la ${session} de hoy?`,
        fallbackUsed: true,
      };
    } finally {
      setIsLoadingAI(false);
    }

    const newLog: SessionLog = {
      id: 'log-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      date: new Date().toISOString(),
      timestamp: Date.now(),
      session: session,
      topic: topic.trim(),
      sessionType,
      primaryEmotion,
      secondaryEmotion,
      intensity,
      energy,
      achievements: achievements.trim() || 'Completé la sesión y asistí con compromiso.',
      triggers: triggers.trim() || 'Atención a la dinámica de la sesión.',
      management: management.trim() || 'Mantuve la concentración e intenté hacerlo lo mejor posible.',
      nextTimeGoal: nextTimeGoal.trim() || 'Continuar registrando mis emociones tras cada sesión.',
      notes: notes.trim(),
      tags: selectedTags,
      aiFeedback: aiFeedbackResult,
      followedUp: false,
    };

    onSaveLog(newLog);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl p-6 sm:p-8 max-w-3xl mx-auto my-6 transition-all">
      {/* Step Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">
          <span className={step >= 1 ? 'text-rose-600 dark:text-rose-400 font-bold' : ''}>
            1. Sesión de Clase
          </span>
          <span className={step >= 2 ? 'text-rose-600 dark:text-rose-400 font-bold' : ''}>
            2. Emoción & Intensidad
          </span>
          <span className={step >= 3 ? 'text-rose-600 dark:text-rose-400 font-bold' : ''}>
            3. Reflexión Guía
          </span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-rose-500 to-amber-500 h-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {isLoadingAI ? (
        <div className="py-16 text-center space-y-6">
          <div className="relative w-20 h-20 mx-auto">
            <div className="absolute inset-0 rounded-full bg-rose-500/20 animate-ping"></div>
            <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 flex items-center justify-center text-white shadow-lg">
              <Sparkles className="w-10 h-10 animate-spin" />
            </div>
          </div>
          <div className="max-w-md mx-auto space-y-2">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Acompañando tu reflexión...
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              El Tutor AI está analizando tus respuestas para brindarte una devolución empática y estrategias personalizadas para tu próxima clase.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          {/* STEP 1: SESSION INFO */}
          {step === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-[#D4C4A8]/40 dark:border-slate-800 pb-4">
                <h2 className="text-xl font-serif font-bold text-[#3D3A35] dark:text-white flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-[#E8A081]/20 text-[#8C4A32] dark:text-rose-400 flex items-center justify-center text-sm font-bold">1</span>
                  Selecciona el Momento de Trabajo
                </h2>
                <p className="text-xs text-[#7A7468] dark:text-slate-400 mt-1">
                  Organiza tu registro socioemocional dentro del ciclo de los 4 Momentos principales.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-[#3D3A35] dark:text-slate-300 mb-1.5 uppercase tracking-wider">
                    Momento de Trabajo *
                  </label>
                  <select
                    value={session}
                    onChange={(e) => setSession(e.target.value as SessionName)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4C4A8]/60 dark:border-slate-700 bg-[#FDFBF7] dark:bg-slate-800 text-[#3D3A35] dark:text-white text-sm focus:ring-2 focus:ring-[#E8A081] focus:outline-none font-semibold"
                  >
                    {SESSIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3D3A35] dark:text-slate-300 mb-1.5 uppercase tracking-wider">
                    Formato de la Sesión *
                  </label>
                  <select
                    value={sessionType}
                    onChange={(e) => setSessionType(e.target.value as SessionType)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4C4A8]/60 dark:border-slate-700 bg-[#FDFBF7] dark:bg-slate-800 text-[#3D3A35] dark:text-white text-sm focus:ring-2 focus:ring-[#E8A081] focus:outline-none"
                  >
                    {SESSION_TYPES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3D3A35] dark:text-slate-300 mb-1.5 uppercase tracking-wider">
                  Tema o Dinámica Principal de la Sesión (Opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ej: Resolución de problemas, Trabajo colaborativo, Debate grupal..."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4C4A8]/60 dark:border-slate-700 bg-[#FDFBF7] dark:bg-slate-800 text-[#3D3A35] dark:text-white text-sm focus:ring-2 focus:ring-[#E8A081] focus:outline-none"
                />
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-rose-600 text-white hover:bg-rose-700 transition-all flex items-center space-x-2 shadow-sm shadow-rose-600/20"
                >
                  <span>Continuar a Emociones</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: EMOTIONS & INTENSITY */}
          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center text-sm font-bold">2</span>
                  ¿Cómo te sentiste al terminar la sesión?
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Elige la emoción principal que predominó en ti. No hay respuestas buenas ni malas; todas las emociones tienen valor.
                </p>
              </div>

              {/* Primary Emotion Wheel Grid */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wider">
                  Emoción Principal *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {EMOTIONS.map((emo) => {
                    const isSelected = primaryEmotion.id === emo.id;
                    return (
                      <button
                        key={emo.id}
                        type="button"
                        onClick={() => setPrimaryEmotion(emo)}
                        className={`p-3 rounded-xl border text-left transition-all relative flex flex-col justify-between ${
                          isSelected
                            ? `${emo.lightBg} ${emo.borderColor} ring-2 ring-rose-500 dark:ring-rose-400 shadow-sm`
                            : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/80 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-2xl">{emo.emoji}</span>
                          {isSelected && (
                            <CheckCircle2 className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                          )}
                        </div>
                        <div>
                          <div className={`text-xs font-bold ${emo.textColor}`}>
                            {emo.name}
                          </div>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                            {emo.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Intensity Slider */}
              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-500" />
                    Intensidad Emocional: <span className="text-rose-600 dark:text-rose-400 text-sm font-extrabold">{intensity} / 10</span>
                  </label>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
                    {getIntensityLabel(intensity)}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={intensity}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-700 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                  <span>1 (Casi imperceptible)</span>
                  <span>5 (Moderada)</span>
                  <span>10 (Muy fuerte)</span>
                </div>
              </div>

              {/* Energy Level Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wider">
                  Nivel de Energía Corporal
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(['Baja', 'Media', 'Alta'] as EnergyLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setEnergy(lvl)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all text-center ${
                        energy === lvl
                          ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-400 text-amber-800 dark:text-amber-300 ring-2 ring-amber-500/40'
                          : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100'
                      }`}
                    >
                      {lvl === 'Baja' && '😴 '}
                      {lvl === 'Media' && '⚖️ '}
                      {lvl === 'Alta' && '⚡ '}
                      Energía {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Secondary Emotion Optional */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">
                  ¿Experimentaste una segunda emoción? (Opcional)
                </label>
                <select
                  value={secondaryEmotion?.id || ''}
                  onChange={(e) => {
                    const found = EMOTIONS.find((em) => em.id === e.target.value);
                    setSecondaryEmotion(found);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                >
                  <option value="">Ninguna otra emoción en particular</option>
                  {EMOTIONS.filter((e) => e.id !== primaryEmotion.id).map((emo) => (
                    <option key={emo.id} value={emo.id}>
                      {emo.emoji} {emo.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center space-x-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Atrás</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-rose-600 text-white hover:bg-rose-700 transition-all flex items-center space-x-2 shadow-sm shadow-rose-600/20"
                >
                  <span>Ir a Reflexión Guía</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: GUIDED REFLECTION */}
          {step === 3 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center text-sm font-bold">3</span>
                  Reflexión Guiada de la Sesión
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Responde brevemente a estas preguntas para profundizar en tu autoconocimiento y planificar tu regulación emocional.
                </p>
              </div>

              {/* Achievements Prompt */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ¿Qué logré hoy en esta clase? (Logros o aprendizajes)
                </label>
                <textarea
                  rows={2}
                  placeholder="Ej: Entendí la fórmula principal, completé mi guía, o me atreví a preguntar cuando no entendía..."
                  value={achievements}
                  onChange={(e) => setAchievements(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              {/* Trigger Prompt */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-amber-500" />
                  ¿Qué situación o evento desencadenó tu emoción de hoy?
                </label>
                <textarea
                  rows={2}
                  placeholder="Ej: La falta de tiempo al final, la mirada del grupo, una duda no resuelta, o la satisfacción de terminar la guía..."
                  value={triggers}
                  onChange={(e) => setTriggers(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              {/* Management Prompt */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-rose-500" />
                  ¿Cómo reaccionaste o gestionaste la situación?
                </label>
                <textarea
                  rows={2}
                  placeholder="Ej: Respiré profundo, miré mis notas, le pedí ayuda a un compañero o guardé silencio un momento..."
                  value={management}
                  onChange={(e) => setManagement(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              {/* Next Time Goal */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-indigo-500" />
                  ¿Qué te gustaría intentar diferente en la próxima sesión?
                </label>
                <textarea
                  rows={2}
                  placeholder="Ej: Levantar la mano antes, organizar mejor mi mesa, llevar fichas con conceptos clave..."
                  value={nextTimeGoal}
                  onChange={(e) => setNextTimeGoal(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              {/* Tags Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5 uppercase tracking-wider">
                  <Tags className="w-3.5 h-3.5 text-slate-400" />
                  Etiquetas de Contexto
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {POPULAR_TAGS.map((tag) => {
                    const isSel = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleTag(tag)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                          isSel
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-200 border border-rose-300 dark:border-rose-800 font-semibold'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 hover:bg-slate-200'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center space-x-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Atrás</span>
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white transition-all shadow-md shadow-rose-600/30 flex items-center space-x-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Guardar y Recibir Reflexión AI</span>
                </button>
              </div>
            </div>
          )}
        </form>
      )}
    </div>
  );
};
