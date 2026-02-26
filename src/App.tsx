import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Target, 
  Zap, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  Info,
  Calculator as CalcIcon,
  Settings2
} from 'lucide-react';
import { DEFAULT_SCHEMES, SalaryScheme } from './types';
import { ProfitCalculator } from './components/ProfitCalculator';
import { AIAdvisor } from './components/AIAdvisor';
import { cn } from './lib/utils';

export default function App() {
  const [selectedScheme, setSelectedScheme] = useState<SalaryScheme>(DEFAULT_SCHEMES[0]);
  const [gmv, setGmv] = useState(100000);
  const [margin, setMargin] = useState(30);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
              <CalcIcon className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-bold text-lg tracking-tight">主播薪资专家</h1>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-slate-900 transition-colors">方案库</a>
            <a href="#" className="hover:text-slate-900 transition-colors">利润测算</a>
            <a href="#" className="hover:text-slate-900 transition-colors">AI 顾问</a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-slate-900 mb-4 tracking-tight"
          >
            为你的初创直播间 <br />
            <span className="text-emerald-600">设计利益最大化</span> 的薪资体系
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 max-w-2xl text-lg"
          >
            合理的薪资方案不仅能留住人才，更能激发主播的销售潜力。
            通过我们的工具，快速对比不同模型并测算你的真实利润。
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Schemes & Controls */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Scheme Selector */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Users className="w-5 h-5 text-slate-400" />
                  推荐方案
                </h3>
                <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">选择一个模型进行测算</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {DEFAULT_SCHEMES.map((scheme) => (
                  <button
                    key={scheme.id}
                    onClick={() => setSelectedScheme(scheme)}
                    className={cn(
                      "p-5 rounded-2xl border text-left transition-all duration-200 group relative overflow-hidden",
                      selectedScheme.id === scheme.id 
                        ? "bg-white border-slate-900 shadow-md ring-1 ring-slate-900" 
                        : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm"
                    )}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className={cn(
                        "p-2 rounded-lg",
                        selectedScheme.id === scheme.id ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"
                      )}>
                        {scheme.id === 'fixed-plus-comm' && <Target className="w-4 h-4" />}
                        {scheme.id === 'pure-comm' && <Zap className="w-4 h-4" />}
                        {scheme.id === 'tiered-performance' && <Settings2 className="w-4 h-4" />}
                      </div>
                      {selectedScheme.id === scheme.id && (
                        <motion.div layoutId="active-dot" className="w-2 h-2 bg-emerald-500 rounded-full" />
                      )}
                    </div>
                    <h4 className="font-bold text-slate-900 mb-1">{scheme.name}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2">{scheme.description}</p>
                  </button>
                ))}
              </div>
            </section>

            {/* Scheme Details */}
            <AnimatePresence mode="wait">
              <motion.section
                key={selectedScheme.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-8 border-b border-slate-100">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{selectedScheme.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Info className="w-4 h-4" />
                      <span>适用人群：{selectedScheme.bestFor}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-center px-6 py-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">基础底薪</div>
                      <div className="text-xl font-bold text-slate-900">¥{selectedScheme.baseSalary}</div>
                    </div>
                    <div className="text-center px-6 py-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">提成比例</div>
                      <div className="text-xl font-bold text-slate-900">{selectedScheme.commissionRate}%</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" /> 方案优势
                    </h4>
                    <ul className="space-y-3">
                      {selectedScheme.pros.map((pro, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-600 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-rose-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <XCircle className="w-4 h-4" /> 潜在风险
                    </h4>
                    <ul className="space-y-3">
                      {selectedScheme.cons.map((con, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-600 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.section>
            </AnimatePresence>

            {/* Profit Calculator Component */}
            <ProfitCalculator 
              gmv={gmv} 
              margin={margin} 
              baseSalary={selectedScheme.baseSalary} 
              commRate={selectedScheme.commissionRate} 
            />
          </div>

          {/* Right Column: Inputs & AI */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Simulation Controls */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <CalcIcon className="w-5 h-5 text-slate-400" />
                模拟参数
              </h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-slate-700">月度 GMV 预估</label>
                    <span className="text-sm font-bold text-slate-900">¥{gmv.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="10000" 
                    max="1000000" 
                    step="10000"
                    value={gmv}
                    onChange={(e) => setGmv(Number(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-slate-900"
                  />
                  <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-bold">
                    <span>1万</span>
                    <span>50万</span>
                    <span>100万</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-slate-700">产品平均毛利率</label>
                    <span className="text-sm font-bold text-slate-900">{margin}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="5" 
                    max="80" 
                    step="1"
                    value={margin}
                    onChange={(e) => setMargin(Number(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-slate-900"
                  />
                  <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-bold">
                    <span>5%</span>
                    <span>40%</span>
                    <span>80%</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <Info className="w-5 h-5 text-blue-500 shrink-0" />
                  <p className="text-xs text-blue-700 leading-relaxed">
                    初创公司建议将主播总成本控制在 <strong>毛利的 15-25%</strong> 以内，以确保有足够的预算用于投流和运营。
                  </p>
                </div>
              </div>
            </div>

            {/* AI Advisor Component */}
            <AIAdvisor />

            {/* Quick Tips */}
            <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-lg font-bold mb-4">初创避坑指南</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
                    <p className="text-sm text-slate-300">不要给过高底薪，初创期现金流比什么都重要。</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
                    <p className="text-sm text-slate-300">设置“试用期提成减半”，筛选真正有能力的主播。</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
                    <p className="text-sm text-slate-300">一定要有“退货扣除提成”条款，防止主播刷单。</p>
                  </li>
                </ul>
              </div>
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
