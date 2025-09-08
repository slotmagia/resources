'use client';

import { useEffect, useState } from 'react';
import { apiClient } from '@/lib/api-client';
import { ResourceGrid } from '@/components/features/ResourceGrid';
import type { Resource } from '@/types';

export default function TestResourcesPage() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        setLoading(true);
        const response = await apiClient.resources.getList({ page: 1, limit: 20 });
        
        console.log('API Response:', response);
        
        if (response.success && response.data) {
          console.log('Transformed Resources:', response.data.items);
          setResources(response.data.items);
        } else {
          setError(response.error?.message || '获取资源失败');
        }
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err instanceof Error ? err.message : '网络错误');
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">测试资源页面</h1>
          <div className="text-red-600">错误: {error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">测试资源页面</h1>
      
      {loading ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      ) : (
        <>
          <div className="mb-4 text-sm text-gray-600">
            找到 {resources.length} 个资源
          </div>
          <ResourceGrid resources={resources} viewMode="grid" loading={false} />
        </>
      )}
    </div>
  );
}
