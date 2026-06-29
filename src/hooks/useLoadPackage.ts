'use client';

import { useEffect, useState } from 'react';
import { QuizPackage } from '@/types/quiz';

export function useLoadPackage(id: string) {
  const [data, setData] = useState<QuizPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPackage() {
      try {
        const response = await fetch(`/api/package?id=${id}`);
        if (!response.ok) {
          throw new Error('Không thể tải bộ đề');
        }
        const pkg = await response.json();
        setData(pkg);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Lỗi không xác định');
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchPackage();
    }
  }, [id]);

  return { data, loading, error };
}
