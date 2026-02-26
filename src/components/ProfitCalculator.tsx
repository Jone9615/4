import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, DollarSign, PieChart } from 'lucide-react';

interface CalculatorProps {
  gmv: number;
  margin: number;
  baseSalary: number;
  commRate: number;
}

export const ProfitCalculator: React.FC<CalculatorProps> = ({ gmv, margin, baseSalary, commRate }) => {
  const data = useMemo(() => {
    const revenue = gmv * (margin / 100);
    const commission = gmv * (commRate / 100);
    const totalCost = baseSalary + commission;
    const netProfit = revenue - totalCost;

    return {
      revenue,
      commission,
      totalCost,
      netProfit,
      chartData: [
        { name: '毛利额', value: revenue, fill: '#10b981' },
        { name: '底薪', value: baseSalary, fill: '#94a3b8' },
        { name: '提成金额', value: commission, fill: '#f43f5e' },
        { name: '净利润', value: netProfit, fill: '#6366f1' },
      ]
    };
  }, [gmv, margin, baseSalary, commRate]);

  const profitMargin = ((data.netProfit / gmv) * 100).toFixed(1);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-5 h-5 text-indigo-500" />
        <h2 className="text-xl font-bold">利润实时测算</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
          <div className="text-xs text-emerald-600 font-medium uppercase tracking-wider mb-1">预估毛利</div>
          <div className="text-xl font-bold text-emerald-700">¥{data.revenue.toLocaleString()}</div>
        </div>
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">底薪支出</div>
          <div className="text-xl font-bold text-slate-700">¥{baseSalary.toLocaleString()}</div>
        </div>
        <div className="p-4 bg-rose-50 rounded-xl border border-rose-100">
          <div className="text-xs text-rose-600 font-medium uppercase tracking-wider mb-1">提成金额</div>
          <div className="text-xl font-bold text-rose-700">¥{data.commission.toLocaleString()}</div>
        </div>
        <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
          <div className="text-xs text-indigo-600 font-medium uppercase tracking-wider mb-1">预估净利</div>
          <div className="text-xl font-bold text-indigo-700">¥{data.netProfit.toLocaleString()}</div>
        </div>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data.chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
            <Tooltip 
              cursor={{ fill: '#f8fafc' }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
        <div className="flex items-center gap-2 text-slate-600">
          <PieChart className="w-4 h-4" />
          <span className="text-sm font-medium">净利润率 (相对于GMV)</span>
        </div>
        <div className="text-lg font-bold text-slate-900">{profitMargin}%</div>
      </div>
    </div>
  );
};
