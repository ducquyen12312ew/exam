'use client';

import { Question } from '@/types/quiz';
import clsx from 'clsx';

interface ResultCardProps {
  question: Question;
  userAnswer: number | null;
  questionNumber: number;
  isWrong: boolean;
}

export function ResultCard({ question, userAnswer, questionNumber, isWrong }: ResultCardProps) {
  if (!isWrong) return null;

  return (
    <div className="bg-white rounded-lg border border-red-200 p-4 space-y-3">
      <div className="flex items-start gap-2">
        <div className="text-red-500 font-bold text-lg">×</div>
        <div className="flex-1">
          <p className="font-medium text-gray-900 text-sm">Câu {questionNumber}</p>
          <p className="text-gray-700 text-sm mt-1">{question.question}</p>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        {userAnswer !== null && (
          <p className="text-red-600">
            <span className="font-medium">Bạn chọn:</span> {question.choices[userAnswer]}
          </p>
        )}
        <p className="text-green-600">
          <span className="font-medium">Đáp án đúng:</span>{' '}
          {question.answer.map((idx) => question.choices[idx]).join(' / ')}
        </p>
      </div>
    </div>
  );
}
