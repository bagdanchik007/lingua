export type User = {
  id: number;
  email: string;
  full_name: string | null;
  preferred_language_code?: string | null;
  daily_goal_minutes?: number;
};

export type Language = {
  id: number;
  code: string;
  name: string;
  name_en?: string;
};

export type GrammarTopic = {
  id: number;
  title: string;
  slug: string;
  explanation?: string;
  examples?: string;
};

export type VocabularyItem = {
  id: number;
  word: string;
  translation: string;
  example_sentence?: string | null;
  word_type?: string | null;
};

export type UserVocabulary = {
  id: number;
  vocabulary_id: number;
  ease_factor?: number;
  interval_days?: number;
  next_review?: string;
  vocabulary?: VocabularyItem;
};

export type Exercise = {
  id: number;
  exercise_type: string;
  prompt: string;
  correct_answer?: string;
  alternatives?: { options?: string[] } | null;
  explanation?: string | null;
  difficulty: number;
};

export type ExerciseCheckResult = {
  exercise_id: number;
  is_correct: boolean;
  correct_answer: string;
  explanation?: string | null;
  xp_gained: number;
};
