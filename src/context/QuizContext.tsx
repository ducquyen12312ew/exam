'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { Question } from '@/types/quiz';

export type QuizMode = 'learning' | 'exam';

export interface QuizState {
  packageId: string;
  questions: Question[];
  answers: (number | null)[];
  currentQuestion: number;
  mode: QuizMode;
  isShuffled: boolean;
  shuffledQuestions: Question[];
  // Map để track đáp án đúng sau khi shuffle: originalIndex -> newAnswerIndices
  answerMap: Map<number, number[]>;
}

interface QuizContextType {
  state: QuizState;
  initQuiz: (packageId: string, questions: Question[]) => void;
  setCurrentQuestion: (index: number) => void;
  selectAnswer: (answer: number) => void;
  setMode: (mode: QuizMode) => void;
  shuffleQuestions: () => void;
  shuffleAnswers: () => void;
  getShuffledAnswer: (originalAnswer: number[]) => number[];
  calculateScore: () => { correct: number; wrong: number[] };
  reset: () => void;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export function QuizProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<QuizState>({
    packageId: '',
    questions: [],
    answers: [],
    currentQuestion: 0,
    mode: 'learning',
    isShuffled: false,
    shuffledQuestions: [],
    answerMap: new Map(),
  });

  const initQuiz = useCallback((packageId: string, questions: Question[]) => {
    setState({
      packageId,
      questions,
      answers: new Array(questions.length).fill(null),
      currentQuestion: 0,
      mode: 'learning',
      isShuffled: false,
      shuffledQuestions: JSON.parse(JSON.stringify(questions)),
      answerMap: new Map(),
    });
  }, []);

  const setCurrentQuestion = useCallback((index: number) => {
    setState((prev) => ({
      ...prev,
      currentQuestion: Math.max(0, Math.min(index, prev.questions.length - 1)),
    }));
  }, []);

  const selectAnswer = useCallback((answer: number) => {
    setState((prev) => {
      const newAnswers = [...prev.answers];
      newAnswers[prev.currentQuestion] = answer;
      return { ...prev, answers: newAnswers };
    });
  }, []);

  const setMode = useCallback((mode: QuizMode) => {
    setState((prev) => ({ ...prev, mode, answers: new Array(prev.questions.length).fill(null) }));
  }, []);

  const shuffleQuestions = useCallback(() => {
    setState((prev) => {
      const shuffled = JSON.parse(JSON.stringify(prev.shuffledQuestions));
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return {
        ...prev,
        shuffledQuestions: shuffled,
        answers: new Array(prev.questions.length).fill(null),
        currentQuestion: 0,
      };
    });
  }, []);

  const shuffleAnswers = useCallback(() => {
    setState((prev) => {
      const map = new Map<number, number[]>();
      const shuffled = JSON.parse(JSON.stringify(prev.shuffledQuestions));

      shuffled.forEach((q: Question, idx: number) => {
        const originalAnswer = q.answer;
        const choiceIndices = Array.from({ length: q.choices.length }, (_, i) => i);

        // Shuffle chỉ số đáp án
        for (let i = choiceIndices.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [choiceIndices[i], choiceIndices[j]] = [choiceIndices[j], choiceIndices[i]];
        }

        // Tính toán đáp án đúng mới
        const newAnswer = originalAnswer.map((ans) => choiceIndices.indexOf(ans));

        // Cập nhật choices và answer
        const newChoices = choiceIndices.map((i) => q.choices[i]);
        shuffled[idx].choices = newChoices;
        shuffled[idx].answer = newAnswer;

        map.set(idx, newAnswer);
      });

      return {
        ...prev,
        shuffledQuestions: shuffled,
        answerMap: map,
      };
    });
  }, []);

  const getShuffledAnswer = useCallback(
    (originalAnswer: number[]) => {
      if (state.answerMap.size === 0) return originalAnswer;
      return state.answerMap.get(state.currentQuestion) || originalAnswer;
    },
    [state.answerMap, state.currentQuestion]
  );

  const calculateScore = useCallback(() => {
    let correct = 0;
    const wrong: number[] = [];

    state.shuffledQuestions.forEach((q, idx) => {
      const userAnswer = state.answers[idx];
      if (userAnswer === null) {
        wrong.push(idx + 1);
        return;
      }

      const isCorrect = q.answer.includes(userAnswer);
      if (isCorrect) {
        correct++;
      } else {
        wrong.push(idx + 1);
      }
    });

    return { correct, wrong };
  }, [state.shuffledQuestions, state.answers]);

  const reset = useCallback(() => {
    setState({
      packageId: '',
      questions: [],
      answers: [],
      currentQuestion: 0,
      mode: 'learning',
      isShuffled: false,
      shuffledQuestions: [],
      answerMap: new Map(),
    });
  }, []);

  return (
    <QuizContext.Provider
      value={{
        state,
        initQuiz,
        setCurrentQuestion,
        selectAnswer,
        setMode,
        shuffleQuestions,
        shuffleAnswers,
        getShuffledAnswer,
        calculateScore,
        reset,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within QuizProvider');
  }
  return context;
}
