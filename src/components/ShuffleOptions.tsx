'use client';

import { useQuiz } from '@/context/QuizContext';
import clsx from 'clsx';

export function ShuffleOptions() {
  const { shuffleQuestions, shuffleAnswers } = useQuiz();

  return (
    <div className="flex gap-2">
      <button
        onClick={shuffleQuestions}
        className="px-3 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
        title="Xáo trộn thứ tự câu hỏi"
      >
        🔀 Xáo câu
      </button>
      <button
        onClick={shuffleAnswers}
        className="px-3 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
        title="Xáo trộn thứ tự đáp án"
      >
        🔀 Xáo đáp án
      </button>
    </div>
  );
}
