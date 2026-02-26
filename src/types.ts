export interface SalaryScheme {
  id: string;
  name: string;
  description: string;
  baseSalary: number;
  commissionRate: number; // Percentage
  bonusThreshold?: number;
  bonusAmount?: number;
  pros: string[];
  cons: string[];
  bestFor: string;
}

export const DEFAULT_SCHEMES: SalaryScheme[] = [
  {
    id: 'fixed-plus-comm',
    name: '底薪 + 阶梯提成',
    description: '最稳健的方案，适合初创公司招聘有一定经验的主播。',
    baseSalary: 5000,
    commissionRate: 2,
    pros: ['主播有安全感', '容易招到人', '利益捆绑适中'],
    cons: ['固定成本较高', '主播动力可能不足'],
    bestFor: '成长期主播，需要稳定团队'
  },
  {
    id: 'pure-comm',
    name: '纯提成 (高比例)',
    description: '零固定成本，风险完全由主播承担。',
    baseSalary: 0,
    commissionRate: 15,
    pros: ['公司无底薪压力', '主播动力极强', '利益完全一致'],
    cons: ['极难招到优秀主播', '主播流失率极高', '品牌把控力弱'],
    bestFor: '兼职主播或自带流量的大V'
  },
  {
    id: 'tiered-performance',
    name: '低底薪 + 高额目标奖',
    description: '强调结果导向，适合冲刺阶段。',
    baseSalary: 3000,
    commissionRate: 1,
    bonusThreshold: 100000,
    bonusAmount: 5000,
    pros: ['成本可控', '目标感极强', '适合爆品策略'],
    cons: ['主播压力大', '未达标时易消极'],
    bestFor: '初创公司核心主播'
  }
];
