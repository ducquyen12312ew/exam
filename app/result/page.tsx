'use client';

import { useRouter } from 'next/navigation';
import { useQuiz } from '@/context/QuizContext';
import { ResultCard } from '@/components/ResultCard';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function ResultPage() {
  const router = useRouter();
  const { state, calculateScore, reset } = useQuiz();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (state.shuffledQuestions.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Không có dữ liệu bài thi</p>
          <Link href="/" className="text-blue-500 hover:underline">
            ← Quay lại trang chủ
          </Link>
        </div>
      </div>
    );
  }

  const { correct, wrong } = calculateScore();
  const total = state.shuffledQuestions.length;
  const percentage = Math.round((correct / total) * 100);

  return (
    <div className="flex-1 flex flex-col">
      <div className="max-w-3xl mx-auto w-full px-4 py-8">
        {/* Score Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-8 text-center">
          <div className="mb-6">
            <div className="text-5xl font-bold text-blue-500 mb-2">{correct}</div>
            <div className="text-lg text-gray-600">
              / {total} • <span className="font-semibold text-green-600">{percentage}%</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Bài thi đã hoàn thành!</h1>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg border border-gray-100 p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{correct}</div>
            <div className="text-sm text-gray-600">Đúng</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-100 p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{wrong.length}</div>
            <div className="text-sm text-gray-600">Sai</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-100 p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{percentage}%</div>
            <div className="text-sm text-gray-600">Tỉ lệ</div>
          </div>
        </div>

        {/* Wrong Questions */}
        {wrong.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Câu sai ({wrong.length})</h2>
            <div className="space-y-3 mb-8">
              {wrong.map((questionNum) => {
                const idx = questionNum - 1;
                const question = state.shuffledQuestions[idx];
                const userAnswer = state.answers[idx];
                return (
                  <div key={questionNum}>
                    <ResultCard
                      question={question}
                      userAnswer={userAnswer}
                      questionNumber={questionNum}
                      isWrong={true}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => {
              reset();
              router.push('/');
            }}
            className="px-6 py-2 rounded-lg font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
          >
            ← Quay lại
          </button>
          <button
            onClick={() => {
              reset();
              router.push('/');
            }}
            className="px-6 py-2 rounded-lg font-medium bg-blue-500 text-white hover:bg-blue-600 transition-all"
          >
            Làm bài khác
          </button>
        </div>
      </div>
    </div>
  );
}
