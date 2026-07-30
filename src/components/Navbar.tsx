import React from 'react';
import { BookOpen, PlusCircle, BarChart3, HeartHandshake, Sparkles, Flame, PenTool } from 'lucide-react';

interface NavbarProps {
  activeTab: 'new' | 'journal' | 'reflection' | 'analytics' | 'toolkit';
  setActiveTab: (tab: 'new' | 'journal' | 'reflection' | 'analytics' | 'toolkit') => void;
  streakDays: number;
  totalLogs: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  streakDays,
  totalLogs,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FDFBF7]/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-[#D4C4A8]/40 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title - Strictly "MI DIARIO EMOCIONAL DIGITAL" */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('journal')}>
            <div className="w-10 h-10 rounded-xl bg-[#E8A081] flex items-center justify-center text-white shadow-md shadow-[#E8A081]/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-serif font-bold text-[#3D3A35] dark:text-white leading-tight tracking-tight">
                MI DIARIO EMOCIONAL DIGITAL
              </h1>
              <p className="text-[11px] text-[#7A7468] dark:text-slate-400">
                Organizado en 4 Momentos y Reflexión Final
              </p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="hidden md:flex items-center space-x-4 bg-[#F5F2EC] dark:bg-slate-800/80 px-3.5 py-1.5 rounded-full border border-[#D4C4A8]/40 dark:border-slate-700/80 text-xs">
            <div className="flex items-center space-x-1.5 text-[#8C4A32] dark:text-amber-400 font-semibold" title="Días consecutivos registrando emociones">
              <Flame className="w-4 h-4 fill-[#E8A081] text-[#E8A081] animate-pulse" />
              <span>{streakDays} {streakDays === 1 ? 'día racha' : 'días racha'}</span>
            </div>
            <span className="text-[#D4C4A8] dark:text-slate-600">|</span>
            <div className="flex items-center space-x-1 text-[#635E54] dark:text-slate-300 font-medium">
              <BookOpen className="w-3.5 h-3.5 text-[#8C4A32]" />
              <span>{totalLogs} {totalLogs === 1 ? 'reflexión' : 'reflexiones'}</span>
            </div>
          </div>

          {/* New Entry CTA */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('new')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-sm ${
                activeTab === 'new'
                  ? 'bg-[#3D3A35] text-white shadow-[#3D3A35]/30'
                  : 'bg-[#E8A081] hover:bg-[#DE8F6F] text-white shadow-[#E8A081]/20 hover:shadow-md'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Nueva Reflexión</span>
              <span className="sm:hidden">Registrar</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1.5 overflow-x-auto py-2 scrollbar-none border-t border-[#D4C4A8]/30 dark:border-slate-800/60">
          <button
            onClick={() => setActiveTab('journal')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === 'journal'
                ? 'bg-[#E8A081]/15 text-[#8C4A32] dark:text-rose-300 border border-[#E8A081]/40 font-bold'
                : 'text-[#635E54] dark:text-slate-400 hover:bg-[#F5F2EC] dark:hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Mi Diario ({totalLogs})</span>
          </button>

          <button
            onClick={() => setActiveTab('reflection')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === 'reflection'
                ? 'bg-[#E8A081]/15 text-[#8C4A32] dark:text-rose-300 border border-[#E8A081]/40 font-bold'
                : 'text-[#635E54] dark:text-slate-400 hover:bg-[#F5F2EC] dark:hover:bg-slate-800'
            }`}
          >
            <PenTool className="w-4 h-4 text-[#8C4A32]" />
            <span>Reflexión Final (6 Componentes)</span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'bg-[#E8A081]/15 text-[#8C4A32] dark:text-rose-300 border border-[#E8A081]/40 font-bold'
                : 'text-[#635E54] dark:text-slate-400 hover:bg-[#F5F2EC] dark:hover:bg-slate-800'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Autoconocimiento (4 Momentos)</span>
          </button>

          <button
            onClick={() => setActiveTab('toolkit')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === 'toolkit'
                ? 'bg-[#E8A081]/15 text-[#8C4A32] dark:text-rose-300 border border-[#E8A081]/40 font-bold'
                : 'text-[#635E54] dark:text-slate-400 hover:bg-[#F5F2EC] dark:hover:bg-slate-800'
            }`}
          >
            <HeartHandshake className="w-4 h-4" />
            <span>Caja de Autorregulación</span>
          </button>
        </nav>
      </div>
    </header>
  );
};

