import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Loader2 } from 'lucide-react';
import Markdown from 'react-markdown';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const AIAdvisor: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(null);
  const [context, setContext] = useState('');

  const getAdvice = async () => {
    if (!context.trim()) return;
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `我是一家初创电商公司，正在招聘直播主播。背景：${context}。请根据我的情况，提供3种利益最大化的薪资方案建议，并分析每种方案的风险与收益。请用中文回答，格式清晰。`,
      });
      setAdvice(response.text || '未能生成建议，请重试。');
    } catch (error) {
      console.error(error);
      setAdvice('获取建议时出错，请检查网络或API配置。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-emerald-500" />
        <h2 className="text-xl font-bold">AI 薪资策略顾问</h2>
      </div>
      
      <div className="space-y-4">
        <textarea
          className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all text-sm min-h-[100px]"
          placeholder="描述你的具体情况（例如：主卖服装，客单价50元，目前只有1名场控...）"
          value={context}
          onChange={(e) => setContext(e.target.value)}
        />
        
        <button
          onClick={getAdvice}
          disabled={loading || !context.trim()}
          className="w-full py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : '获取定制方案'}
        </button>

        {advice && (
          <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-100 overflow-hidden">
            <div className="markdown-body">
              <Markdown>{advice}</Markdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
