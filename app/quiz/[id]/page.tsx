'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuiz } from '@/context/QuizContext';
import { useLoadPackage } from '@/hooks/useLoadPackage';
import { QuestionCard } from '@/components/QuestionCard';
import { ProgressBar } from '@/components/ProgressBar';
import { Sidebar } from '@/components/Sidebar';
import { ModeSwitch } from '@/components/ModeSwitch';
import { ShuffleOptions } from '@/components/ShuffleOptions';
import Link from 'next/link';
import clsx from 'clsx';

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const packageId = params.id as string;
  const { data: pkg, loading, error } = useLoadPackage(packageId);
  const { state, initQuiz, setCurrentQuestion } = useQuiz();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (pkg && pkg.questions) {
      initQuiz(packageId, pkg.questions);
    }
  }, [pkg, initQuiz, packageId]);

  if (!mounted) return null;

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border border-blue-500 border-t-transparent mx-auto mb-4" />
          <p className="text-gray-600">Đang tải bộ đề...</p>
        </div>
      </div>
    );
  }

  if (error || !pkg) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Không thể tải bộ đề'}</p>
          <Link href="/" className="text-blue-500 hover:underline">
            ← Quay lại
          </Link>
        </div>
      </div>
    );
  }

  if (state.shuffledQuestions.length === 0) {
    return null;
  }

  const currentQuestion = state.shuffledQuestions[state.currentQuestion];
  const userAnswer = state.answers[state.currentQuestion];
  const isFirstQuestion = state.currentQuestion === 0;
  const isLastQuestion = state.currentQuestion === state.shuffledQuestions.length - 1;

  return (
    <div className="flex-1 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col bg-gray-50 overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl font-semibold text-gray-900">{pkg.title}</h1>
              <div className="flex items-center gap-4">
                <ShuffleOptions />
                <ModeSwitch />
              </div>
            </div>
            <ProgressBar current={state.currentQuestion + 1} total={state.shuffledQuestions.length} />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <QuestionCard question={currentQuestion} userAnswer={userAnswer} />
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            <button
              onClick={() => setCurrentQuestion(state.currentQuestion - 1)}
              disabled={isFirstQuestion}
              className={clsx(
                'px-6 py-2 rounded-lg font-medium transition-all',
                isFirstQuestion
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              )}
            >
              ← Trước
            </button>

            <div className="text-sm text-gray-600">
              {state.currentQuestion + 1} / {state.shuffledQuestions.length}
            </div>

            {isLastQuestion ? (
              <button
                onClick={() => router.push('/result')}
                className="px-6 py-2 rounded-lg font-medium bg-green-500 text-white hover:bg-green-600 transition-all"
              >
                Nộp bài
              </button>
            ) : (
              <button
                onClick={() => setCurrentQuestion(state.currentQuestion + 1)}
                className="px-6 py-2 rounded-lg font-medium bg-blue-500 text-white hover:bg-blue-600 transition-all"
              >
                Tiếp →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
