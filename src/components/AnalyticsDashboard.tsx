import React from 'react';
import { SessionLog } from '../types';
import { EMOTIONS } from '../data/emotions';
import { Award, TrendingUp, Flame, BookOpen, Heart, Zap, Sparkles, CheckCircle2 } from 'lucide-react';

interface AnalyticsDashboardProps {
  logs: SessionLog[];
  streakDays: number;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ logs, streakDays }) => {
  const totalLogs = logs.length;

  // Emotion count breakdown
  const emotionCounts: Record<string, number> = {};
  EMOTIONS.forEach((e) => (emotionCounts[e.name] = 0));

  let totalIntensitySum = 0;
  let positiveEmotionsCount = 0;
  let challengingEmotionsCount = 0;

  logs.forEach((log) => {
    const emoName = log.primaryEmotion.name;
    emotionCounts[emoName] = (emotionCounts[emoName] || 0) + 1;
    totalIntensitySum += log.intensity;

    if (['alegria', 'calma', 'entusiasmo'].includes(log.primaryEmotion.category)) {
      positiveEmotionsCount++;
    } else {
      challengingEmotionsCount++;
    }
  });

  const avgIntensity = totalLogs > 0 ? (totalIntensitySum / totalLogs).toFixed(1) : '0';

  // Badges calculation
  const badges = [
    {
      id: 'badge-1',
      title: 'Primer Registro',
      desc: 'Guardaste tu primera reflexión post-clase.',
      unlocked: totalLogs >= 1,
      icon: '🌱',
    },
    {
      id: 'badge-2',
      title: 'Hábito de Autoconocimiento',
      desc: 'Registraste 3 o más sesiones de trabajo.',
      unlocked: totalLogs >= 3,
      icon: '🔥',
    },
    {
      id: 'badge-3',
      title: 'Maestro de la Regulación',
      desc: 'Completaste el seguimiento de al menos 1 estrategia.',
      unlocked: logs.some((l) => l.followedUp),
      icon: '⭐',
    },
    {
      id: 'badge-4',
      title: 'Especialista en Mente Abierta',
      desc: 'Registraste 5 o más emociones diferentes.',
      unlocked: Object.values(emotionCounts).filter((c) => c > 0).length >= 5,
      icon: '🎨',
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn max-w-6xl mx-auto">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-rose-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 rounded-full bg-rose-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-rose-200 border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Panel de Evolución Emocional</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Tu Mapa de Autoconocimiento Escolar
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Reconocer tus patrones emocionales tras cada clase te brinda herramientas reales para gestionar el estrés, mejorar el rendimiento y disfrutar el aprendizaje.
          </p>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Flame className="w-6 h-6 fill-amber-500" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">{streakDays}</div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Días de Racha</div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">{totalLogs}</div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Reflexiones Totales</div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">{avgIntensity} / 10</div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Intensidad Promedio</div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {totalLogs > 0 ? Math.round((positiveEmotionsCount / totalLogs) * 100) : 0}%
            </div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Emociones Positivas</div>
          </div>
        </div>
      </div>

      {/* 4-Momento Distribution Chart */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-[#D4C4A8]/50 dark:border-slate-800 p-6 shadow-sm space-y-6">
        <div>
          <h3 className="text-lg font-serif font-bold text-[#3D3A35] dark:text-white flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-[#8C4A32]" />
            <span>Distribución por los 4 Momentos de Trabajo</span>
          </h3>
          <p className="text-xs text-[#7A7468] dark:text-slate-400 mt-1">
            Visualiza la cantidad de reflexiones e intensidad socioemocional acumulada en cada momento.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {(['Momento 1', 'Momento 2', 'Momento 3', 'Momento 4'] as const).map((sess) => {
            const sessLogs = logs.filter((l) => l.session === sess);
            const count = sessLogs.length;
            const avgIntensitySess = count > 0 
              ? (sessLogs.reduce((acc, l) => acc + l.intensity, 0) / count).toFixed(1) 
              : '0';

            return (
              <div key={sess} className="bg-[#FAF6F0] dark:bg-slate-800/80 p-4 rounded-xl border border-[#D4C4A8]/50 dark:border-slate-700 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-serif font-bold text-[#3D3A35] dark:text-white">{sess}</span>
                  <span className="text-xs font-bold text-[#8C4A32] bg-[#E8A081]/20 px-2 py-0.5 rounded-full">
                    {count} {count === 1 ? 'registro' : 'registros'}
                  </span>
                </div>
                <div className="text-xs text-[#7A7468] dark:text-slate-400">
                  Intensidad promedio: <strong>{avgIntensitySess} / 10</strong>
                </div>
                <div className="w-full bg-[#EFEAE1] dark:bg-slate-700 h-2 rounded-full overflow-hidden mt-1">
                  <div
                    className="h-full bg-[#E8A081] transition-all duration-500 rounded-full"
                    style={{ width: `${Math.min(100, (count / Math.max(1, totalLogs)) * 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Emotion Frequency Distribution Chart */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-indigo-500" />
            <span>Frecuencia de Emociones Registradas</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Distribución de los estados emocionales que experimentaste al finalizar tus clases.
          </p>
        </div>

        <div className="space-y-3">
          {EMOTIONS.map((emo) => {
            const count = emotionCounts[emo.name] || 0;
            const percentage = totalLogs > 0 ? Math.round((count / totalLogs) * 100) : 0;

            return (
              <div key={emo.id} className="space-y-1">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{emo.emoji}</span>
                    <span className="text-slate-800 dark:text-slate-200">{emo.name}</span>
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">
                    {count} {count === 1 ? 'sesión' : 'sesiones'} ({percentage}%)
                  </div>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${emo.color} transition-all duration-500 rounded-full`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Badges Section */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Award className="w-5 h-5 text-amber-500" />
            <span>Insignias de Logro & Autoconocimiento</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Reconocimientos por cultivar tu bienestar y autorregulación escolar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
                b.unlocked
                  ? 'bg-amber-50/60 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/80 shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-60 grayscale'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <span className="text-3xl">{b.icon}</span>
                {b.unlocked ? (
                  <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                ) : (
                  <span className="text-[10px] uppercase font-bold text-slate-400">Bloqueado</span>
                )}
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{b.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
