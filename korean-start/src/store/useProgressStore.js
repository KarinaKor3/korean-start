import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const useProgressStore = create(
  persist(
    (set) => ({
      knownWordIds: {},
      favoriteWordIds: {},
      grammarProgress: {},
      readingProgress: {},
      markKnown: (wordId) =>
        set((state) => ({
          knownWordIds: { ...state.knownWordIds, [wordId]: true }
        })),
      markForReview: (wordId) =>
        set((state) => {
          const nextKnown = { ...state.knownWordIds };
          delete nextKnown[wordId];
          return { knownWordIds: nextKnown };
        }),
      toggleFavorite: (wordId) =>
        set((state) => {
          const nextFavorites = { ...state.favoriteWordIds };
          if (nextFavorites[wordId]) {
            delete nextFavorites[wordId];
          } else {
            nextFavorites[wordId] = true;
          }
          return { favoriteWordIds: nextFavorites };
        }),
      saveGrammarResult: (topicId, score, total) =>
        set((state) => ({
          grammarProgress: {
            ...state.grammarProgress,
            [topicId]: {
              score,
              total,
              completed: true,
              completedAt: new Date().toISOString()
            }
          }
        })),
      resetGrammarResult: (topicId) =>
        set((state) => {
          const nextProgress = { ...state.grammarProgress };
          delete nextProgress[topicId];
          return { grammarProgress: nextProgress };
        }),
      markLessonRead: (lessonId) =>
        set((state) => ({
          readingProgress: {
            ...state.readingProgress,
            [lessonId]: {
              ...(state.readingProgress[lessonId] || {}),
              read: true,
              updatedAt: new Date().toISOString()
            }
          }
        })),
      saveReadingQuizResult: (lessonId, score, total) =>
        set((state) => ({
          readingProgress: {
            ...state.readingProgress,
            [lessonId]: {
              ...(state.readingProgress[lessonId] || {}),
              quizScore: score,
              quizTotal: total,
              updatedAt: new Date().toISOString()
            }
          }
        })),
      saveOrderingResult: (lessonId, isCorrect) =>
        set((state) => ({
          readingProgress: {
            ...state.readingProgress,
            [lessonId]: {
              ...(state.readingProgress[lessonId] || {}),
              orderCorrect: isCorrect,
              updatedAt: new Date().toISOString()
            }
          }
        }))
    }),
    {
      name: "korean-from-zero-progress",
      storage: createJSONStorage(() => localStorage)
    }
  )
);
