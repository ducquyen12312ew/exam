'use client';

import clsx from 'clsx';

interface ChoiceProps {
  label: string;
  index: number;
  selected: boolean;
  onClick: () => void;
  isCorrect?: boolean;
  showResult?: boolean;
}

const LABELS = ['A', 'B', 'C', 'D'];

export function Choice({ label, index, selected, onClick, isCorrect, showResult }: ChoiceProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'flex items-center gap-3 p-4 rounded-lg border-2 transition-all w-full text-left',
        selected && !showResult && 'border-blue-500 bg-blue-50',
        selected && showResult && isCorrect && 'border-green-500 bg-green-50',
        selected && showResult && !isCorrect && 'border-red-500 bg-red-50',
        !selected && showResult && isCorrect && 'border-green-500 bg-green-50',
        !selected && (!showResult || !isCorrect) && 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
      )}
    >
      <div
        className={clsx(
          'flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center font-semibold',
          selected && !showResult && 'border-blue-500 bg-blue-500 text-white',
          selected && showResult && isCorrect && 'border-green-500 bg-green-500 text-white',
          selected && showResult && !isCorrect && 'border-red-500 bg-red-500 text-white',
          !selected && showResult && isCorrect && 'border-green-500 bg-green-500 text-white',
          !selected && (!showResult || !isCorrect) && 'border-gray-300 text-gray-600'
        )}
      >
        ○
      </div>
      <span className="flex-grow">{label}</span>
      {selected && showResult && isCorrect && <span className="text-green-600 font-bold">✓</span>}
      {selected && showResult && !isCorrect && <span className="text-red-600 font-bold">✗</span>}
    </button>
  );
}
