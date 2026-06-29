'use client';

import { useQuiz } from '@/context/QuizContext';
import clsx from 'clsx';

export function Sidebar() {
  const { state, setCurrentQuestion, calculateScore } = useQuiz();

  const getQuestionStatus = (idx: number) => {
    const answered = state.answers[idx] !== null;
    if (!answered) return 'unanswered';

    if (state.mode === 'exam') return 'answered';

    const question = state.shuffledQuestions[idx];
    const userAnswer = state.answers[idx];
    if (userAnswer === null) return 'unanswered';
    
    const isCorrect = question.answer.includes(userAnswer);

    return isCorrect ? 'correct' : 'incorrect';
  };

  return (
    <div className="w-24 bg-white border-r border-gray-200 overflow-y-auto">
      <div className="p-2 space-y-1">
        {state.shuffledQuestions.map((_, idx) => {
          const status = getQuestionStatus(idx);
          const isActive = state.currentQuestion === idx;

          return (
            <button
              key={idx}
              onClick={() => setCurrentQuestion(idx)}
              className={clsx(
                'w-full aspect-square rounded-lg font-medium text-sm transition-all',
                isActive && 'ring-2 ring-blue-500',
                status === 'unanswered' && 'bg-gray-100 text-gray-600 hover:bg-gray-200',
                status === 'answered' && 'bg-blue-100 text-blue-700 hover:bg-blue-200',
                status === 'correct' && 'bg-green-100 text-green-700 hover:bg-green-200',
                status === 'incorrect' && 'bg-red-100 text-red-700 hover:bg-red-200'
              )}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
