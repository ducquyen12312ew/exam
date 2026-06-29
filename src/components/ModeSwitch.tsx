'use client';

import { useQuiz, QuizMode } from '@/context/QuizContext';
import clsx from 'clsx';

export function ModeSwitch() {
  const { state, setMode } = useQuiz();

  const modes: { value: QuizMode; label: string; description: string }[] = [
    { value: 'learning', label: 'Luyện tập', description: 'Hiển thị đáp án ngay' },
    { value: 'exam', label: 'Thi', description: 'Chỉ chấm điểm lúc nộp bài' },
  ];

  return (
    <div className="flex gap-2">
      {modes.map((mode) => (
        <button
          key={mode.value}
          onClick={() => setMode(mode.value)}
          className={clsx(
            'px-4 py-2 rounded-lg font-medium transition-all text-sm',
            state.mode === mode.value
              ? 'bg-blue-500 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          )}
          title={mode.description}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
}
