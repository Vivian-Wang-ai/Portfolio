// 园区基础运营数据
export const overviewStats = {
  parking: {
    total: 1200,
    used: 1003,
    free: 97,
    electricTotal: 118,
    electricUsed: 38,
    normalTotal: 718,
    normalUsed: 123,
  },
  people: {
    total: 358,
    staff: 326,
    security: 6,
    visitorsToday: 22,
    visitorsWeek: 266,
    visitorsMonth: 1122,
  },
}

// 实时车流量（折柱混合图）
export const carFlowData = {
  hours: ['0点', '3点', '6点', '9点', '12点', '15点', '18点', '21点'],
  in: [120, 80, 260, 520, 480, 580, 620, 380],
  out: [90, 60, 180, 420, 460, 510, 590, 340],
}

// 实时人流量
export const pedestrianFlowData = {
  hours: ['0点', '3点', '6点', '9点', '12点', '15点', '18点', '21点'],
  gate1In: [40, 20, 80, 260, 220, 300, 280, 180],
  gate1Out: [30, 15, 60, 220, 210, 260, 250, 160],
  gate2In: [25, 12, 50, 180, 170, 210, 200, 130],
  gate2Out: [20, 10, 45, 160, 165, 190, 185, 120],
}

// 进出记录
export const carRecords = [
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '过载' },
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '电流异常' },
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '温度警告' },
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '过载' },
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '电流异常' },
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '温度警告' },
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '过载' },
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '电流异常' },
]

export const pedestrianRecords = [
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '过载' },
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '电流异常' },
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '温度警告' },
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '过载' },
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '电流异常' },
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '温度警告' },
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '过载' },
  { time: '2026.07.06 15:52:00', gate: 'DCC291828', type: '电流异常' },
]

// 能耗统计
export const energyData = {
  months: ['1月', '3月', '5月', '7月', '9月', '11月'],
  electricity: [28, 32, 38, 45, 42, 48],
  water: [18, 22, 25, 30, 28, 32],
}

// 招商分析数据
export const investmentStats = {
  talking: 28,
  signed: 16,
  landed: 9,
  capital: 12.8,
}

export const investmentSource = [
  { name: '政府引导基金', value: 35 },
  { name: '产业资本', value: 28 },
  { name: '风险投资', value: 22 },
  { name: '企业自筹', value: 15 },
]

export const investmentIndustry = [
  { name: '创新药', value: 42 },
  { name: '医疗器械', value: 30 },
  { name: '生物制品', value: 18 },
  { name: 'CXO', value: 10 },
]

export const investmentProjects = [
  { name: '细胞治疗研发中心', status: '签约', amount: 2.4 },
  { name: '高端医疗器械基地', status: '落地', amount: 1.8 },
  { name: '基因编辑平台', status: '在谈', amount: 3.2 },
  { name: 'AI 制药实验室', status: '签约', amount: 1.5 },
  { name: 'mRNA 疫苗中试', status: '在谈', amount: 2.1 },
]

// 企业分析数据
export const enterpriseStats = {
  total: 86,
  aboveScale: 24,
  highTech: 31,
  pipelines: 156,
}

export const enterpriseIndustry = [
  { name: '创新药研发', value: 32 },
  { name: '医疗器械', value: 24 },
  { name: '生物制品', value: 16 },
  { name: '诊断试剂', value: 14 },
]

export const enterpriseOutput = [
  { name: '恒瑞生物医药', value: 18.6 },
  { name: '信达生物制造', value: 15.2 },
  { name: '微创医疗科技', value: 12.8 },
  { name: '药明康德园区', value: 10.5 },
  { name: '百济神州研发', value: 9.3 },
]

export const enterpriseTrend = {
  months: ['1月', '3月', '5月', '7月', '9月', '11月'],
  new: [3, 5, 4, 7, 6, 8],
  leave: [1, 0, 2, 1, 1, 2],
}

// 运营分析数据
export const operationStats = {
  occupancy: 86,
  deviceOnline: 98,
  energyTotal: 2860,
  alerts: 7,
}

export const spaceOccupancy = [
  { name: '研发楼A', value: 92 },
  { name: '研发楼B', value: 85 },
  { name: '中试车间', value: 78 },
  { name: '办公中心', value: 88 },
  { name: '仓储物流', value: 72 },
]

export const deviceStatus = [
  { name: '空调系统', value: 245, status: '正常' },
  { name: '洁净系统', value: 128, status: '正常' },
  { name: '安防监控', value: 86, status: '正常' },
  { name: '消防系统', value: 64, status: '告警' },
  { name: '电梯设备', value: 32, status: '正常' },
]

export const energyTrend = {
  months: ['1月', '3月', '5月', '7月', '9月', '11月'],
  cost: [42, 48, 55, 62, 58, 66],
  energy: [320, 350, 410, 480, 450, 510],
}

// 服务分析数据
export const serviceStats = {
  monthly: 486,
  completion: 96,
  satisfaction: 4.8,
  pending: 12,
}

export const serviceTypes = [
  { name: '企业入驻', value: 128 },
  { name: '资质申报', value: 96 },
  { name: '物业报修', value: 88 },
  { name: '人才服务', value: 76 },
  { name: '融资对接', value: 52 },
  { name: '其他', value: 46 },
]

export const serviceResponse = [
  { name: '0-2小时', value: 62 },
  { name: '2-4小时', value: 24 },
  { name: '4-8小时', value: 10 },
  { name: '>8小时', value: 4 },
]

export const satisfactionRadar = {
  indicators: ['服务态度', '办理效率', '专业程度', '响应速度', '问题解决', '环境设施'],
  values: [92, 88, 90, 85, 87, 93],
}

export const serviceRecords = [
  { time: '2026.07.06 15:52', item: '企业入驻咨询', dept: '招商服务部', status: '办结' },
  { time: '2026.07.06 15:48', item: 'GMP 认证辅导', dept: '产业服务部', status: '办理中' },
  { time: '2026.07.06 15:35', item: '空调故障报修', dept: '物业管理部', status: '办结' },
  { time: '2026.07.06 15:22', item: '高层次人才认定', dept: '人才服务部', status: '办理中' },
  { time: '2026.07.06 15:10', item: '融资对接申请', dept: '金融服务部', status: '办结' },
  { time: '2026.07.06 14:55', item: '实验室装修审批', dept: '工程管理部', status: '办结' },
  { time: '2026.07.06 14:40', item: '危化品存储备案', dept: '安全环保部', status: '办理中' },
  { time: '2026.07.06 14:25', item: '知识产权申报', dept: '产业服务部', status: '办结' },
]
