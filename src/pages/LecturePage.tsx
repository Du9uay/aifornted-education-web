import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const LecturePage: React.FC = () => {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/lectures/frontend-ai-lecture.md');
        if (!res.ok) throw new Error(`加载讲义失败: ${res.status}`);
        const text = await res.text();
        setContent(text);
      } catch (err: any) {
        setError(err?.message || '未知错误');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto">
        <div className="glass-effect p-6 rounded-2xl animate-pulse">正在加载讲义…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto">
        <div className="glass-effect p-6 rounded-2xl text-red-300">{error}</div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="glass-deep p-6 md:p-10 rounded-2xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">课程讲义全文</h1>
        <div className="markdown-body">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default LecturePage;





