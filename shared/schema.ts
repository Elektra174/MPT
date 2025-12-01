import { z } from "zod";

export const BlockType = z.enum([
  "heading",
  "question",
  "instruction", 
  "note",
  "step",
  "theory",
  "practice",
  "text",
  "list"
]);

export type BlockType = z.infer<typeof BlockType>;

export const DifficultyLevel = z.enum(["beginner", "intermediate", "advanced"]);
export type DifficultyLevel = z.infer<typeof DifficultyLevel>;

export const ScriptBlockSchema = z.object({
  id: z.string(),
  type: BlockType,
  content: z.string(),
  subContent: z.array(z.string()).optional(),
});

export type ScriptBlock = z.infer<typeof ScriptBlockSchema>;

export const TherapyScriptSchema = z.object({
  id: z.string(),
  categoryId: z.string(),
  title: z.string(),
  description: z.string(),
  difficulty: DifficultyLevel,
  context: z.string().optional(),
  blocks: z.array(ScriptBlockSchema),
  order: z.number(),
});

export type TherapyScript = z.infer<typeof TherapyScriptSchema>;

export const CategorySchema = z.object({
  id: z.string(),
  title: z.string(),
  emoji: z.string(),
  description: z.string(),
  order: z.number(),
});

export type Category = z.infer<typeof CategorySchema>;

export const PracticeSchema = z.object({
  id: z.string(),
  title: z.string(),
  emoji: z.string(),
  description: z.string(),
  steps: z.array(z.string()),
  order: z.number(),
});

export type Practice = z.infer<typeof PracticeSchema>;

export const SessionCompletionStepSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  order: z.number(),
});

export type SessionCompletionStep = z.infer<typeof SessionCompletionStepSchema>;

export const SessionHistoryItemSchema = z.object({
  id: z.string(),
  scriptId: z.string(),
  scriptTitle: z.string(),
  timestamp: z.number(),
});

export type SessionHistoryItem = z.infer<typeof SessionHistoryItemSchema>;

export const AppStateSchema = z.object({
  currentScriptId: z.string().nullable(),
  expandedCategories: z.array(z.string()),
  sessionHistory: z.array(SessionHistoryItemSchema),
  timerSeconds: z.number(),
  timerRunning: z.boolean(),
  completedSteps: z.array(z.string()),
});

export type AppState = z.infer<typeof AppStateSchema>;

export const FavoriteSchema = z.object({
  scriptId: z.string(),
  addedAt: z.number(),
});

export type Favorite = z.infer<typeof FavoriteSchema>;

export const TherapistNoteSchema = z.object({
  id: z.string(),
  scriptId: z.string(),
  scriptTitle: z.string(),
  content: z.string(),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export type TherapistNote = z.infer<typeof TherapistNoteSchema>;

export const ExportDataSchema = z.object({
  scripts: z.array(TherapyScriptSchema),
  notes: z.array(TherapistNoteSchema),
  exportedAt: z.number(),
});

export type ExportData = z.infer<typeof ExportDataSchema>;
