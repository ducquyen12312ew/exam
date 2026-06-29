import Link from 'next/link';
import { getAllPackages } from '@/lib/loadPackage';

export default function Home() {
  const packages = getAllPackages();

  return (
    <main className="flex-1">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Luyện Trắc Nghiệm</h1>
          <p className="text-gray-600">
            {packages.length} bộ đề • {packages.reduce((sum, p) => sum + p.total, 0)} câu hỏi
          </p>
        </div>

        <div className="grid gap-4">
          {packages.map((item) => (
            <Link key={item.id} href={`/quiz/${item.id}`}>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:border-gray-200 transition-all cursor-pointer">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-gray-900 mb-1">{item.title}</h2>
                    <p className="text-sm text-gray-600">{item.total} câu hỏi</p>
                  </div>
                  <div className="ml-4 text-blue-500 font-semibold text-lg">→</div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {packages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Không tìm thấy bộ đề nào</p>
          </div>
        )}
      </div>
    </main>
  );
}
