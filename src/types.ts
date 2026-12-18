export type RouteView = 'trilha' | 'aula' | 'pronuncia' | 'flashcards' | 'progresso';

export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export interface CourseModule {
  id: number;
  title: string;
  cefr: CefrLevel;
  lessonIds: number[];
}

export interface LessonIndexItem {
  id: number;
  slug: string;
  moduleId: number;
  moduleTitle: string;
  cefr: CefrLevel;
  title: string;
  summary: string;
  estimatedMinutes: number;
  stepCount: number;
  quizCount: number;
  vocabCount: number;
}

export interface CourseIndex {
  title: string;
  totalLessons: number;
  modules: CourseModule[];
  lessons: LessonIndexItem[];
}

export interface VocabItem {
  en: string;
  ipa?: string;
  pt: string;
  note?: string;
}

export interface EverydayExample {
  context: string;
  en: string;
  ipa: string;
  pt: string;
  tokens?: string[];
}

export interface DialogueLine {
  speaker: string;
  en: string;
  ipa: string;
  pt: string;
}

export interface DialogueBlock {
  scenario: string;
  lines: DialogueLine[];
}

export interface QuizQuestion {
  id: string;
  mode?: 'choice' | 'listening' | 'builder';
  question: string;
  promptEn?: string;
  promptIpa?: string;
  promptPt?: string;
  options: string[];
  correctIndex: number;
  builderTokens?: string[];
  builderShuffled?: string[];
  feedbackCorrect: string;
  feedbackWrong: string;
}

export interface LessonSectionBlock {
  type: 'paragraph' | 'list' | 'table' | 'subheading';
  text?: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
}

export interface LessonStep {
  id: string;
  kind:
    | 'abertura'
    | 'conceito'
    | 'tabela'
    | 'vocabulario'
    | 'exemplos'
    | 'dialogo'
    | 'cultura'
    | 'pratica'
    | 'resumo';
  title: string;
  lead?: string;
  blocks?: LessonSectionBlock[];
  previewItems?: VocabItem[];
  vocabItems?: VocabItem[];
  examples?: EverydayExample[];
  dialogue?: DialogueBlock;
  quiz?: QuizQuestion;
}

export interface RawSection {
  title: string;
  blocks: LessonSectionBlock[];
}

export interface LessonData {
  id: number;
  slug: string;
  moduleId: number;
  moduleTitle: string;
  cefr: CefrLevel;
  title: string;
  summary: string;
  estimatedMinutes: number;
  vocab: VocabItem[];
  quizCount: number;
  steps: LessonStep[];
  rawSections: RawSection[];
}

export interface FlashcardItem {
  id: string;
  lessonId: number;
  moduleId: number;
  en: string;
  ipa?: string;
  pt: string;
  note?: string;
}

export interface SrsCardState {
  interval: number;
  ease: number;
  reps: number;
  dueAt: string;
}

export interface LessonProgressEntry {
  completedAt: string;
  bestScore: number;
  totalQuestions: number;
}

export interface AppPrefs {
  showIpa: boolean;
  soundEnabled: boolean;
  theme: 'light' | 'dark';
}

export interface ProgressState {
  version: 1;
  completedLessons: Record<number, LessonProgressEntry>;
  lessonLastStep: Record<number, number>;
  srsCards: Record<string, SrsCardState>;
  studyDays: string[];
  prefs: AppPrefs;
}
