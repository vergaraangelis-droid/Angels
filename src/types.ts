export type EmotionCategory =
  | 'alegria'
  | 'calma'
  | 'ansiedad'
  | 'frustracion'
  | 'tristeza'
  | 'entusiasmo';

export interface EmotionOption {
  id: string;
  name: string;
  emoji: string;
  category: EmotionCategory;
  color: string;
  textColor: string;
  borderColor: string;
  lightBg: string;
  description: string;
}

export type SessionName = 'Momento 1' | 'Momento 2' | 'Momento 3' | 'Momento 4';

export type SessionType =
  | 'Clase Teórica'
  | 'Trabajo en Equipo'
  | 'Exposición / Presentación'
  | 'Examen / Evaluación'
  | 'Taller Práctico / Lab'
  | 'Estudio Individual';

export type EnergyLevel = 'Baja' | 'Media' | 'Alta';

export interface AIFeedback {
  validation: string;
  insight: string;
  copingStrategy: string;
  question: string;
  fallbackUsed?: boolean;
}

export interface FinalReflection {
  id: string;
  session: SessionName;
  learned: string; // ¿Qué aprendí?
  impulsesControl: string; // ¿Cómo controlo mis impulsos?
  thoughtShift: string; // ¿Qué cambió en mi forma de pensar?
  uncertainAction: string; // ¿Qué hago cuando no sé cómo actuar?
  supportOthers: string; // ¿Cómo puedo apoyar a otros?
  nextConflictResolution: string; // ¿Cómo resolveré mi próximo conflicto?
  updatedAt: string;
}

export interface SessionLog {
  id: string;
  date: string; // ISO date string
  timestamp: number;
  session: SessionName; // "Momento 1", "Momento 2", "Momento 3", "Momento 4"
  topic?: string;
  sessionType: SessionType;
  primaryEmotion: EmotionOption;
  secondaryEmotion?: EmotionOption;
  intensity: number; // 1 - 10
  energy: EnergyLevel;
  achievements: string; // What did I achieve?
  triggers: string; // What triggered this emotion?
  management: string; // How did I handle it?
  nextTimeGoal: string; // What to try next time?
  notes?: string;
  tags: string[];
  aiFeedback?: AIFeedback;
  followedUp?: boolean;
  followUpNote?: string;
  finalReflection?: Partial<FinalReflection>;
}

export interface CopingTool {
  id: string;
  title: string;
  category: 'Respiración' | 'Reencuadre' | 'Pausa Activa' | 'Anclaje';
  duration: string;
  summary: string;
  steps: string[];
  icon: string;
}
