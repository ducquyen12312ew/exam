'use client';

import { Question } from '@/types/quiz';
import { Choice } from './Choice';
import { useQuiz } from '@/context/QuizContext';

interface QuestionCardProps {
  question: Question;
  userAnswer: number | null;
}

export function QuestionCard({ question, userAnswer }: QuestionCardProps) {
  const { state, selectAnswer } = useQuiz();
  const showResult = state.mode === 'learning';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 leading-relaxed">{question.question}</h2>
      </div>

      <div className="space-y-3">
        {question.choices.map((choice, idx) => (
          <Choice
            key={idx}
            label={choice}
            index={idx}
            selected={userAnswer === idx}
            onClick={() => selectAnswer(idx)}
            isCorrect={question.answer.includes(idx)}
            showResult={showResult && userAnswer !== null}
          />
        ))}
      </div>
    </div>
  );
}
