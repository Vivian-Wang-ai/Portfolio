export interface FunnelData {
  name: string;
  value: number;
  percentage: number;
}

export interface TrendData {
  month: string;
  value: number;
}

export interface IndustryData {
  name: string;
  value: number;
  color: string;
}

export interface ProjectData {
  id: string;
  name: string;
  company: string;
  stage: string;
  investment: string;
  status: string;
}

export const funnelData: FunnelData[] = [
  { name: "线索获取", value: 1280, percentage: 100 },
  { name: "初步洽谈", value: 856, percentage: 66.9 },
  { name: "深度对接", value: 423, percentage: 33.0 },
  { name: "意向签约", value: 189, percentage: 14.8 },
  { name: "正式落地", value: 98, percentage: 7.7 },
];

export const monthlyTrend: TrendData[] = [
  { month: "1月", value: 65 },
  { month: "2月", value: 78 },
  { month: "3月", value: 92 },
  { month: "4月", value: 88 },
  { month: "5月", value: 115 },
  { month: "6月", value: 128 },
];

export const industryDistribution: IndustryData[] = [
  { name: "创新药物", value: 35, color: "#10B981" },
  { name: "医疗器械", value: 28, color: "#3B82F6" },
  { name: "生物技术", value: 22, color: "#8B5CF6" },
  { name: "健康服务", value: 10, color: "#F59E0B" },
  { name: "其他", value: 5, color: "#6B7280" },
];

export const keyMetrics = {
  totalProjects: 98,
  totalInvestment: "12.8",
  avgInvestment: "1306",
  occupancyRate: 86.5,
  newProjects: 32,
  successfulRate: 7.7,
};

export const metricChanges = {
  totalProjects: 15.2,
  totalInvestment: 23.8,
  avgInvestment: 7.1,
  occupancyRate: 3.2,
  newProjects: 28.5,
  successfulRate: 1.5,
};

export const recentProjects: ProjectData[] = [
  { id: "001", name: "mRNA疫苗研发中心", company: "康泰生物", stage: "正式落地", investment: "2.5亿", status: "success" },
  { id: "002", name: "高端医疗器械生产基地", company: "迈瑞医疗", stage: "意向签约", investment: "5.8亿", status: "warning" },
  { id: "003", name: "细胞治疗技术平台", company: "西比曼生物", stage: "深度对接", investment: "1.2亿", status: "info" },
  { id: "004", name: "AI药物研发实验室", company: "晶泰科技", stage: "初步洽谈", investment: "8000万", status: "info" },
  { id: "005", name: "基因检测服务中心", company: "华大基因", stage: "正式落地", investment: "1.8亿", status: "success" },
];

export const regionalData = [
  { region: "华东", value: 45 },
  { region: "华南", value: 28 },
  { region: "华北", value: 18 },
  { region: "西南", value: 9 },
];

export const quarterlyTargets = {
  Q1: { target: 30, actual: 28, achievement: 93.3 },
  Q2: { target: 35, actual: 32, achievement: 91.4 },
  Q3: { target: 40, actual: 38, achievement: 95.0 },
  Q4: { target: 45, actual: 0, achievement: 0 },
};